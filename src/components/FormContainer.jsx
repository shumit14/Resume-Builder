

import { useDispatch, useSelector } from 'react-redux'
import { updateData, updateFormRender, updateStoreData, updateBackRender } from '../features/formDataSlice'
import { FORM_SECTIONS, getLabel, SECTION_TITLES, isRequiredFieldsFilled } from '../constant'
import { useNavigate } from 'react-router-dom'

import RenderingBasicForm from './RenderBasicForm'
import NestedForm from './NestedForm'

import { showErrorToast } from '../utils/commonFunctions/toastUtils'

function FormContainer({ setSubmittedFormCount, submittedFormCount }) {

    const currentForm = useSelector((state) => state.formData.currentForm)
    const renderingArray = useSelector((state) => state.formData.renderingQuestions)
    const darkMode = useSelector((state) => state.theme);
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const sectionTitle = SECTION_TITLES[currentForm]
    const isFinalSection = [FORM_SECTIONS.CERTIFICATIONS].includes(currentForm);


    // check if the current form section has subsections
    let isNested = false;
    //  Check if renderingArray exists and is an object (not an array)
    if (renderingArray && typeof renderingArray === "object" && !Array.isArray(renderingArray)) {
        // Get all the values inside the object
        const values = Object.values(renderingArray || {});
        // Check if every value inside the object is an array Get all the values inside the object
        const allValuesAreArrays = values.every((value) => Array.isArray(value));
        isNested = allValuesAreArrays;
    }



    // On submit of form     -----
    function getData(e) {
        e.preventDefault()
        // Validate all fields filled
        if (!isRequiredFieldsFilled(renderingArray)) {
            // Vivek & Shubham handle much better
            showErrorToast("Please fill all required fields before proceeding.")
            return
        }

        // Data update in store (MOVED BEFORE THE IF CHECK)
        dispatch(updateFormRender())

        // Check if current form is last form - USE isFinalSection instead!
        if (isFinalSection) {
            navigate('/preview')
        }

        // Update count of form submitted count in local storage 
        localStorage.setItem("submittedFormCount", submittedFormCount)

        // Increase form submit count
        setSubmittedFormCount((prev) => prev + 1)
    }


    // Update answer for each question in store
    function inputChange(text, item, subSectionKey = null) {

        dispatch(updateData(
            {
                answer: text,
                questionId: item.id,
                section: currentForm,
                subSectionKey: subSectionKey || null  // Ensure it's null if undefined
            }))

    }

    // Previous Button Handler --
    function goBack() {
        setSubmittedFormCount((prev) => prev - 1)
        dispatch(updateBackRender());
    }

    return (
        <div className={`${darkMode ? 'bg-gray-600 text-white' : 'bg-white text-gray-900'} py-8 px-4  overflow-y-auto`}>
            <div className="max-w-3xl mx-auto">
                {/* Section Title */}
                <h2 className="text-2xl font-bold mb-6">{sectionTitle}</h2>

                {/* Form */}
                <form className={`${darkMode ? 'bg-gray-800 shadow-lg text-white' : 'bg-white shadow-md'} p-6 rounded-lg transition-colors`}
                    onSubmit={getData}>
                    {isNested ? (
                        <NestedForm
                            nestedData={renderingArray}
                            section={currentForm}
                            labelFormatter={(key) => getLabel(currentForm, key)}
                            inputChange={inputChange}
                        />
                    ) : (
                        <RenderingBasicForm
                            questions={Array.isArray(renderingArray) ? renderingArray : Object.values(renderingArray || {})}
                            inputChange={inputChange}
                            section={currentForm}
                            labelFormatter={(key) => getLabel(currentForm, key)}
                        //  Ensure it's null if undefined
                        />
                    )}

                    {/* Submit Button */}
                    <div className="flex justify-end mt-6 relative">
                        {/* Previous Button */}
                        {currentForm !== FORM_SECTIONS.INTRO && (
                            <button
                                type="button"
                                onClick={goBack}
                                className={`${darkMode ? 'bg-gray-500 hover:bg-gray-600 text-white' : 'bg-red-600 hover:bg-rose-400 text-white'} absolute left-0 px-6 py-2.5 rounded-md font-medium`}
                            >
                                Previous
                            </button>
                        )}
                        {/* Next / Submit */}
                        <button
                            type="submit"
                            className={`${darkMode ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-green-500 hover:bg-green-600'} px-6 py-2.5 rounded-md font-medium text-white transition-colors`}
                        >
                            {isFinalSection ? "Submit" : "Next"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default FormContainer
