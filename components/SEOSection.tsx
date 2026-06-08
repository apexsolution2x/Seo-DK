
import React from 'react';
import { CopyButton } from './CopyButton';

interface SEOSectionProps {
  title: string;
  content: string | string[];
  type: 'list' | 'text' | 'tags';
}

export const SEOSection: React.FC<SEOSectionProps> = ({ title, content, type }) => {
  const getDisplayContent = () => {
    if (type === 'list' && Array.isArray(content)) {
      return content.join('\n');
    }
    if (type === 'tags' && Array.isArray(content)) {
      return content.join(', ');
    }
    return content as string;
  };

  const copyText = getDisplayContent();

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden mb-8 shadow-2xl backdrop-blur-xl">
      <div className="px-8 py-5 border-b border-slate-800/50 flex justify-between items-center bg-slate-900/80">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-6 bg-red-600 rounded-full"></div>
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em]">{title}</h3>
        </div>
        <CopyButton text={copyText} />
      </div>
      <div className="p-8">
        {type === 'list' && Array.isArray(content) ? (
          <ul className="space-y-4">
            {content.map((item, i) => (
              <li key={i} className="flex items-start gap-5 text-slate-200 group">
                <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-slate-800 text-slate-400 flex items-center justify-center text-[10px] font-black border border-slate-700 group-hover:bg-red-600 group-hover:text-white group-hover:border-red-500 transition-all duration-300 shadow-lg">{i + 1}</span>
                <span className="leading-relaxed font-semibold text-[15px] pt-1.5">{item}</span>
              </li>
            ))}
          </ul>
        ) : type === 'tags' && Array.isArray(content) ? (
          <div className="flex flex-wrap gap-2.5">
            {content.map((tag, i) => (
              <span key={i} className="px-4 py-2 bg-slate-800/50 text-slate-300 rounded-xl text-[11px] font-bold border border-slate-700 hover:border-red-500/40 hover:bg-slate-800 transition-all cursor-pointer select-all">
                {tag}
              </span>
            ))}
          </div>
        ) : (
          <div className="relative group">
            <div className="text-slate-300 whitespace-pre-wrap font-mono text-[13px] leading-[1.8] max-h-[500px] overflow-y-auto pr-4 custom-scrollbar bg-slate-950/80 p-8 rounded-2xl border border-slate-800 shadow-inner">
              {content}
            </div>
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
               <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest bg-slate-900 px-2 py-1 rounded">Text Block</span>
            </div>
          </div>
        )}
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 10px;
          border: 1px solid #1e293b;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
      `}</style>
    </div>
  );
};
