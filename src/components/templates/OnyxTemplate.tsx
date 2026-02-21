import React from 'react';
import type { ResumeData } from '../../types/resume';

export const OnyxTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
    return (
        <div className="font-sans bg-gray-900 text-gray-300 h-full p-12 pr-12 relative" style={{ minHeight: '297mm' }}>
            <header className="mb-10 text-center border-b border-gray-700 pb-10">
                <h1 className="text-5xl font-black text-white uppercase tracking-tighter mb-4">{data.personalInfo.firstName} <span className="text-blue-500">{data.personalInfo.lastName}</span></h1>
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-400 font-medium">
                    {data.personalInfo.email && <span className="hover:text-blue-400 transition-colors cursor-pointer">{data.personalInfo.email}</span>}
                    {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
                    {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
                    {data.personalInfo.linkedin && <span className="text-blue-500">{data.personalInfo.linkedin}</span>}
                    {data.personalInfo.github && <span className="text-blue-500">{data.personalInfo.github}</span>}
                </div>
            </header>

            <div className="grid grid-cols-3 gap-12">
                <div className="col-span-2 space-y-10">
                    {data.summary && (
                        <section>
                            <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-4">
                                Summary <span className="h-px flex-1 bg-gradient-to-r from-blue-500 to-transparent"></span>
                            </h2>
                            <p className="text-sm leading-relaxed text-gray-400 font-medium">{data.summary}</p>
                        </section>
                    )}

                    {data.experience.length > 0 && (
                        <section>
                            <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-4">
                                Experience <span className="h-px flex-1 bg-gradient-to-r from-blue-500 to-transparent"></span>
                            </h2>
                            <div className="space-y-8">
                                {data.experience.map(exp => (
                                    <div key={exp.id} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-blue-500 before:rounded-full">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="text-lg font-bold text-white">{exp.position}</h3>
                                            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                                        </div>
                                        <div className="text-gray-400 text-sm font-semibold mb-3">{exp.company}</div>
                                        <p className="text-sm text-gray-500 leading-relaxed">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.projects.length > 0 && (
                        <section>
                            <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-4">
                                Projects <span className="h-px flex-1 bg-gradient-to-r from-blue-500 to-transparent"></span>
                            </h2>
                            <div className="space-y-6">
                                {data.projects.map(proj => (
                                    <div key={proj.id} className="bg-gray-800/50 p-5 rounded-lg border border-gray-700 hover:border-blue-500/50 transition-colors">
                                        <div className="flex justify-between items-baseline mb-2">
                                            <h3 className="text-md font-bold text-white">{proj.name}</h3>
                                            {proj.link && <span className="text-xs text-blue-400">{proj.link}</span>}
                                        </div>
                                        <p className="text-sm text-gray-400 leading-relaxed">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="space-y-10">
                    {data.education.length > 0 && (
                        <section>
                            <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-4">
                                Education
                            </h2>
                            <div className="space-y-6">
                                {data.education.map(edu => (
                                    <div key={edu.id}>
                                        <div className="text-sm font-bold text-white mb-1">{edu.school}</div>
                                        <div className="text-xs text-gray-400 mb-2">{edu.degree} in {edu.field}</div>
                                        <div className="text-xs font-mono text-blue-400">{edu.startDate} – {edu.current ? 'Present' : edu.endDate}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.skills.length > 0 && (
                        <section>
                            <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-4">
                                Skills
                            </h2>
                            <div className="flex flex-col gap-3">
                                {data.skills.map(skill => (
                                    <div key={skill.id} className="flex justify-between items-center bg-gray-800 px-3 py-2 rounded-md border border-gray-700">
                                        <span className="text-sm font-semibold text-gray-300">{skill.name}</span>
                                        <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2 py-1 rounded">{skill.level}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.certifications.length > 0 && (
                        <section>
                            <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-4">
                                Certifications
                            </h2>
                            <div className="space-y-4">
                                {data.certifications.map(cert => (
                                    <div key={cert.id} className="bg-gray-800/30 p-3 rounded-md border-l-2 border-blue-500">
                                        <div className="text-sm font-bold text-gray-200">{cert.name}</div>
                                        <div className="text-xs text-gray-500 mt-1">{cert.issuer} • {cert.date}</div>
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
