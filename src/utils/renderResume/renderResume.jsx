import { FORM_SECTIONS } from "../../constant";
// import {templateTwoInitialState} from "../templatesQuestions/template_2"

// Safe getAns function

export function getAnsSafe(sectionArray, question) {
    if (!sectionArray) return "";

    if (Array.isArray(sectionArray)) {
        const item = sectionArray.find(i => i.displayQuestion === question);
        return item?.answer || "";
    }

    if (typeof sectionArray === "object") {
        const values = Object.values(sectionArray).flat();
        const item = values.find(i => i.displayQuestion === question);
        return item?.answer || "";
    }

    return "";
}


export default function useResumeSection({
    userData,
    hasSection,
    onDragStart,
    onDragOver,
    onDrop,
    onDragEnd,
    getSectionContainerStyle
}) {

    // ---------------------- EXPERIENCE -----------------------
   const renderExperience = () => {
    let expObj = userData?.experience;
    console.log(expObj,!hasSection(expObj),'experience object')


    // if (!hasSection(expObj)) return null;

    // If experience is an array, convert to object with dynamic keys
    if (Array.isArray(expObj)) {
        expObj = { experience_1: expObj };
    }

    const expKeys = Object.keys(expObj);


    console.log(expKeys,'exp keys')

    return (
        <section
            key={FORM_SECTIONS.EXPERIENCE}
            draggable
            onDragStart={(e) => onDragStart(e, FORM_SECTIONS.EXPERIENCE)}
            onDragOver={(e) => onDragOver(e, FORM_SECTIONS.EXPERIENCE)}
            onDrop={(e) => onDrop(e, FORM_SECTIONS.EXPERIENCE)}
            onDragEnd={onDragEnd}
            style={{
                ...(getSectionContainerStyle ? getSectionContainerStyle(FORM_SECTIONS.EXPERIENCE) : {}),
                marginTop: "1px"
            }}
        >
            <h2>Experience</h2>
            <div
                style={{
                    height: "1px",
                    width: "100%",
                    backgroundColor: "black",
                    marginTop: "6px"
                }}
            />

            {expKeys.map((key) => {
                const expArray = expObj[key];
                console.log(!Array.isArray(expArray),'!Array.isArray(expArray)')
                if (!Array.isArray(expArray)) return null;

                // FIX 🔥 convert array of {label,ans} into object form
                const expData = {};
               
                expArray.forEach(item => {
                    console.log(item,'item in for each')
                    if (item.displayQuestion) {
                        expData[item.displayQuestion] = item.answer || "";
                    }
                });

                const companyName = expData["Company Name"];
                const role = expData["Role / Position"];
                const startDate = expData["Start Date"];
                const endDate = expData["End Date"];
                const description = expData["description"] || expData["Responsibilities"];

                console.log(expData,'exp data')

                console.log(!companyName && !role && !description,'!companyName && !role && !description')
                // if (!companyName && !role && !description) return null;
                // console.log(key,description)
                return (
                    <div key={key} style={{ marginTop: "8px" }}>
                        <div className="row">
                            <div className="sub-title">{companyName || "Company Name"}</div>
                            <div className="light">{role || "Role / Position"}</div>
                            <div className="light">
                                {startDate && endDate ? `${startDate}  ${endDate}` : ""}
                            </div>
                        </div>
                        {description && (
                            <p style={{ margin: "2px 0 0 0", fontSize: "14px" }}>{description}</p>
                        )}
                    </div>
                );
            })}
        </section>
    );
};

    // ---------------------- SKILLS -----------------------
    const renderSkills = () => {
        if (!hasSection(userData.skills)) return null;

        const ORDER = ["languages", "frameworks", "database", "others"];

        return (
            <section
                key={FORM_SECTIONS.SKILLS}
                draggable
                onDragStart={(e) => onDragStart(e, FORM_SECTIONS.SKILLS)}
                onDragOver={(e) => onDragOver(e, FORM_SECTIONS.SKILLS)}
                onDrop={(e) => onDrop(e, FORM_SECTIONS.SKILLS)}
                onDragEnd={onDragEnd}
                style={{ ...(getSectionContainerStyle ? getSectionContainerStyle(FORM_SECTIONS.SKILLS) : {}), marginTop: "1px" }}
            >
                <h2>Skills</h2>
                <div style={{ height: "1px", width: "100%", backgroundColor: "black", marginTop: "6px" }} />
                {ORDER.map((key) => {
                    const arr = userData.skills[key];
                    if (!hasSection(arr)) return null;
                    return (
                        <div key={key} style={{ marginTop: "-2px" }}>
                            <p style={{ margin: 0, fontSize: "14px" }}>
                                <span style={{ fontWeight: "bold" }}>{arr[0]?.displayQuestion}:</span>{" "}
                                {arr.map((q) => q.answer).filter(Boolean).join(", ")}
                            </p>
                        </div>
                    );
                })}
            </section>
        );
    };

    // ---------------------- EDUCATION -----------------------
    const renderEducation = () => {
        if (!hasSection(userData.education)) return null;

        const eduKeys = ["Degree", "higherSchool", "school"];

        const renderEduBlock = (key) => {
            const data = userData.education[key];
            if (!hasSection(data)) return null;

            const cgpa = getAnsSafe(data, "Degree CGPA/Percentage") || getAnsSafe(data, "12th CGPA/Percentage") || getAnsSafe(data, "10th CGPA/Percentage");
            const institute = getAnsSafe(data, "College Name") || getAnsSafe(data, "Junior College Name") || getAnsSafe(data, "School Name");
            const degreeType = getAnsSafe(data, "Degree Type");
            const branch = getAnsSafe(data, "Branch");
            const board = getAnsSafe(data, "Type Of Board");
            const stream = getAnsSafe(data, "Type Of Stream");
            const start = getAnsSafe(data, "Start Date");
            const end = getAnsSafe(data, "End Date");

            return (
                <div key={key} className="row" style={{ marginTop: "0px" }}>
                    <div style={{ maxWidth: "75%" }}>
                        <p className="sub-title">{institute}</p>
                        <p className="light">
                            {degreeType && degreeType}
                            {branch && ` — ${branch}`}
                            {!degreeType && !branch && stream && stream}
                            {!degreeType && !branch && !stream && board && board}
                            {cgpa && ((degreeType || branch || stream || board ? " — " : "") + `${cgpa} CGPA`)}
                        </p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                        <p className="light">{start} – {end}</p>
                    </div>
                </div>
            );
        };

        return (
            <section
                key={FORM_SECTIONS.EDUCATION}
                draggable
                onDragStart={(e) => onDragStart(e, FORM_SECTIONS.EDUCATION)}
                onDragOver={(e) => onDragOver(e, FORM_SECTIONS.EDUCATION)}
                onDrop={(e) => onDrop(e, FORM_SECTIONS.EDUCATION)}
                onDragEnd={onDragEnd}
                style={{ ...(getSectionContainerStyle ? getSectionContainerStyle(FORM_SECTIONS.EDUCATION) : {}), marginTop: "1px" }}
            >
                <h2>Education</h2>
                <div style={{ height: "1px", width: "100%", backgroundColor: "black", marginTop: "6px" }} />
                {eduKeys.map(renderEduBlock)}
            </section>
        );
    };

    // ---------------------- PROJECTS -----------------------
    const renderProjects = () => {
        if (!hasSection(userData.projects)) return null;
        const projectKeys = ["project1", "project2", "project3"];
        return (
            <section
                key={FORM_SECTIONS.PROJECT}
                draggable
                onDragStart={(e) => onDragStart(e, FORM_SECTIONS.PROJECT)}
                onDragOver={(e) => onDragOver(e, FORM_SECTIONS.PROJECT)}
                onDrop={(e) => onDrop(e, FORM_SECTIONS.PROJECT)}
                onDragEnd={onDragEnd}
                style={{ ...(getSectionContainerStyle ? getSectionContainerStyle(FORM_SECTIONS.PROJECT) : {}), marginTop: "9px" }}
            >
                <h2>Projects</h2>
                <div style={{ height: "1px", width: "100%", backgroundColor: "black", marginTop: "6px" }} />
                {projectKeys.map((key, index) => {
                    const projectData = userData.projects[key];
                    if (!hasSection(projectData)) return null;

                    const name = getAnsSafe(projectData, "Project Name");
                    const description = getAnsSafe(projectData, "Project Description");
                    const techStack = getAnsSafe(projectData, "Tech Stack");
                    const liveLink = getAnsSafe(projectData, "Live Link");

                    return (
                        <div key={key} style={{ marginTop: index === 0 ? "0px" : "0px" }}>
                            <div className="row">
                                <span className="sub-title">{name}</span>
                                {liveLink && <a href={liveLink} style={{ fontSize: "12px", textDecoration: "none", color: "rgb(29,78,216)" }}>Link to Demo</a>}
                            </div>
                            <p style={{ margin: "0", fontSize: "14px" }} dangerouslySetInnerHTML={{ __html: description }} />
                            <p className="bold">Tech Stack: {techStack}</p>
                        </div>
                    );
                })}
            </section>
        );
    };

    // ---------------------- CERTIFICATIONS -----------------------
    const renderCertifications = () => {
        if (!hasSection(userData.certifications)) return null;

        const normalizeCertifications = (raw) => {
            let result = [];
            if (Array.isArray(raw)) {
                if (raw.length && (raw[0].title || raw[0].platform || raw[0].link || raw[0].desc)) {
                    return raw.map((c) => ({
                        title: c.title || "",
                        desc: (c.platform ? `${c.platform} | ` : "") + (c.desc || ""),
                        link: c.link || "",
                    }));
                }

                const nameItem = raw.find((i) => i.displayQuestion?.toLowerCase().includes("name"));
                const linkItem = raw.find((i) => i.displayQuestion?.toLowerCase().includes("verify"));
                const descItem = raw.find((i) => i.displayQuestion?.toLowerCase().includes("description"));

                if (nameItem?.answer?.trim()) {
                    result.push({
                        title: nameItem.answer,
                        desc: descItem?.answer || "",
                        link: linkItem?.answer || "",
                    });
                }
                return result;
            }

            if (raw && typeof raw === "object") {
                Object.values(raw).forEach((child) => {
                    result = result.concat(normalizeCertifications(child));
                });
            }

            return result;
        };

        const certs = normalizeCertifications(userData.certifications);
        if (!certs.length) return null;

        return (
            <section
                key={FORM_SECTIONS.CERTIFICATIONS}
                draggable
                onDragStart={(e) => onDragStart(e, FORM_SECTIONS.CERTIFICATIONS)}
                onDragOver={(e) => onDragOver(e, FORM_SECTIONS.CERTIFICATIONS)}
                onDrop={(e) => onDrop(e, FORM_SECTIONS.CERTIFICATIONS)}
                onDragEnd={onDragEnd}
                style={{ ...(getSectionContainerStyle ? getSectionContainerStyle(FORM_SECTIONS.CERTIFICATIONS) : {}), marginTop: "9px" }}
            >
                <h2>Certifications</h2>
                <div style={{ height: "1px", width: "100%", backgroundColor: "black", marginTop: "6px" }} />
                {certs.map((cert, index) => (
                    <div key={index} style={{ marginTop: index === 0 ? "0px" : "0px" }}>
                        <div className="row">
                            <span className="sub-title">{cert.title}</span>
                            {cert.link && <a href={cert.link} style={{ fontSize: "12px", textDecoration: "underline", color: "rgb(29,78,216)", whiteSpace: "nowrap" }}>verify link</a>}
                        </div>
                        {cert.desc && <p style={{ marginTop: "2px", fontSize: "14px" }} dangerouslySetInnerHTML={{ __html: cert.desc }} />}
                    </div>
                ))}
            </section>
        );
    };

    return {
        renderExperience,
        renderSkills,
        renderEducation,
        renderProjects,
        renderCertifications
    };
}
