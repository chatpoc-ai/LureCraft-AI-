import React, { useState } from 'react';
import { suggestColors } from '../services/geminiService';
import { ColorPalette } from '../types';

interface GeminiConsultantProps {
  onApplyPalette: (colors: string[]) => void;
}

const GeminiConsultant: React.FC<GeminiConsultantProps> = ({ onApplyPalette }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<ColorPalette | null>(null);

  const handleConsult = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    const result = await suggestColors(prompt);
    setSuggestion(result);
    setLoading(false);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-ocean-700">
        <i className="fas fa-sparkles text-yellow-500"></i>
        <h3 className="font-bold text-sm uppercase tracking-wide">AI Bait Consultant</h3>
      </div>
      
      <p className="text-xs text-slate-500">
        Describe the fishing conditions (e.g., "Muddy river for Bass", "Clear lake sunny day").
      </p>

      <div className="flex gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter conditions..."
          style={{ backgroundColor: '#ffffff', color: '#1f2937' }}
          className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-ocean-400 bg-white text-slate-900 placeholder-slate-400"
          onKeyDown={(e) => e.key === 'Enter' && handleConsult()}
        />
        <button
          onClick={handleConsult}
          disabled={loading}
          className="bg-ocean-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-ocean-700 disabled:opacity-50 transition-colors"
        >
          {loading ? <i className="fas fa-spinner fa-spin"></i> : 'Ask'}
        </button>
      </div>

      {suggestion && (
        <div className="mt-2 bg-slate-50 p-3 rounded-lg border border-slate-100 animate-fade-in">
          <div className="flex justify-between items-start mb-2">
            <span className="font-semibold text-sm text-slate-800">{suggestion.name}</span>
            <button 
              onClick={() => onApplyPalette(suggestion.colors)}
              className="text-xs text-ocean-600 hover:text-ocean-800 font-medium underline"
            >
              Use Colors
            </button>
          </div>
          <p className="text-xs text-slate-600 mb-3 italic">"{suggestion.description}"</p>
          <div className="flex gap-1">
            {suggestion.colors.map((c, i) => (
              <div 
                key={i} 
                className="w-8 h-8 rounded-full shadow-sm border border-white ring-1 ring-slate-200"
                style={{ backgroundColor: c }}
                title={c}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GeminiConsultant;