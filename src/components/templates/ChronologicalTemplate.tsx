import React from 'react';
import type { ResumeData } from '../../types/resume';

export const ChronologicalTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
    return (
        <div className="font-serif text-gray-800 bg-white h-full relative" style={{ minHeight: '297mm' }}>
            <header className="p-10 pb-6 bg-gray-50 border-b-4 border-gray-900 text-center relative overflow-hidden">
                <h1 className="text-4xl font-bold uppercase tracking-widest text-gray-900 mb-2 relative z-10">{data.personalInfo.firstName} {data.personalInfo.lastName}</h1>
                <div className="flex flex-wrap justify-center gap-4 text-xs font-medium tracking-widest uppercase text-gray-600 relative z-10">
                    {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
                    {data.personalInfo.phone && <span>• {data.personalInfo.phone}</span>}
                    {data.personalInfo.location && <span>• {data.personalInfo.location}</span>}
                </div>
            </header>

            <div className="p-12 space-y-12">
                <div className="flex">
                    <div className="w-1/4 pr-8 border-r-2 border-gray-200">
                        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest sticky text-right">Timeline</h2>
                    </div>
                    <div className="w-3/4 pl-8 space-y-12">

                        {data.summary && (
                            <section className="relative">
                                <div className="absolute w-4 h-4 bg-gray-900 rounded-full -left-[41px] top-1"></div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3 uppercase tracking-wide">Summary</h3>
                                <p className="text-gray-700 leading-relaxed font-medium">{data.summary}</p>
                            </section>
                        )}

                        {data.experience.length > 0 && (
                            <section>
                                <h3 className="text-2xl font-bold text-gray-900 mb-8 uppercase tracking-wide relative">
                                    <div className="absolute w-4 h-4 bg-gray-900 rounded-full -left-[41px] top-2"></div>
                                    Experience
                                </h3>
                                <div className="space-y-10">
                                    {data.experience.map(exp => (
                                        <div key={exp.id} className="relative">
                                            <div className="absolute -left-[41px] top-2 w-4 h-px bg-gray-300"></div>
                                            <div className="flex flex-col mb-2">
                                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                                                <h4 className="text-xl font-bold text-gray-900 leading-none">{exp.position}</h4>
                                            </div>
                                            <div className="text-md font-bold text-blue-700 mb-3">{exp.company}</div>
                                            <p className="text-sm text-gray-700 leading-relaxed">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {data.education.length > 0 && (
                            <section>
                                <h3 className="text-2xl font-bold text-gray-900 mb-8 uppercase tracking-wide relative">
                                    <div className="absolute w-4 h-4 bg-gray-900 rounded-full -left-[41px] top-2"></div>
                                    Education
                                </h3>
                                <div className="space-y-8">
                                    {data.education.map(edu => (
                                        <div key={edu.id} className="relative">
                                            <div className="absolute -left-[41px] top-2 w-4 h-px bg-gray-300"></div>
                                            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">{edu.startDate} - {edu.endDate}</span>
                                            <h4 className="text-lg font-bold text-gray-900">{edu.school}</h4>
                                            <div className="text-md text-gray-700 font-medium">{edu.degree} in {edu.field}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        <div className="grid grid-cols-2 gap-8">
                            {data.skills.length > 0 && (
                                <section>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide relative">
                                        <div className="absolute w-4 h-4 bg-gray-900 rounded-full -left-[41px] top-1"></div>
                                        Skills
                                    </h3>
                                    <div className="space-y-2">
                                        {data.skills.map(skill => (
                                            <div key={skill.id} className="flex justify-between border-b border-gray-100 pb-1">
                                                <span className="text-sm font-bold text-gray-800">{skill.name}</span>
                                                <span className="text-xs text-gray-500 uppercase">{skill.level}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {data.projects.length > 0 && (
                                <section>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">
                                        Projects
                                    </h3>
                                    <div className="space-y-4">
                                        {data.projects.map(proj => (
                                            <div key={proj.id} className="bg-gray-50 p-3 shadow-sm border border-gray-100">
                                                <h4 className="text-md font-bold text-gray-900 mb-1">{proj.name}</h4>
                                                <p className="text-xs text-gray-600 line-clamp-2">{proj.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};
