'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import VideoInput from '@/components/VideoInput';
import PersonaSelector from '@/components/PersonaSelector';
import TierToggle from '@/components/TierToggle';
import SimulationView from '@/components/SimulationView';
import LanguageToggle from '@/components/LanguageToggle';
import { PERSONAS } from '@/data/personas';

const FEATURE_SLIDES = [
  {
    id: 'persona-spectrum',
    eyebrow: 'Persona Matrix',
    title: 'One Video, Many Lenses',
    description:
      'Critic, fan, strategist, meme-lover. CommentLab simulates conflicting audience voices before you publish.',
    points: ['Tone risk check', 'Polarized feedback map', 'Audience segment realism'],
    visualClass: 'from-[#0f766e] via-[#155e75] to-[#172554]',
  },
  {
    id: 'conversation-depth',
    eyebrow: 'Thread Dynamics',
    title: 'Simulated Comment Threads',
    description:
      'See how replies evolve when personas interact with each other, not just with your original video.',
    points: ['Branching reply flow', 'Escalation spotting', 'Engagement pressure test'],
    visualClass: 'from-[#9a3412] via-[#7c2d12] to-[#292524]',
  },
  {
    id: 'reporting',
    eyebrow: 'Actionable Report',
    title: 'Find Fixes Before Upload',
    description:
      'Extract weak moments, pacing complaints, and hook opportunities from synthetic feedback in one report.',
    points: ['Issue heatmap', 'Hook rewrite hints', 'Persona-based recommendations'],
    visualClass: 'from-[#1d4ed8] via-[#312e81] to-[#4c1d95]',
  },
] as const;

export default function Home() {
  const [tier, setTier] = useState<'free' | 'paid' | 'premium'>('free');
  const [lang, setLang] = useState<'ko' | 'en'>('ko');
  const [videoUrl, setVideoUrl] = useState('');

  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedPersonaIds, setSelectedPersonaIds] = useState<string[]>([]);

  const selectedPersonas = PERSONAS.filter((p) => selectedPersonaIds.includes(p.id));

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

  const heroCopy =
    lang === 'ko'
      ? '내 영상에 대해 평가하는 다양한 페르소나의 댓글들을 시뮬레이션하세요.'
      : 'Simulate how diverse personas evaluate your video before it goes live.';

  const carouselHint = lang === 'ko' ? '좌우로 넘겨 기능을 확인하세요' : 'Swipe sideways to explore features';
  const previewLabel = lang === 'ko' ? '서비스 기능 프리뷰' : 'Service Feature Preview';
  const runLabel = lang === 'ko' ? '시뮬레이션 실행' : 'Run Your Simulation';
  const generateLabel = lang === 'ko' ? '댓글 시뮬레이션 시작' : 'Run Comment Simulation';

  return (
    <main className="min-h-screen overflow-x-hidden text-[#f8f5ef] selection:bg-[#e8ff54] selection:text-[#171717]">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(232,255,84,0.12),transparent_38%),radial-gradient(circle_at_85%_18%,rgba(45,212,191,0.2),transparent_42%),radial-gradient(circle_at_50%_100%,rgba(251,146,60,0.16),transparent_45%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
        <div className="mb-6 flex justify-end md:mb-10">
          <LanguageToggle lang={lang} onChange={setLang} />
        </div>

        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 md:mb-14"
        >
          <p className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[#e8ff54] md:text-sm">
            AI Comment Simulator
          </p>
          <h1 className="mt-4 text-5xl font-black tracking-tight text-[#f6f4ef] md:text-7xl lg:text-8xl">CommentLab</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#d8d4ca] md:text-2xl">{heroCopy}</p>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 md:mb-16"
        >
          <div className="mb-4 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-[#f4f1e6] md:text-3xl">{previewLabel}</h2>
            <p className="text-xs text-[#b9b4a8] md:text-sm">{carouselHint}</p>
          </div>

          <div className="hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3">
            {FEATURE_SLIDES.map((slide, index) => (
              <article
                key={slide.id}
                className="w-[88vw] shrink-0 snap-start rounded-[28px] border border-white/15 bg-[#111827]/70 p-4 backdrop-blur-sm md:w-[72vw] md:p-6 lg:w-[56rem]"
              >
                <div className={`relative h-64 overflow-hidden rounded-2xl bg-gradient-to-br md:h-80 ${slide.visualClass}`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.35),transparent_40%),radial-gradient(circle_at_82%_15%,rgba(255,255,255,0.2),transparent_44%),linear-gradient(to_bottom,rgba(0,0,0,0.12),rgba(0,0,0,0.58))]" />
                  <div className="absolute -left-10 top-8 h-36 w-36 rounded-full border border-white/30 bg-white/10 backdrop-blur-md" />
                  <div className="absolute right-6 top-6 rounded-full border border-white/30 bg-black/25 px-3 py-1 text-xs uppercase tracking-wider">
                    {slide.eyebrow}
                  </div>
                  <p className="absolute bottom-16 left-6 text-7xl font-black text-white/20">0{index + 1}</p>
                  <p className="absolute bottom-6 left-6 text-xl font-semibold text-white md:text-2xl">{slide.title}</p>
                </div>

                <div className="mt-4 md:mt-5">
                  <p className="text-sm leading-relaxed text-[#dfdbcf] md:text-base">{slide.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {slide.points.map((point) => (
                      <span
                        key={point}
                        className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-[#f4f1e6] md:text-sm"
                      >
                        {point}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        <section className="grid gap-6 rounded-[28px] border border-white/15 bg-[#0f172a]/70 p-5 backdrop-blur-md md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h3 className="text-2xl font-semibold tracking-tight text-[#f4f1e6] md:text-3xl">{runLabel}</h3>
            <TierToggle currentTier={tier} onChange={setTier} />
          </div>

          <div className="grid gap-6">
            <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h4 className="mb-4 text-xl font-semibold text-[#dff4ea]">1. Input Video</h4>
              <VideoInput onUrlChange={setVideoUrl} tier={tier} />
            </section>

            <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h4 className="mb-4 text-xl font-semibold text-[#ffe8bf]">2. Select Personas</h4>
              <PersonaSelector tier={tier} selected={selectedPersonaIds} onToggle={setSelectedPersonaIds} />
            </section>

            <div className="flex justify-center pt-2">
              <button
                onClick={() => {
                  if (!videoUrl) return alert('Please enter a YouTube URL');
                  if (selectedPersonaIds.length === 0) return alert('Select at least one persona');
                  setIsSimulating(true);
                }}
                className="group relative inline-flex items-center justify-center rounded-full bg-[#e8ff54] px-8 py-3 text-base font-bold text-[#111827] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] md:text-lg"
              >
                <span>{generateLabel}</span>
                <span className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#fdfce8]/30 transition-all group-hover:ring-[#fdfce8]/60" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

