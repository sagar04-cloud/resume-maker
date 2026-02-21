import React from 'react';
import type { ResumeData } from '../../types/resume';

export const CoralTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
    return (
        <div className="font-sans text-gray-800 bg-white h-full relative" style={{ minHeight: '297mm' }}>
            <header className="bg-coral-50 bg-[#fff5f5] px-10 pt-16 pb-12 rounded-b-[40px] shadow-sm mb-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                <div className="relative z-10">
                    <h1 className="text-5xl font-extrabold text-[#e25c56] mb-3">{data.personalInfo.firstName} {data.personalInfo.lastName}</h1>
                    <div className="flex flex-wrap gap-4 text-sm font-semibold text-gray-600">
                        {data.personalInfo.email && <span className="bg-white/60 px-3 py-1 rounded-full shadow-sm">{data.personalInfo.email}</span>}
                        {data.personalInfo.phone && <span className="bg-white/60 px-3 py-1 rounded-full shadow-sm">{data.personalInfo.phone}</span>}
                        {data.personalInfo.location && <span className="bg-white/60 px-3 py-1 rounded-full shadow-sm">{data.personalInfo.location}</span>}
                        {data.personalInfo.github && <span className="bg-white/60 px-3 py-1 rounded-full shadow-sm text-blue-600">{data.personalInfo.github}</span>}
                    </div>
                </div>
            </header>

            <div className="px-12 grid grid-cols-5 gap-10">
                <div className="col-span-3 space-y-12">
                    {data.summary && (
                        <section className="relative">
                            <div className="absolute -left-6 top-0 w-2 h-full bg-[#fca5a5] rounded-full"></div>
                            <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-wide">About Me</h2>
                            <p className="text-gray-600 leading-relaxed font-medium">{data.summary}</p>
                        </section>
                    )}

                    {data.experience.length > 0 && (
                        <section className="relative">
                            <div className="absolute -left-6 top-0 w-2 h-full bg-[#fca5a5] rounded-full"></div>
                            <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-wide">Experience</h2>
                            <div className="space-y-8">
                                {data.experience.map(exp => (
                                    <div key={exp.id} className="bg-white rounded-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] p-5 border border-gray-100">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                                            <span className="text-xs font-bold text-[#e25c56] bg-red-50 px-2 py-1 rounded-md">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                                        </div>
                                        <div className="font-semibold text-gray-700 mb-3">{exp.company}</div>
                                        <p className="text-gray-500 text-sm leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="col-span-2 space-y-10">
                    {data.skills.length > 0 && (
                        <section>
                            <h2 className="text-xl font-black text-gray-900 mb-5 tracking-wide flex items-center gap-3">
                                <span className="w-8 h-1 bg-[#fca5a5] rounded-full"></span> Skills
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map(skill => (
                                    <div key={skill.id} className="text-sm font-semibold bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full">
                                        {skill.name} <span className="text-[#fca5a5] font-bold text-xs ml-1">{skill.level}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.education.length > 0 && (
                        <section>
                            <h2 className="text-xl font-black text-gray-900 mb-5 tracking-wide flex items-center gap-3">
                                <span className="w-8 h-1 bg-[#fca5a5] rounded-full"></span> Education
                            </h2>
                            <div className="space-y-5">
                                {data.education.map(edu => (
                                    <div key={edu.id} className="relative pl-4 border-l-2 border-[#fca5a5]">
                                        <div className="absolute w-3 h-3 bg-white border-2 border-[#e25c56] rounded-full -left-[7px] top-1"></div>
                                        <h3 className="text-md font-bold text-gray-900 mb-1">{edu.school}</h3>
                                        <div className="text-sm font-semibold text-gray-600">{edu.degree} in {edu.field}</div>
                                        <div className="text-xs text-gray-500 font-medium mt-1">{edu.startDate} - {edu.endDate}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.projects.length > 0 && (
                        <section>
                            <h2 className="text-xl font-black text-gray-900 mb-5 tracking-wide flex items-center gap-3">
                                <span className="w-8 h-1 bg-[#fca5a5] rounded-full"></span> Projects
                            </h2>
                            <div className="space-y-5">
                                {data.projects.map(proj => (
                                    <div key={proj.id} className="bg-gray-50 p-4 rounded-xl">
                                        <h3 className="text-md font-bold text-gray-900 mb-1">{proj.name}</h3>
                                        <p className="text-sm text-gray-600 mb-2 leading-relaxed">{proj.description}</p>
                                        {proj.link && <a href={proj.link} className="text-xs font-bold text-[#e25c56] hover:underline">View Project &rarr;</a>}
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
