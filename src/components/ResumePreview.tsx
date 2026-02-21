import React from 'react';
import type { ResumeData } from '../types/resume';

// Template Imports
import { ClassicTemplate } from './templates/ClassicTemplate.tsx';
import { ModernTemplate } from './templates/ModernTemplate.tsx';
import { OnyxTemplate } from './templates/OnyxTemplate.tsx';
import { TechnicalTemplate } from './templates/TechnicalTemplate.tsx';
import { ExecutiveTemplate } from './templates/ExecutiveTemplate.tsx';
import { CoralTemplate } from './templates/CoralTemplate.tsx';
import { ChronologicalTemplate } from './templates/ChronologicalTemplate.tsx';
import { CompactTemplate } from './templates/CompactTemplate.tsx';

interface ResumePreviewProps {
    data: ResumeData;
    template: string;
    componentRef: any;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, template, componentRef }) => {
    const renderTemplate = () => {
        switch (template) {
            case 'classic': return <ClassicTemplate data={data} />;
            case 'modern': return <ModernTemplate data={data} />;
            case 'onyx': return <OnyxTemplate data={data} />;
            case 'technical': return <TechnicalTemplate data={data} />;
            case 'executive': return <ExecutiveTemplate data={data} />;
            case 'coral': return <CoralTemplate data={data} />;
            case 'chronological': return <ChronologicalTemplate data={data} />;
            case 'compact': return <CompactTemplate data={data} />;
            default: return <ModernTemplate data={data} />;
        }
    };

    return (
        <div
            ref={componentRef as any}
            className="bg-white overflow-hidden print:shadow-none print:m-0 w-[210mm] min-h-[297mm] mx-auto box-border"
            style={{
                width: '210mm',
                minHeight: '297mm',
            }}
        >
            {renderTemplate()}
        </div>
    );
};
