
import React, { useState, useMemo, useEffect } from 'react';
import { generateYouTubeSEO } from './services/geminiService';
import { SEOResult, LoadingStatus, SEOLimits } from './types';
import { SEOSection } from './components/SEOSection';

const App: React.FC = () => {
  const [titleInput, setTitleInput] = useState('');
  const [status, setStatus] = useState<LoadingStatus>(LoadingStatus.IDLE);
  const [result, setResult] = useState<SEOResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const [limits, setLimits] = useState<SEOLimits>({
    titleCount: 5,
    keywordCount: 1000,
    tagCount: 50,
    hashtagCount: 30
  });

  useEffect(() => {
    let interval: number;
    if (status === LoadingStatus.GENERATING) {
      setProgress(0);
      interval = window.setInterval(() => {
        setProgress(prev => {
          if (prev >= 98) return prev;
          return prev + (prev < 60 ? 12 : 1);
        });
      }, 100);
    } else if (status === LoadingStatus.SUCCESS) {
      setProgress(100);
    }
    return () => clearInterval(interval);
  }, [status]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim()) return;

    setStatus(LoadingStatus.GENERATING);
    setErrorMessage('');
    setResult(null);
    
    try {
      const data = await generateYouTubeSEO(titleInput, limits);
      setResult(data);
      setStatus(LoadingStatus.SUCCESS);
    } catch (error) {
      console.error(error);
      setErrorMessage('Engine Encountered an Issue. Please re-optimize.');
      setStatus(LoadingStatus.ERROR);
    }
  };

  const updateLimit = (key: keyof SEOLimits, value: number) => {
    setLimits(prev => ({ ...prev, [key]: value }));
  };

  const renderedResults = useMemo(() => {
    if (!result) return null;
    return (
      <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-12">
        <SEOSection title="Viral Optimized Titles" content={result.optimizedTitles} type="list" />
        
        <div className="bg-gradient-to-r from-red-600/20 to-transparent border-l-4 border-red-600 p-8 rounded-r-3xl shadow-xl">
          <h3 className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 flex items-center gap-3">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-ping"></span>
            Pro Strategist Note
          </h3>
          <p className="text-white text-lg font-medium italic leading-relaxed">"{result.seoStrategy}"</p>
        </div>

        <SEOSection title="Structured Creator Description" content={result.description} type="text" />
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <SEOSection title="Algorithmic Tags" content={result.tags} type="tags" />
          <SEOSection title="Trending Hashtags" content={result.hashtags} type="tags" />
        </div>

        {result.keywords && result.keywords.length > 0 && (
          <SEOSection title="Deep Context Keywords" content={result.keywords} type="tags" />
        )}
      </div>
    );
  }, [result]);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 pb-32">
      <header className="sticky top-0 z-50 bg-[#020617]/80 backdrop-blur-2xl border-b border-slate-800/50 px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-default">
            <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-red-600/30 group-hover:rotate-6 transition-transform">
              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter text-white uppercase leading-none">YT TITAN</h1>
              <span className="text-[9px] text-red-500 font-bold tracking-[0.3em] uppercase opacity-80">Next-Gen SEO</span>
            </div>
          </div>
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300 font-bold text-xs uppercase tracking-widest ${showSettings ? 'bg-red-600 border-red-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            Settings
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-8 pt-20">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight">Elite SEO Optimization.</h2>
          <p className="text-slate-500 text-lg font-medium max-w-2xl mx-auto">Generate high-converting titles, tags, and structured Hinglish descriptions designed for the 2025 YouTube Algorithm.</p>
        </div>

        {showSettings && (
          <div className="mb-12 bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] animate-in fade-in slide-in-from-top-4 duration-300">
            <h3 className="text-white font-bold mb-8 text-[10px] uppercase tracking-[0.3em] text-center opacity-40">SEO Control Panel</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
              {[
                { label: 'Titles', key: 'titleCount', min: 1, max: 10 },
                { label: 'Keyword Density', key: 'keywordCount', min: 100, max: 2000, step: 100 },
                { label: 'Tag Volume', key: 'tagCount', min: 10, max: 100 },
                { label: 'Hashtag Pool', key: 'hashtagCount', min: 5, max: 60 }
              ].map((s) => (
                <div key={s.key} className="space-y-4">
                  <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    <span>{s.label}</span>
                    <span className="text-red-500">{(limits as any)[s.key]}</span>
                  </div>
                  <input 
                    type="range" min={s.min} max={s.max} step={(s as any).step || 1}
                    value={(limits as any)[s.key]} 
                    onChange={(e) => updateLimit(s.key as keyof SEOLimits, parseInt(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-600 transition-all hover:accent-red-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-3 mb-16 shadow-[0_0_50px_-12px_rgba(220,38,38,0.2)] focus-within:border-red-600/50 transition-colors">
          <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-3">
            <div className="flex-grow relative">
              <input
                type="text"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder="Enter Video Topic (e.g. IAS Preparation Tips)..."
                className="w-full bg-transparent text-white px-8 py-6 rounded-2xl focus:outline-none text-xl font-semibold placeholder:text-slate-600"
                disabled={status === LoadingStatus.GENERATING}
              />
            </div>
            <button
              type="submit"
              disabled={status === LoadingStatus.GENERATING || !titleInput.trim()}
              className="bg-red-600 hover:bg-red-500 disabled:bg-slate-800 text-white font-black py-6 px-12 rounded-2xl transition-all shadow-xl shadow-red-600/20 uppercase tracking-widest text-xs min-w-[200px]"
            >
              {status === LoadingStatus.GENERATING ? "Optimizing..." : "Analyze & Build"}
            </button>
          </form>
          {status === LoadingStatus.GENERATING && (
            <div className="mt-4 px-5 pb-2">
              <div className="h-1.5 bg-slate-800 w-full rounded-full overflow-hidden">
                <div 
                  className="h-full bg-red-600 transition-all duration-300 relative shadow-[0_0_15px_rgba(220,38,38,1)]"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute top-0 right-0 w-8 h-full bg-white/20 blur-sm"></div>
                </div>
              </div>
              <div className="flex justify-between items-center mt-3">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Engine Processing</span>
                <span className="text-[11px] font-black text-red-500 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20 animate-pulse">
                  {progress}% COMPLETE
                </span>
              </div>
            </div>
          )}
        </div>

        {status === LoadingStatus.ERROR && (
          <div className="bg-red-600/10 border border-red-600/30 text-red-500 p-6 rounded-2xl mb-12 text-center font-bold text-sm tracking-wide">
            {errorMessage}
          </div>
        )}

        {status === LoadingStatus.SUCCESS ? renderedResults : (
          status === LoadingStatus.IDLE && (
            <div className="text-center py-32 bg-slate-900/20 border-2 border-dashed border-slate-800/50 rounded-[3rem] group">
               <div className="mb-6 flex justify-center opacity-20 group-hover:opacity-40 transition-opacity">
                 <svg className="w-16 h-16 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
               </div>
               <p className="text-slate-600 font-black uppercase tracking-[0.5em] text-[10px]">Awaiting Core Input Topic</p>
            </div>
          )
        )}
      </main>
    </div>
  );
};

export default App;
