import React, { useState } from 'react';
import { Search, Loader2, Sparkles, ArrowRight } from 'lucide-react';

interface InputSectionProps {
  onGenerate: (terms: string[], language: string, market: string) => void;
  isGenerating: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onGenerate, isGenerating }) => {
  const [inputText, setInputText] = useState('');
  const [language, setLanguage] = useState('Dutch');
  const [market, setMarket] = useState('Netherlands');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const terms = inputText.split('\n').map(t => t.trim()).filter(t => t.length > 0);
    if (terms.length === 0) return;
    onGenerate(terms, language, market);
  };

  return (
    <div className="w-full bg-white rounded-3xl shadow-2xl shadow-[#1D2D47]/10 p-8 md:p-12 border border-slate-100">
      
      <div className="flex flex-col md:flex-row md:items-start gap-8 mb-10">
        <div className="flex-shrink-0">
            <div className="w-16 h-16 bg-[#1D2D47] rounded-2xl flex items-center justify-center shadow-lg shadow-[#1D2D47]/20">
                <Search className="w-8 h-8 text-[#E2F11D]" />
            </div>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-jakarta font-bold text-[#1D2D47]">Input Source Data</h2>
          <p className="text-slate-500 text-xl font-grotesque mt-2 leading-relaxed">
            Paste your top "Converting Search Terms" below. Our AI will analyze the intent and fan-out to find profitable gaps.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="relative group">
          <textarea
            className="w-full h-64 p-6 text-[#1D2D47] border border-slate-200 bg-slate-50 rounded-2xl focus:bg-white focus:border-[#1D2D47] focus:ring-1 focus:ring-[#1D2D47] transition-all resize-none font-grotesque text-xl leading-relaxed placeholder:text-slate-400 outline-none shadow-inner"
            placeholder={`nike air max 90\nrunning shoes women\nbest marathon sneakers`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isGenerating}
          />
          <div className="absolute bottom-5 right-5 text-sm font-bold font-jakarta text-[#1D2D47] bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm">
            {inputText.split('\n').filter(t => t.trim()).length} Terms
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
            <label className="block text-lg font-jakarta font-bold text-[#1D2D47] mb-3">Target Language</label>
            <div className="relative">
                <select 
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full p-4 bg-white border border-slate-200 text-[#1D2D47] font-jakarta font-semibold text-base focus:border-[#1D2D47] focus:ring-1 focus:ring-[#1D2D47] outline-none appearance-none rounded-xl cursor-pointer shadow-sm hover:border-slate-300 transition-colors"
                >
                    <option value="Dutch">Dutch (Nederlands)</option>
                    <option value="English">English</option>
                    <option value="German">German (Deutsch)</option>
                    <option value="French">French (Français)</option>
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-[#1D2D47]">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                </div>
            </div>
           </div>
           <div>
            <label className="block text-lg font-jakarta font-bold text-[#1D2D47] mb-3">Target Market</label>
            <div className="relative">
                <select 
                    value={market}
                    onChange={(e) => setMarket(e.target.value)}
                    className="w-full p-4 bg-white border border-slate-200 text-[#1D2D47] font-jakarta font-semibold text-base focus:border-[#1D2D47] focus:ring-1 focus:ring-[#1D2D47] outline-none appearance-none rounded-xl cursor-pointer shadow-sm hover:border-slate-300 transition-colors"
                >
                    <option value="Netherlands">Netherlands</option>
                    <option value="Belgium">Belgium</option>
                    <option value="Germany">Germany</option>
                    <option value="France">France</option>
                    <option value="United Kingdom">United Kingdom</option>
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-[#1D2D47]">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                </div>
            </div>
           </div>
        </div>

        <div className="pt-4">
            <button
            type="submit"
            disabled={isGenerating || !inputText.trim()}
            className="w-full py-5 px-6 bg-[#E2F11D] hover:bg-[#cddb10] disabled:bg-slate-100 disabled:text-slate-400 text-[#1D2D47] rounded-full font-jakarta font-bold text-xl shadow-xl shadow-[#E2F11D]/20 flex items-center justify-center gap-3 transition-all transform active:scale-[0.99]"
            >
            {isGenerating ? (
                <>
                <Loader2 className="w-6 h-6 animate-spin" />
                <span>Analyzing Market Gaps...</span>
                </>
            ) : (
                <>
                <Sparkles className="w-6 h-6" />
                <span>Fan-Out Strategy</span>
                <ArrowRight className="w-6 h-6 ml-1" />
                </>
            )}
            </button>
        </div>
      </form>
    </div>
  );
};

export default InputSection;