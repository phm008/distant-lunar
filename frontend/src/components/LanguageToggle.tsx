'use client';

import { motion } from 'framer-motion';

interface LanguageToggleProps {
    lang: 'ko' | 'en';
    onChange: (lang: 'ko' | 'en') => void;
}

export default function LanguageToggle({ lang, onChange }: LanguageToggleProps) {
    return (
        <div className="flex bg-slate-900/50 p-1 rounded-full border border-white/10 backdrop-blur-md">
            {(['ko', 'en'] as const).map((l) => (
                <button
                    key={l}
                    onClick={() => onChange(l)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 uppercase ${lang === l ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                        }`}
                >
                    {lang === l && (
                        <motion.div
                            layoutId="activeLang"
                            className="absolute inset-0 bg-blue-500/20 rounded-full border border-blue-500/30"
                            initial={false}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                    )}
                    {l === 'ko' ? 'KR' : 'EN'}
                </button>
            ))}
        </div>
    );
}
