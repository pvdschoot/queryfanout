import React, { useState } from 'react';
import InputSection from './components/InputSection';
import ResultsSection from './components/ResultsSection';
import { generateFanOutKeywords } from './services/gemini';
import { FanOutResult, Reference } from './types';
import { Layers } from 'lucide-react';

const App: React.FC = () => {
  const [results, setResults] = useState<FanOutResult[]>([]);
  const [references, setReferences] = useState<Reference[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (terms: string[], language: string, market: string) => {
    setIsGenerating(true);
    setError(null);
    setResults([]);
    setReferences([]);
    
    try {
      const { data, references: refs } = await generateFanOutKeywords(terms, language, market);
      setResults(data);
      setReferences(refs);
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col">
      {/* Header - Transparent on Dark */}
      <div className="bg-[#1D2D47]">
        <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-jakarta font-bold text-white tracking-tight">YONEGO<span className="text-[#E2F11D]">.</span></span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Agency Tools</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
             {/* Navigation removed as requested */}
          </div>
        </header>

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-32 md:pt-20 md:pb-48 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] border border-white/5 rounded-full translate-x-1/2 -translate-y-1/4 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-[400px] h-[400px] border border-white/5 rounded-full translate-x-1/2 -translate-y-1/4 pointer-events-none"></div>

            <div className="max-w-3xl relative z-10">
                <div className="text-[#E2F11D] font-jakarta font-bold text-sm tracking-wider uppercase mb-4">
                    #1 Google Ads Expansion Tool
                </div>
                <h1 className="text-4xl md:text-6xl font-jakarta font-bold text-white mb-6 leading-[1.1]">
                    See how we prepare for the <span className="text-[#E2F11D]">future of AI searches</span>.
                </h1>
                <p className="text-slate-300 text-xl md:text-2xl font-grotesque font-normal leading-relaxed max-w-2xl">
                    We are not a standard agency tool. We act as your commercial co-pilot using AI to fan-out converting terms into high-value opportunities.
                </p>
            </div>
        </div>
      </div>

      {/* Main Content - Floating Card overlap */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 md:-mt-32 relative z-20 pb-20 w-full space-y-16">
        
        <InputSection onGenerate={handleGenerate} isGenerating={isGenerating} />

        {error && (
            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-6 py-5 rounded-r shadow-sm flex items-center gap-4 animate-fade-in">
                <span className="font-bold text-lg font-jakarta">Error:</span> 
                <span className="text-lg font-grotesque">{error}</span>
            </div>
        )}

        {results.length > 0 && (
            <div className="animate-fade-in space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-6 gap-4">
                    <div>
                        <h3 className="text-3xl font-jakarta font-bold text-[#1D2D47]">Strategy Results</h3>
                        <p className="text-slate-500 mt-2 font-grotesque text-xl">High-intent variations generated from your winners.</p>
                    </div>
                    <div className="bg-[#1D2D47] text-[#E2F11D] text-lg font-jakarta font-bold px-6 py-3 rounded-full shadow-lg shadow-[#1D2D47]/20">
                        {results.reduce((acc, curr) => acc + curr.suggestions.length, 0)} New Keywords
                    </div>
                </div>
                <ResultsSection results={results} references={references} />
            </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 font-jakarta text-sm">
            &copy; {new Date().getFullYear()} AdsPulse Fan-Out. ROI Driven Marketing.
        </div>
      </footer>
    </div>
  );
};

export default App;