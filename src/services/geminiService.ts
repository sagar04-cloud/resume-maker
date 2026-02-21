import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

// The fallback models logic required
const MODELS = ["gemini-1.5-pro", "gemini-1.5-flash", "gemini-2.0-flash"];

export interface ATSResult {
    score: number;
    criticalIssues: string[];
    smartSuggestions: string[];
    missingKeywords: string[];
}

export const analyzeResume = async (resumeText: string, jobDescription?: string): Promise<ATSResult> => {
    if (!genAI) {
        throw new Error("Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your .env file.");
    }

    const prompt = `
  You are an expert ATS (Applicant Tracking System) and professional recruiter.
  Analyze the following resume details and provide an ATS compatibility score, critical issues, smart suggestions, and missing keywords.
  ${jobDescription ? `Compare it against this job description: ${jobDescription}` : 'Analyze it based on general industry best practices.'}
  
  Resume:
  ${resumeText}

  Respond strictly in valid JSON format matching this structure:
  {
    "score": 85,
    "criticalIssues": ["issue 1", "issue 2"],
    "smartSuggestions": ["suggestion 1", "suggestion 2"],
    "missingKeywords": ["keyword 1", "keyword 2"]
  }
  `;

    let lastError = null;

    for (const modelName of MODELS) {
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent(prompt);
            const output = result.response.text();

            // Clean the response text to extract only the JSON object
            const jsonStr = output.replace(/```json/g, '').replace(/```/g, '').trim();

            const parsed = JSON.parse(jsonStr);
            if (parsed && typeof parsed.score === 'number') {
                return parsed as ATSResult;
            }
        } catch (err) {
            console.warn(`Model ${modelName} failed:`, err);
            lastError = err;
        }
    }

    throw new Error(`Failed to analyze resume with all models. Last error: ${lastError}`);
};
