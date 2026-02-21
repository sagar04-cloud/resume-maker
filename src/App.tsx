import React, { useState, useRef } from 'react';
import { initialResumeData } from './types/resume';
import type { ResumeData } from './types/resume';
import { ResumeEditor } from './components/ResumeEditor.tsx';
import { ResumePreview } from './components/ResumePreview.tsx';
import { ATSAnalysis } from './components/ATSAnalysis.tsx';
import { Download, Save, RefreshCw, Layers } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';

function App() {
  const [data, setData] = useState<ResumeData>(initialResumeData);
  const [template, setTemplate] = useState<string>('modern');
  const [showAts, setShowAts] = useState<boolean>(false);

  const componentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: `${data.personalInfo.firstName}_${data.personalInfo.lastName}_Resume`,
  });

  const handleUpdate = (newData: ResumeData) => {
    setData(newData);
  };

  const handleSaveJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "resume_data.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleLoadJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = e => {
        try {
          const parsed = JSON.parse(e.target?.result as string);
          setData(parsed);
        } catch (error) {
          alert("Invalid JSON file");
        }
      };
    }
  };

  const templates = [
    { id: 'classic', name: 'Classic' },
    { id: 'modern', name: 'Modern' },
    { id: 'onyx', name: 'Onyx' },
    { id: 'technical', name: 'Technical' },
    { id: 'executive', name: 'Executive' },
    { id: 'coral', name: 'Coral' },
    { id: 'chronological', name: 'Chronological' },
    { id: 'compact', name: 'Compact' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900 selection:bg-blue-500 selection:text-white relative">
      {/* Background Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/50 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-100/50 blur-[100px]" />
      </div>

      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200/80 z-10 px-4 py-3 shrink-0 relative transition-all duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-xl shadow-md shadow-blue-500/20">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-black font-display tracking-tight text-gray-900 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">AI Resume Architect</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative group">
              <select
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
                className="appearance-none pl-4 pr-10 py-2 font-medium text-sm text-gray-700 bg-gray-50/80 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm hover:bg-gray-100 cursor-pointer outline-none transition-all"
              >
                {templates.map(t => (
                  <option key={t.id} value={t.id}>{t.name} Template</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500 group-hover:text-blue-600 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>

            <button
              onClick={() => setShowAts(!showAts)}
              className="px-4 py-2 flex items-center gap-2 text-sm font-semibold bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg hover:from-violet-700 hover:to-purple-700 shadow-md shadow-violet-500/20 transition-all transform hover:-translate-y-0.5"
            >
              <RefreshCw className="w-4 h-4" />
              ATS Scan
            </button>

            <div className="w-px h-6 bg-gray-200 mx-1"></div>

            <button
              onClick={handleSaveJson}
              className="px-4 py-2 flex items-center gap-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-gray-900 shadow-sm transition-all"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
            <div className="relative">
              <input
                type="file"
                accept=".json"
                onChange={handleLoadJson}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                title="Load JSON"
              />
              <button
                className="px-4 py-2 flex items-center gap-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-gray-900 shadow-sm transition-all"
              >
                Load
              </button>
            </div>
            <button
              onClick={() => handlePrint()}
              className="px-5 py-2 flex items-center gap-2 text-sm font-bold bg-gray-900 text-white rounded-lg hover:bg-gray-800 shadow-md shadow-gray-900/20 transition-all transform hover:-translate-y-0.5 ml-2"
            >
              <Download className="w-4 h-4" />
              Export PDF
            </button>
          </div>
        </div>
      </header>

      {showAts && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col animate-slide-up border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="bg-violet-100 p-2 rounded-lg">
                  <RefreshCw className="w-5 h-5 text-violet-600" />
                </div>
                <h2 className="text-xl font-bold font-display text-gray-900">AI-Powered ATS Analysis</h2>
              </div>
              <button onClick={() => setShowAts(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-200 p-1.5 rounded-lg transition-colors">&times;</button>
            </div>
            <div className="p-8 overflow-y-auto flex-1 custom-scrollbar">
              <ATSAnalysis data={data} />
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 flex overflow-hidden relative z-10 w-full max-w-[1600px] mx-auto">
        <div className="w-[45%] bg-white/60 backdrop-blur-xl border-r border-gray-200/60 overflow-y-auto h-[calc(100vh-76px)] custom-scrollbar shadow-[4px_0_24px_-12px_rgba(0,0,0,0.05)] z-20">
          <ResumeEditor data={data} onChange={handleUpdate} />
        </div>
        <div className="w-[55%] bg-transparent p-10 overflow-y-auto h-[calc(100vh-76px)] custom-scrollbar flex justify-center items-start">
          <div className="transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 ring-1 ring-gray-900/5 shadow-xl bg-white mb-20 origin-top transform scale-[0.95]">
            <ResumePreview data={data} template={template} componentRef={componentRef} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
