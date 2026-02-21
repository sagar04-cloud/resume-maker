import React from 'react';
import type { ResumeData } from '../../types/resume';

export const ExecutiveTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
    return (
        <div className="font-sans text-gray-800 bg-white h-full relative" style={{ minHeight: '297mm', padding: '12mm' }}>
            <header className="mb-10 text-center flex flex-col items-center">
                <h1 className="text-4xl font-light tracking-wide text-gray-900 mb-2 uppercase">{data.personalInfo.firstName} <span className="font-bold">{data.personalInfo.lastName}</span></h1>
                <div className="w-16 h-0.5 bg-gray-900 mt-2 mb-4"></div>
                <div className="flex flex-wrap gap-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                    {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
                    {data.personalInfo.phone && <span>| {data.personalInfo.phone}</span>}
                    {data.personalInfo.location && <span>| {data.personalInfo.location}</span>}
                    {data.personalInfo.linkedin && <span>| {data.personalInfo.linkedin}</span>}
                </div>
            </header>

            {data.summary && (
                <section className="mb-10">
                    <p className="text-sm leading-relaxed text-gray-600 text-justify columns-2 gap-8">{data.summary}</p>
                </section>
            )}

            <div className="grid grid-cols-3 gap-10 border-t border-gray-200 pt-8">
                <div className="col-span-2 space-y-10">
                    {data.experience.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6 border-b border-gray-900 pb-2">Professional Experience</h2>
                            <div className="space-y-8">
                                {data.experience.map(exp => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-end mb-1">
                                            <h3 className="text-lg font-bold text-gray-900 leading-none">{exp.position}</h3>
                                            <span className="text-xs font-bold text-gray-500 tracking-wider uppercase">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                                        </div>
                                        <div className="text-sm font-bold text-gray-600 mb-3">{exp.company}</div>
                                        <p className="text-sm text-gray-600 leading-relaxed text-justify">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.projects.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6 border-b border-gray-900 pb-2">Key Initiatives & Projects</h2>
                            <div className="space-y-6">
                                {data.projects.map(proj => (
                                    <div key={proj.id}>
                                        <h3 className="text-md font-bold text-gray-900 mb-1">{proj.name}</h3>
                                        <p className="text-sm text-gray-600 leading-relaxed">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="space-y-10 border-l border-gray-200 pl-8">
                    {data.skills.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6 border-b border-gray-900 pb-2">Core Competencies</h2>
                            <div className="space-y-3">
                                {data.skills.map(skill => (
                                    <div key={skill.id} className="text-xs font-bold text-gray-600 tracking-wide uppercase border border-gray-200 p-2 text-center rounded bg-gray-50/50">
                                        {skill.name}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.education.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6 border-b border-gray-900 pb-2">Education</h2>
                            <div className="space-y-6">
                                {data.education.map(edu => (
                                    <div key={edu.id}>
                                        <h3 className="text-sm font-bold text-gray-900">{edu.school}</h3>
                                        <div className="text-sm text-gray-600">{edu.degree}</div>
                                        <div className="text-xs text-gray-500 mt-1">{edu.field} • {edu.startDate} - {edu.endDate}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};
