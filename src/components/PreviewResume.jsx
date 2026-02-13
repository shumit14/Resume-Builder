import React from "react";
import "../components/templateCss/template.css";
import useResumeSection, { getAnsSafe } from "../utils/renderResume/renderResume";

const PreviewResume = ({
    userData,
    hasSection,
    onDragStart,
    onDragOver,
    onDrop,
    onDragEnd,
    getSectionContainerStyle
}) => {

    const {
        renderExperience,
        renderSkills,
        renderEducation,
        renderProjects,
        renderCertifications
    } = useResumeSection({
        userData,
        hasSection,
        onDragStart,
        onDragOver,
        onDrop,
        onDragEnd,
        getSectionContainerStyle
    });

    // Dynamic Header
    const firstName = hasSection(userData.intro) ? getAnsSafe(userData.intro, "First Name") : "";
    const lastName = hasSection(userData.intro) ? getAnsSafe(userData.intro, "Last Name") : "";
    const email = hasSection(userData.intro) ? getAnsSafe(userData.intro, "email") : "";
    const phone = hasSection(userData.intro) ? getAnsSafe(userData.intro, "Phone Number") : "";
    const github = hasSection(userData.intro) ? getAnsSafe(userData.intro, "Git Link") : "";
    const linkedin = hasSection(userData.intro) ? getAnsSafe(userData.intro, "LinkedIn Link") : "";

    // Summary from objective
    const summary = hasSection(userData.objective) ? getAnsSafe(userData.objective, "Objective") || (userData.objective[0]?.answer || "") : "";

    return (
        <div className="wrap divToPrint">
            {/* HEADER */}
            <div className="name">{firstName} {lastName}</div>
            <div className="contact">
                {email && <a href={`mailto:${email}`}>{email}</a>} {email && " • "}
                {phone && <a href={`tel:${phone}`}>{phone}</a>} {phone && " • "}
                {linkedin && <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>} {linkedin && " • "}
                {github && <a href={github} target="_blank" rel="noreferrer">GitHub</a>}
            </div>

            {/* SUMMARY */}
            {summary && (
    <section className="section">
        <h2>Summary</h2>
        <p dangerouslySetInnerHTML={{ __html: summary }} />
    </section>
)}

            {/* EDUCATION */}
            {renderEducation()}

            {/* TECHNICAL SKILLS */}
            {renderSkills()}

            {/* EXPERIENCE */}
            {renderExperience()}

            {/* PROJECTS */}
            {renderProjects()}

            {/* CERTIFICATIONS */}
            {renderCertifications()}
        </div>
    );
};

export default PreviewResume;
