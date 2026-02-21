import React, { useState, useEffect } from 'react';
import type { ResumeData } from '../types/resume';
import { analyzeResume } from '../services/geminiService';
import type { ATSResult } from '../services/geminiService';
import { CheckCircle, AlertTriangle, Lightbulb, TrendingUp, Loader2 } from 'lucide-react';

interface ATSAnalysisProps {
    data: ResumeData;
}

export const ATSAnalysis: React.FC<ATSAnalysisProps> = ({ data }) => {
    const [loading, setLoading] = useState(true);
    const [result, setResult] = useState<ATSResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const runAnalysis = async () => {
            setLoading(true);
            setError(null);
            try {
                const resumeText = JSON.stringify(data, null, 2);
                const analysis = await analyzeResume(resumeText);
                setResult(analysis);
            } catch (err: any) {
                setError(err.message || 'Failed to analyze resume. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        runAnalysis();
    }, [data]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center h-full">
                <Loader2 className="w-12 h-12 text-violet-600 animate-spin mb-4" />
                <h3 className="text-xl font-semibold text-gray-800">Analyzing your resume...</h3>
                <p className="text-gray-500 mt-2 max-w-md">Our AI is scanning your resume against industry standards, extracting keywords, and identifying potential improvements.</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-8 text-center text-red-600">
                <AlertTriangle className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-bold">Analysis Error</h3>
                <p className="mt-2">{error}</p>
            </div>
        );
    }

    if (!result) return null;

    const scoreColor = result.score >= 80 ? 'text-green-600' : result.score >= 60 ? 'text-yellow-500' : 'text-red-500';
    const scoreBg = result.score >= 80 ? 'bg-green-50 outline-green-200' : result.score >= 60 ? 'bg-yellow-50 outline-yellow-200' : 'bg-red-50 outline-red-200';

    return (
        <div className="space-y-8">
            {/* Score Section */}
            <div className={`p-8 rounded-2xl flex flex-col items-center text-center outline outline-2 outline-offset-[-2px] ${scoreBg}`}>
                <div className={`text-6xl font-black mb-2 ${scoreColor}`}>
                    {result.score}
                    <span className="text-3xl text-gray-400">/100</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800">ATS Compatibility Score</h3>
                <p className="text-sm text-gray-600 mt-2 max-w-lg">
                    {result.score >= 80 ? 'Great job! Your resume is highly compatible with most ATS.' :
                        result.score >= 60 ? 'Good start, but some improvements can boost your visibility.' :
                            'Your resume might be getting filtered out. Please address the critical issues.'}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Critical Issues */}
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                    <h4 className="flex items-center gap-2 text-red-800 font-bold mb-4 text-lg">
                        <AlertTriangle className="w-5 h-5" /> Critical Issues
                    </h4>
                    {result.criticalIssues.length > 0 ? (
                        <ul className="space-y-3">
                            {result.criticalIssues.map((issue, idx) => (
                                <li key={idx} className="flex gap-2 text-red-700 items-start">
                                    <span className="mt-1 text-red-500 text-xs">●</span> {issue}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-green-700 flex items-center gap-2"><CheckCircle className="w-4 h-4" /> No critical issues found.</p>
                    )}
                </div>

                {/* Smart Suggestions */}
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                    <h4 className="flex items-center gap-2 text-blue-800 font-bold mb-4 text-lg">
                        <Lightbulb className="w-5 h-5" /> Smart Suggestions
                    </h4>
                    <ul className="space-y-3">
                        {result.smartSuggestions.map((suggestion, idx) => (
                            <li key={idx} className="flex gap-2 text-blue-700 items-start">
                                <span className="mt-1 text-blue-500 text-xs">●</span> {suggestion}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Missing Keywords */}
            <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
                <h4 className="flex items-center gap-2 text-purple-800 font-bold mb-4 text-lg">
                    <TrendingUp className="w-5 h-5" /> Missing Industry Keywords
                </h4>
                <div className="flex flex-wrap gap-2">
                    {result.missingKeywords.map((keyword, idx) => (
                        <span key={idx} className="px-3 py-1.5 bg-white border border-purple-200 text-purple-700 rounded-full text-sm font-medium shadow-sm">
                            + {keyword}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};
