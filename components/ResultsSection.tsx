import React, { useState } from 'react';
import { FanOutResult, Reference } from '../types';
import KeywordGraph from './KeywordGraph';
import { Download, Copy, Check, Filter, Table as TableIcon, Network, ExternalLink } from 'lucide-react';

interface ResultsSectionProps {
  results: FanOutResult[];
  references: Reference[];
}

const ResultsSection: React.FC<ResultsSectionProps> = ({ results, references }) => {
  const [activeTab, setActiveTab] = useState<'table' | 'graph'>('table');
  const [filterIntent, setFilterIntent] = useState<string>('All');
  const [copied, setCopied] = useState(false);

  const allSuggestions = results.flatMap(r => 
    r.suggestions.map(s => ({ ...s, sourceTerm: r.originalTerm }))
  );

  const filteredSuggestions = filterIntent === 'All' 
    ? allSuggestions 
    : allSuggestions.filter(s => s.intent === filterIntent);

  const handleCopy = () => {
    const text = filteredSuggestions.map(s => s.keyword).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Keyword,Source Term,Intent,Category,Est. CPC\n"
      + filteredSuggestions.map(s => `"${s.keyword}","${s.sourceTerm}","${s.intent}","${s.category}","${s.estimatedCpc}"`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "ads_fanout_keywords.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getIntentBadgeStyle = (intent: string) => {
    switch (intent) {
      case 'Transactional': return 'bg-[#E2F11D] text-[#1D2D47] border-[#cddb10]';
      case 'Commercial': return 'bg-[#16B3E9] text-white border-[#129bc9]';
      case 'Informational': return 'bg-slate-100 text-slate-600 border-slate-200';
      case 'Navigational': return 'bg-[#1D2D47] text-white border-[#0f1929]';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-8">
      {references.length > 0 && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm animate-fade-in">
          <h4 className="text-[#1D2D47] font-jakarta font-bold text-lg mb-3 flex items-center gap-2">
            <ExternalLink className="w-5 h-5 text-[#16B3E9]" />
            Sources & Market Data
          </h4>
          <div className="flex flex-wrap gap-2">
            {references.map((ref, idx) => (
              <a 
                key={idx} 
                href={ref.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-4 py-2 bg-slate-50 text-slate-600 rounded-lg text-sm font-jakarta font-semibold hover:bg-[#FDFEEC] hover:text-[#1D2D47] hover:border-[#E2F11D] border border-transparent transition-all"
              >
                {ref.title}
                <ExternalLink className="w-3 h-3 ml-1 opacity-50" />
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Toggle Switch */}
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 w-fit">
          <button
            onClick={() => setActiveTab('table')}
            className={`px-6 py-2.5 text-base font-jakarta font-bold rounded-lg flex items-center gap-2 transition-all ${
              activeTab === 'table' ? 'bg-white text-[#1D2D47] shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-[#1D2D47]'
            }`}
          >
            <TableIcon className="w-4 h-4" />
            Data Table
          </button>
          <button
            onClick={() => setActiveTab('graph')}
            className={`px-6 py-2.5 text-base font-jakarta font-bold rounded-lg flex items-center gap-2 transition-all ${
              activeTab === 'graph' ? 'bg-white text-[#1D2D47] shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-[#1D2D47]'
            }`}
          >
            <Network className="w-4 h-4" />
            Visual Graph
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
            <div className="relative">
                <select 
                    value={filterIntent}
                    onChange={(e) => setFilterIntent(e.target.value)}
                    className="appearance-none pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-full text-base font-jakarta font-semibold text-[#1D2D47] focus:border-[#1D2D47] focus:ring-1 focus:ring-[#1D2D47] outline-none hover:border-slate-300 cursor-pointer shadow-sm transition-colors"
                >
                    <option value="All">All Intents</option>
                    <option value="Transactional">Transactional</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Informational">Informational</option>
                </select>
                <Filter className="w-4 h-4 text-[#1D2D47] absolute left-3 top-4 pointer-events-none" />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-[#1D2D47]">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                </div>
            </div>

            <button 
                onClick={handleCopy}
                className="flex items-center gap-2 px-5 py-3 bg-white text-[#1D2D47] hover:bg-slate-50 hover:border-[#1D2D47] font-jakarta font-bold text-base rounded-full border border-slate-200 shadow-sm transition-all"
            >
                {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                <span className="hidden sm:inline">Copy</span>
            </button>
            <button 
                onClick={handleExport}
                className="flex items-center gap-2 px-5 py-3 bg-white text-[#1D2D47] hover:bg-slate-50 hover:border-[#1D2D47] font-jakarta font-bold text-base rounded-full border border-slate-200 shadow-sm transition-all"
            >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">CSV</span>
            </button>
        </div>
      </div>

      {activeTab === 'graph' ? (
        <KeywordGraph data={results} />
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#1D2D47] text-white border-b border-[#1D2D47]">
                <tr>
                  <th className="px-8 py-5 font-jakarta font-bold text-sm uppercase tracking-wider">Suggested Keyword</th>
                  <th className="px-8 py-5 font-jakarta font-bold text-sm uppercase tracking-wider">Source Term</th>
                  <th className="px-8 py-5 font-jakarta font-bold text-sm uppercase tracking-wider">Intent</th>
                  <th className="px-8 py-5 font-jakarta font-bold text-sm uppercase tracking-wider">Category</th>
                  <th className="px-8 py-5 font-jakarta font-bold text-sm uppercase tracking-wider">Est. CPC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSuggestions.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-5 font-jakarta font-bold text-lg text-[#1D2D47]">{item.keyword}</td>
                    <td className="px-8 py-5 text-slate-500 font-grotesque font-medium text-lg">{item.sourceTerm}</td>
                    <td className="px-8 py-5">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-jakarta font-bold border ${getIntentBadgeStyle(item.intent)}`}>
                        {item.intent}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-[#1D2D47] font-grotesque text-lg">{item.category}</td>
                    <td className="px-8 py-5">
                        <div className="flex gap-1" title={item.estimatedCpc}>
                            {[...Array(3)].map((_, i) => (
                                <div 
                                    key={i} 
                                    className={`w-2.5 h-2.5 rounded-full ${
                                        (item.estimatedCpc === 'High' && i < 3) ||
                                        (item.estimatedCpc === 'Medium' && i < 2) ||
                                        (item.estimatedCpc === 'Low' && i < 1) 
                                        ? 'bg-[#1D2D47]' 
                                        : 'bg-slate-200'
                                    }`}
                                />
                            ))}
                        </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredSuggestions.length === 0 && (
            <div className="p-20 text-center text-slate-400">
              <p className="font-jakarta font-bold text-xl mb-2">No results match your filters.</p>
              <p className="font-grotesque text-lg">Try adjusting the intent selector above.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResultsSection;