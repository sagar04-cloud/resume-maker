import React from 'react';
import type { ResumeData } from '../../types/resume';

export const TechnicalTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
    return (
        <div className="font-mono text-gray-800 bg-[#f8f9fa] h-full p-10 relative" style={{ minHeight: '297mm' }}>
            <header className="mb-8 pb-4 border-b-2 border-green-500">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{'>'} {data.personalInfo.firstName}_{data.personalInfo.lastName}</h1>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 font-medium">
                    {data.personalInfo.email && <span>email: "{data.personalInfo.email}"</span>}
                    {data.personalInfo.phone && <span>phone: "{data.personalInfo.phone}"</span>}
                    {data.personalInfo.github && <span className="text-green-600">github: "{data.personalInfo.github}"</span>}
                </div>
            </header>

            <div className="space-y-8">
                {data.summary && (
                    <section>
                        <h2 className="text-xl font-bold text-green-600 mb-3 bg-green-100 inline-block px-2 py-1">/* Summary */</h2>
                        <p className="text-sm leading-relaxed whitespace-pre-wrap px-4 border-l-2 border-green-200">{data.summary}</p>
                    </section>
                )}

                {data.skills.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-green-600 mb-3 bg-green-100 inline-block px-2 py-1">/* Tech_Stack */</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
                            {data.skills.map(skill => (
                                <div key={skill.id} className="text-sm">
                                    <span className="font-bold text-gray-900">{skill.name}</span>
                                    <div className="text-xs text-green-600">[{skill.level}]</div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {data.experience.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-green-600 mb-4 bg-green-100 inline-block px-2 py-1">/* Experience */</h2>
                        <div className="space-y-6 px-4">
                            {data.experience.map(exp => (
                                <div key={exp.id} className="border-l border-dashed border-gray-400 pl-4 py-1">
                                    <div className="text-sm text-gray-500 mb-1">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</div>
                                    <h3 className="text-lg font-bold text-gray-900">{exp.position} <span className="text-green-600 font-normal">@ {exp.company}</span></h3>
                                    <p className="text-sm mt-2 whitespace-pre-wrap">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {data.projects.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-green-600 mb-4 bg-green-100 inline-block px-2 py-1">/* Open_Source_&_Projects */</h2>
                        <div className="space-y-4 px-4">
                            {data.projects.map(proj => (
                                <div key={proj.id} className="bg-white p-4 border border-gray-200 shadow-sm rounded-sm">
                                    <h3 className="text-md font-bold text-gray-900 mb-1">{proj.name}</h3>
                                    {proj.link && <div className="text-xs text-blue-500 mb-2">{proj.link}</div>}
                                    <p className="text-sm whitespace-pre-wrap">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {data.education.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-green-600 mb-4 bg-green-100 inline-block px-2 py-1">/* Education */</h2>
                        <div className="px-4 space-y-4">
                            {data.education.map(edu => (
                                <div key={edu.id} className="border-l border-dashed border-gray-400 pl-4 py-1">
                                    <div className="text-sm text-gray-500 mb-1">{edu.startDate} - {edu.current ? 'Present' : edu.endDate}</div>
                                    <h3 className="text-md font-bold text-gray-900">{edu.school}</h3>
                                    <div className="text-sm">{edu.degree} in {edu.field}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};
