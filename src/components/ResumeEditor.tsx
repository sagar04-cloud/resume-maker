import React from 'react';
import type { ResumeData } from '../types/resume';
import { PlusCircle, Trash2, GripVertical } from 'lucide-react';

interface ResumeEditorProps {
    data: ResumeData;
    onChange: (data: ResumeData) => void;
}

export const ResumeEditor: React.FC<ResumeEditorProps> = ({ data, onChange }) => {
    const handleChange = (section: keyof ResumeData, field: string, value: string, id?: string) => {
        if (id !== undefined) {
            if (Array.isArray(data[section])) {
                const newArray = (data[section] as any[]).map(item =>
                    item.id === id ? { ...item, [field]: value } : item
                );
                onChange({ ...data, [section]: newArray });
            }
        } else {
            if (typeof data[section] === 'object' && !Array.isArray(data[section])) {
                onChange({
                    ...data,
                    [section]: { ...(data[section] as object), [field]: value }
                });
            } else {
                onChange({ ...data, [section]: value });
            }
        }
    };

    const addItem = (section: keyof ResumeData, item: any) => {
        onChange({ ...data, [section]: [...(data[section] as any[]), item] });
    };

    const removeItem = (section: keyof ResumeData, id: string) => {
        onChange({
            ...data,
            [section]: (data[section] as any[]).filter(item => item.id !== id)
        });
    };

    const SectionTitle = ({ title }: { title: string }) => (
        <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 mb-4">{title}</h3>
    );

    return (
        <div className="p-8 space-y-10">
            <section>
                <SectionTitle title="Personal Information" />
                <div className="grid grid-cols-2 gap-4">
                    <input className="input-field" placeholder="First Name" value={data.personalInfo.firstName} onChange={e => handleChange('personalInfo', 'firstName', e.target.value)} />
                    <input className="input-field" placeholder="Last Name" value={data.personalInfo.lastName} onChange={e => handleChange('personalInfo', 'lastName', e.target.value)} />
                    <input className="input-field" placeholder="Email" type="email" value={data.personalInfo.email} onChange={e => handleChange('personalInfo', 'email', e.target.value)} />
                    <input className="input-field" placeholder="Phone" value={data.personalInfo.phone} onChange={e => handleChange('personalInfo', 'phone', e.target.value)} />
                    <input className="input-field col-span-2" placeholder="Location" value={data.personalInfo.location} onChange={e => handleChange('personalInfo', 'location', e.target.value)} />
                    <input className="input-field" placeholder="Website" value={data.personalInfo.website} onChange={e => handleChange('personalInfo', 'website', e.target.value)} />
                    <input className="input-field" placeholder="LinkedIn" value={data.personalInfo.linkedin} onChange={e => handleChange('personalInfo', 'linkedin', e.target.value)} />
                    <input className="input-field col-span-2" placeholder="GitHub" value={data.personalInfo.github} onChange={e => handleChange('personalInfo', 'github', e.target.value)} />
                </div>
            </section>

            <section>
                <SectionTitle title="Professional Summary" />
                <textarea
                    className="input-field min-h-[120px]"
                    placeholder="Professional Summary"
                    value={data.summary}
                    onChange={e => onChange({ ...data, summary: e.target.value })}
                />
            </section>

            <section>
                <div className="flex justify-between items-center mb-4">
                    <SectionTitle title="Experience" />
                    <button
                        onClick={() => addItem('experience', { id: Date.now().toString(), company: '', position: '', startDate: '', endDate: '', description: '', current: false })}
                        className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                    >
                        <PlusCircle className="w-4 h-4" /> Add
                    </button>
                </div>
                <div className="space-y-6">
                    {data.experience.map(exp => (
                        <div key={exp.id} className="relative p-4 border border-gray-200 rounded-lg bg-gray-50/50 group">
                            <button onClick={() => removeItem('experience', exp.id)} className="absolute -top-3 -right-3 p-1.5 bg-red-100 text-red-600 rounded-full hover:bg-red-200 hidden group-hover:block transition"><Trash2 className="w-4 h-4" /></button>
                            <div className="grid grid-cols-2 gap-4">
                                <input className="input-field" placeholder="Company" value={exp.company} onChange={e => handleChange('experience', 'company', e.target.value, exp.id)} />
                                <input className="input-field" placeholder="Position" value={exp.position} onChange={e => handleChange('experience', 'position', e.target.value, exp.id)} />
                                <input className="input-field" placeholder="Start Date" value={exp.startDate} onChange={e => handleChange('experience', 'startDate', e.target.value, exp.id)} />
                                <input className="input-field" placeholder="End Date" value={exp.endDate} onChange={e => handleChange('experience', 'endDate', e.target.value, exp.id)} />
                                <textarea className="input-field col-span-2 min-h-[100px]" placeholder="Description (Bullet points recommended)" value={exp.description} onChange={e => handleChange('experience', 'description', e.target.value, exp.id)} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <div className="flex justify-between items-center mb-4">
                    <SectionTitle title="Education" />
                    <button onClick={() => addItem('education', { id: Date.now().toString(), school: '', degree: '', field: '', startDate: '', endDate: '', current: false })} className="text-blue-600 hover:text-blue-800 flex items-center gap-1"><PlusCircle className="w-4 h-4" /> Add</button>
                </div>
                <div className="space-y-4">
                    {data.education.map(edu => (
                        <div key={edu.id} className="relative p-4 border border-gray-200 rounded-lg bg-gray-50/50 group">
                            <button onClick={() => removeItem('education', edu.id)} className="absolute -top-3 -right-3 p-1.5 bg-red-100 text-red-600 rounded-full hover:bg-red-200 hidden group-hover:block"><Trash2 className="w-4 h-4" /></button>
                            <div className="grid grid-cols-2 gap-4">
                                <input className="input-field" placeholder="School" value={edu.school} onChange={e => handleChange('education', 'school', e.target.value, edu.id)} />
                                <input className="input-field" placeholder="Degree" value={edu.degree} onChange={e => handleChange('education', 'degree', e.target.value, edu.id)} />
                                <input className="input-field col-span-2" placeholder="Field of Study" value={edu.field} onChange={e => handleChange('education', 'field', e.target.value, edu.id)} />
                                <input className="input-field" placeholder="Start Date" value={edu.startDate} onChange={e => handleChange('education', 'startDate', e.target.value, edu.id)} />
                                <input className="input-field" placeholder="End Date" value={edu.endDate} onChange={e => handleChange('education', 'endDate', e.target.value, edu.id)} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <div className="flex justify-between items-center mb-4">
                    <SectionTitle title="Skills" />
                    <button onClick={() => addItem('skills', { id: Date.now().toString(), name: '', level: 'Intermediate' })} className="text-blue-600 hover:text-blue-800 flex items-center gap-1"><PlusCircle className="w-4 h-4" /> Add</button>
                </div>
                <div className="space-y-4">
                    {data.skills.map(skill => (
                        <div key={skill.id} className="flex gap-4 items-center group">
                            <GripVertical className="text-gray-400 cursor-move" />
                            <input className="input-field flex-1" placeholder="Skill Name" value={skill.name} onChange={e => handleChange('skills', 'name', e.target.value, skill.id)} />
                            <select className="input-field w-40" value={skill.level} onChange={e => handleChange('skills', 'level', e.target.value, skill.id)}>
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                                <option value="Expert">Expert</option>
                            </select>
                            <button onClick={() => removeItem('skills', skill.id)} className="text-red-500 hover:text-red-700 p-2"><Trash2 className="w-5 h-5" /></button>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <div className="flex justify-between items-center mb-4">
                    <SectionTitle title="Projects" />
                    <button onClick={() => addItem('projects', { id: Date.now().toString(), name: '', description: '', link: '' })} className="text-blue-600 hover:text-blue-800 flex items-center gap-1"><PlusCircle className="w-4 h-4" /> Add</button>
                </div>
                <div className="space-y-4">
                    {data.projects.map(project => (
                        <div key={project.id} className="relative p-4 border border-gray-200 rounded-lg bg-gray-50/50 group">
                            <button onClick={() => removeItem('projects', project.id)} className="absolute -top-3 -right-3 p-1.5 bg-red-100 text-red-600 rounded-full hover:bg-red-200 hidden group-hover:block"><Trash2 className="w-4 h-4" /></button>
                            <div className="grid grid-cols-1 gap-4">
                                <input className="input-field" placeholder="Project Name" value={project.name} onChange={e => handleChange('projects', 'name', e.target.value, project.id)} />
                                <input className="input-field" placeholder="Link" value={project.link} onChange={e => handleChange('projects', 'link', e.target.value, project.id)} />
                                <textarea className="input-field min-h-[80px]" placeholder="Description" value={project.description} onChange={e => handleChange('projects', 'description', e.target.value, project.id)} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <div className="flex justify-between items-center mb-4">
                    <SectionTitle title="Certifications" />
                    <button onClick={() => addItem('certifications', { id: Date.now().toString(), name: '', issuer: '', date: '' })} className="text-blue-600 hover:text-blue-800 flex items-center gap-1"><PlusCircle className="w-4 h-4" /> Add</button>
                </div>
                <div className="space-y-4">
                    {data.certifications.map(cert => (
                        <div key={cert.id} className="relative p-4 border border-gray-200 rounded-lg bg-gray-50/50 group">
                            <button onClick={() => removeItem('certifications', cert.id)} className="absolute -top-3 -right-3 p-1.5 bg-red-100 text-red-600 rounded-full hover:bg-red-200 hidden group-hover:block"><Trash2 className="w-4 h-4" /></button>
                            <div className="grid grid-cols-2 gap-4">
                                <input className="input-field col-span-2" placeholder="Certification Name" value={cert.name} onChange={e => handleChange('certifications', 'name', e.target.value, cert.id)} />
                                <input className="input-field" placeholder="Issuer" value={cert.issuer} onChange={e => handleChange('certifications', 'issuer', e.target.value, cert.id)} />
                                <input className="input-field" placeholder="Date" value={cert.date} onChange={e => handleChange('certifications', 'date', e.target.value, cert.id)} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <style>{`
        .input-field {
          width: 100%;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          border: 1px solid #e2e8f0;
          background-color: #f8fafc;
          transition: all 0.2s;
          color: #0f172a;
          font-size: 0.875rem;
        }
        .input-field:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
          background-color: #ffffff;
        }
        .input-field::placeholder {
          color: #94a3b8;
        }
      `}</style>
        </div>
    );
};
