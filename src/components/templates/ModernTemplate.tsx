import React from 'react';
import type { ResumeData } from '../../types/resume';

export const ModernTemplate: React.FC<{ data: ResumeData }> = ({ data }) => {
    return (
        <div className="flex h-full font-sans bg-white relative" style={{ minHeight: '297mm' }}>
            {/* Sidebar */}
            <div className="w-1/3 bg-gray-100 p-8 text-gray-800 border-r border-gray-200" style={{ backgroundColor: '#f3f4f6' }}>
                <div className="mb-10 text-center">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight leading-none mb-2">{data.personalInfo.firstName} <br /> {data.personalInfo.lastName}</h1>
                    <div className="w-12 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="space-y-6 text-sm mb-10">
                    <h3 className="uppercase tracking-widest text-xs font-bold text-gray-500 mb-4 border-b pb-2">Contact</h3>
                    {data.personalInfo.email && <div className="break-words font-medium">{data.personalInfo.email}</div>}
                    {data.personalInfo.phone && <div className="font-medium text-gray-600">{data.personalInfo.phone}</div>}
                    {data.personalInfo.location && <div className="font-medium text-gray-600">{data.personalInfo.location}</div>}
                    {data.personalInfo.linkedin && <div className="break-words font-medium text-blue-600 pt-2">{data.personalInfo.linkedin}</div>}
                    {data.personalInfo.github && <div className="break-words font-medium text-blue-600">{data.personalInfo.github}</div>}
                    {data.personalInfo.website && <div className="break-words font-medium text-blue-600">{data.personalInfo.website}</div>}
                </div>

                {data.skills.length > 0 && (
                    <div className="mb-10">
                        <h3 className="uppercase tracking-widest text-xs font-bold text-gray-500 mb-4 border-b pb-2">Skills</h3>
                        <div className="space-y-3 font-medium text-sm text-gray-700">
                            {data.skills.map(skill => (
                                <div key={skill.id} className="flex justify-between items-center">
                                    <span>{skill.name}</span>
                                    <span className="text-xs px-2 py-0.5 bg-gray-200 text-gray-600 rounded-lg whitespace-nowrap">{skill.level}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {data.certifications.length > 0 && (
                    <div>
                        <h3 className="uppercase tracking-widest text-xs font-bold text-gray-500 mb-4 border-b pb-2">Certifications</h3>
                        <div className="space-y-4 text-sm font-medium">
                            {data.certifications.map(cert => (
                                <div key={cert.id}>
                                    <div className="text-gray-900 font-bold">{cert.name}</div>
                                    <div className="text-gray-600 text-xs">{cert.issuer} | {cert.date}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className="w-2/3 p-10 pt-12 space-y-8 bg-white" style={{ minHeight: '297mm' }}>
                {data.summary && (
                    <section>
                        <h3 className="uppercase tracking-widest text-sm font-bold text-blue-500 mb-3 flex items-center gap-2">
                            <span className="w-6 h-px bg-blue-500"></span> Profile
                        </h3>
                        <p className="text-gray-700 leading-relaxed text-sm whitespace-pre-wrap font-medium">{data.summary}</p>
                    </section>
                )}

                {data.experience.length > 0 && (
                    <section>
                        <h3 className="uppercase tracking-widest text-sm font-bold text-blue-500 mb-5 flex items-center gap-2">
                            <span className="w-6 h-px bg-blue-500"></span> Experience
                        </h3>
                        <div className="space-y-6">
                            {data.experience.map(exp => (
                                <div key={exp.id} className="relative group pl-5 border-l-2 border-gray-100">
                                    <div className="absolute w-2 h-2 bg-blue-500 rounded-full -left-[5px] top-1.5 shadow-[0_0_0_4px_white]"></div>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="text-gray-900 font-bold">{exp.position}</h4>
                                        <span className="text-xs font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-md">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                                    </div>
                                    <div className="text-blue-600 text-sm font-semibold mb-2">{exp.company}</div>
                                    <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {data.education.length > 0 && (
                    <section>
                        <h3 className="uppercase tracking-widest text-sm font-bold text-blue-500 mb-5 flex items-center gap-2">
                            <span className="w-6 h-px bg-blue-500"></span> Education
                        </h3>
                        <div className="space-y-5">
                            {data.education.map(edu => (
                                <div key={edu.id} className="pl-5 border-l-2 border-gray-100 relative">
                                    <div className="absolute w-2 h-2 bg-gray-300 rounded-full -left-[5px] top-1.5 shadow-[0_0_0_4px_white]"></div>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="text-gray-900 font-bold">{edu.school}</h4>
                                        <span className="text-xs font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-md">{edu.startDate} - {edu.current ? 'Present' : edu.endDate}</span>
                                    </div>
                                    <div className="text-gray-600 text-sm font-medium">{edu.degree} in {edu.field}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {data.projects.length > 0 && (
                    <section>
                        <h3 className="uppercase tracking-widest text-sm font-bold text-blue-500 mb-5 flex items-center gap-2">
                            <span className="w-6 h-px bg-blue-500"></span> Projects
                        </h3>
                        <div className="space-y-5">
                            {data.projects.map(proj => (
                                <div key={proj.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                    <div className="flex justify-between items-baseline mb-2">
                                        <h4 className="text-gray-900 font-bold text-sm">{proj.name}</h4>
                                        {proj.link && <a href={proj.link} className="text-xs text-blue-500 hover:underline">{proj.link}</a>}
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};
