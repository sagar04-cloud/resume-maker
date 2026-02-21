import React from 'react';
import type { ResumeData } from '../../types/resume';

export const ClassicTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
    return (
        <div className="p-10 font-serif text-gray-900 leading-relaxed bg-white h-full relative" style={{ minHeight: '297mm' }}>
            <header className="text-center mb-8 border-b-[3px] border-double border-gray-800 pb-6">
                <h1 className="text-4xl font-bold uppercase tracking-widest text-[#111] font-serif">{data.personalInfo.firstName} {data.personalInfo.lastName}</h1>
                <div className="text-[15px] mt-4 flex flex-wrap justify-center items-center gap-2 text-gray-700 font-sans">
                    {[data.personalInfo.email, data.personalInfo.phone, data.personalInfo.location].filter(Boolean).map((item, index) => (
                        <React.Fragment key={index}>
                            {index > 0 && <span className="text-gray-400">•</span>}
                            <span>{item}</span>
                        </React.Fragment>
                    ))}
                </div>
                <div className="text-[14px] mt-2 flex flex-wrap justify-center items-center gap-2 text-gray-600 font-sans">
                    {[data.personalInfo.linkedin, data.personalInfo.github, data.personalInfo.website].filter(Boolean).map((item, index) => (
                        <React.Fragment key={index}>
                            {index > 0 && <span className="text-gray-400">|</span>}
                            <span>{item}</span>
                        </React.Fragment>
                    ))}
                </div>
            </header>

            {data.summary && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold uppercase border-b border-gray-300 mb-3 tracking-wider">Professional Summary</h2>
                    <p className="text-sm text-gray-800 whitespace-pre-wrap">{data.summary}</p>
                </section>
            )}

            {data.experience.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold uppercase border-b border-gray-300 mb-4 tracking-wider">Experience</h2>
                    <div className="space-y-5">
                        {data.experience.map(exp => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                                    <span className="text-sm font-semibold text-gray-600">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                                </div>
                                <div className="text-md font-medium text-gray-700 mb-2">{exp.company}</div>
                                <p className="text-sm text-gray-800 whitespace-pre-wrap pl-4 border-l-2 border-gray-200">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {data.education.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold uppercase border-b border-gray-300 mb-4 tracking-wider">Education</h2>
                    <div className="space-y-4">
                        {data.education.map(edu => (
                            <div key={edu.id} className="flex justify-between items-baseline">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">{edu.school}</h3>
                                    <div className="text-sm text-gray-700">{edu.degree} in {edu.field}</div>
                                </div>
                                <span className="text-sm font-semibold text-gray-600">{edu.startDate} - {edu.current ? 'Present' : edu.endDate}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {data.skills.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold uppercase border-b border-gray-300 mb-4 tracking-wider">Skills</h2>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                        {data.skills.map(skill => (
                            <div key={skill.id} className="text-sm break-inside-avoid">
                                <span className="font-bold text-gray-900">{skill.name}</span> <span className="text-gray-500 italic">({skill.level})</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {data.projects.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold uppercase border-b border-gray-300 mb-4 tracking-wider">Projects</h2>
                    <div className="space-y-4">
                        {data.projects.map(proj => (
                            <div key={proj.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="text-lg font-bold text-gray-900">{proj.name}</h3>
                                    {proj.link && <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} className="text-sm text-blue-600 underline">{proj.link}</a>}
                                </div>
                                <p className="text-sm text-gray-800 whitespace-pre-wrap">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {data.certifications.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold uppercase border-b border-gray-300 mb-4 tracking-wider">Certifications</h2>
                    <div className="space-y-3">
                        {data.certifications.map(cert => (
                            <div key={cert.id} className="flex justify-between items-baseline">
                                <div>
                                    <span className="font-bold text-gray-900">{cert.name}</span> — <span className="text-gray-700">{cert.issuer}</span>
                                </div>
                                <span className="text-sm text-gray-600">{cert.date}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};
