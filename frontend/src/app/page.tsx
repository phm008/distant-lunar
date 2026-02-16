'use client';

import { useState } from 'react';
import VideoInput from '@/components/VideoInput';
import PersonaSelector from '@/components/PersonaSelector';
import TierToggle from '@/components/TierToggle';
import SimulationView from '@/components/SimulationView';
import LanguageToggle from '@/components/LanguageToggle';
import { PERSONAS } from '@/data/personas';

export default function Home() {
  const [tier, setTier] = useState<'free' | 'paid' | 'premium'>('free');
  const [lang, setLang] = useState<'ko' | 'en'>('ko');
  const [videoUrl, setVideoUrl] = useState('');

  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedPersonaIds, setSelectedPersonaIds] = useState<string[]>([]);

  // Helper to get full persona objects
  const selectedPersonas = PERSONAS.filter(p => selectedPersonaIds.includes(p.id));

  if (isSimulating) {
    return (
      <SimulationView
        videoUrl={videoUrl}
        selectedPersonas={selectedPersonas}
        tier={tier}
        onBack={() => setIsSimulating(false)}
      />
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-purple-500 selection:text-white overflow-x-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-1/2 h-1/2 bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-1/2 h-1/2 bg-blue-900/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-5xl">
        {/* Top Bar */}
        <div className="absolute top-6 right-6">
          <LanguageToggle lang={lang} onChange={setLang} />
        </div>

        {/* Header */}
        <header className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4 animate-fade-in-up">
            <span className="text-sm font-medium text-purple-300">
              {lang === 'ko' ? 'AI 기반 댓글 시뮬레이션' : 'AI-Powered Comment Simulation'}
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-blue-200 animate-fade-in">
            {lang === 'ko' ? '영상 리뷰 생성기' : 'Video Review Generator'}
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed animate-fade-in-delayed">
            {lang === 'ko'
              ? '다양한 페르소나가 내 영상에 어떻게 반응할지 확인해보세요. 논리적인 비평가부터 밈 중독자까지!'
              : 'Experience how different personas react to your content. From logical critics to meme lords, see the chaos unfold in real-time.'}
          </p>
        </header>

        {/* Demo Controls */}
        <div className="flex justify-center mb-12 animate-fade-in-delayed-2 gap-4 flex-col items-center">
          <TierToggle currentTier={tier} onChange={setTier} />
        </div>

        {/* Main Interface */}
        <div className="grid gap-8 animate-fade-in-delayed-3">
          {/* Video Input Section */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/50 transition-colors duration-300">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-purple-400">1.</span> Input Video
            </h2>
            <VideoInput onUrlChange={setVideoUrl} tier={tier} />
          </section>

          {/* Persona Selection */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-blue-500/50 transition-colors duration-300">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-blue-400">2.</span> Select Personas
            </h2>
            <PersonaSelector tier={tier} selected={selectedPersonaIds} onToggle={setSelectedPersonaIds} />
          </section>

          {/* Generate Action */}
          <div className="flex justify-center mt-8">
            <button
              onClick={() => {
                if (!videoUrl) return alert("Please enter a YouTube URL");
                if (selectedPersonaIds.length === 0) return alert("Select at least one persona");
                setIsSimulating(true);
              }}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full hover:from-purple-500 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 ring-offset-slate-900 shadow-lg shadow-purple-900/30 hover:shadow-purple-900/50 hover:scale-105 active:scale-95"
            >
              <span>Generate Comments</span>
              <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
