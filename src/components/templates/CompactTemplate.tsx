import React from 'react';
import type { ResumeData } from '../../types/resume';

export const CompactTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
    return (
        <div className="font-sans text-gray-900 bg-white h-full p-6 space-y-4 text-xs" style={{ minHeight: '297mm' }}>
            <header className="border-b-2 border-gray-900 pb-3 flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-black uppercase tracking-tight">{data.personalInfo.firstName} {data.personalInfo.lastName}</h1>
                    <div className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mt-1">Professional Resume</div>
                </div>
                <div className="text-right text-[10px] space-y-0.5 font-medium">
                    {data.personalInfo.email && <div>{data.personalInfo.email}</div>}
                    {data.personalInfo.phone && <div>{data.personalInfo.phone}</div>}
                    {data.personalInfo.location && <div>{data.personalInfo.location}</div>}
                    {data.personalInfo.linkedin && <div>{data.personalInfo.linkedin}</div>}
                </div>
            </header>

            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-8 space-y-4">
                    {data.summary && (
                        <section>
                            <div className="text-[10px] uppercase font-black tracking-widest text-gray-900 mb-1 border-b border-gray-300 pb-1 flex justify-between">
                                Summary <span className="bg-gray-900 w-12 h-[2px] mt-1.5 self-center inline-block ml-2"></span>
                            </div>
                            <p className="leading-tight text-gray-800 text-justify">{data.summary}</p>
                        </section>
                    )}

                    {data.experience.length > 0 && (
                        <section>
                            <div className="text-[10px] uppercase font-black tracking-widest text-gray-900 mb-2 border-b border-gray-300 pb-1">Experience</div>
                            <div className="space-y-3">
                                {data.experience.map(exp => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-baseline">
                                            <h3 className="text-sm font-bold text-gray-900">{exp.company} <span className="text-xs font-medium text-gray-600">— {exp.position}</span></h3>
                                            <span className="text-[10px] font-bold text-gray-500 uppercase">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                                        </div>
                                        <p className="text-[11px] leading-tight mt-1 whitespace-pre-wrap">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.projects.length > 0 && (
                        <section>
                            <div className="text-[10px] uppercase font-black tracking-widest text-gray-900 mb-2 border-b border-gray-300 pb-1">Projects</div>
                            <div className="grid grid-cols-2 gap-3">
                                {data.projects.map(proj => (
                                    <div key={proj.id} className="bg-gray-50 p-2 border border-gray-200">
                                        <h3 className="text-xs font-bold text-gray-900 mb-0.5">{proj.name}</h3>
                                        <p className="text-[10px] leading-tight text-gray-700 line-clamp-3">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="col-span-4 space-y-4 border-l border-gray-200 pl-4">
                    {data.skills.length > 0 && (
                        <section>
                            <div className="text-[10px] uppercase font-black tracking-widest text-gray-900 mb-2 border-b border-gray-300 pb-1">Skills</div>
                            <div className="flex flex-col gap-1.5">
                                {data.skills.map(skill => (
                                    <div key={skill.id} className="flex justify-between items-center text-[10px]">
                                        <span className="font-bold text-gray-800">{skill.name}</span>
                                        <span className="text-gray-500 bg-gray-100 px-1 py-0.5">{skill.level}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.education.length > 0 && (
                        <section>
                            <div className="text-[10px] uppercase font-black tracking-widest text-gray-900 mb-2 border-b border-gray-300 pb-1">Education</div>
                            <div className="space-y-2">
                                {data.education.map(edu => (
                                    <div key={edu.id} className="text-[10px] leading-snug">
                                        <h3 className="font-bold text-gray-900">{edu.school}</h3>
                                        <div className="text-gray-700">{edu.degree} in {edu.field}</div>
                                        <div className="text-[10px] text-gray-500 font-bold mt-0.5">{edu.startDate} – {edu.endDate}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.certifications.length > 0 && (
                        <section>
                            <div className="text-[10px] uppercase font-black tracking-widest text-gray-900 mb-2 border-b border-gray-300 pb-1">Certifications</div>
                            <div className="space-y-2">
                                {data.certifications.map(cert => (
                                    <div key={cert.id} className="text-[10px] leading-snug">
                                        <h3 className="font-bold text-gray-900">{cert.name}</h3>
                                        <div className="text-gray-700">{cert.issuer}</div>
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
