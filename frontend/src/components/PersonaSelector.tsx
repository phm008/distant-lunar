'use client';

import { useState } from 'react';
import { PERSONAS, Persona } from '@/data/personas';
import { motion } from 'framer-motion';

interface PersonaSelectorProps {
    tier: 'free' | 'paid' | 'premium';
    selected: string[];
    onToggle: (id: string[]) => void;
}

export default function PersonaSelector({ tier, selected, onToggle }: PersonaSelectorProps) {
    const maxSelection = tier === 'free' ? 2 : 10;

    const togglePersona = (id: string) => {
        if (selected.includes(id)) {
            onToggle(selected.filter((p) => p !== id));
        } else {
            if (selected.length < maxSelection) {
                onToggle([...selected, id]);
            } else {
                alert(`Free tier is limited to ${maxSelection} personas. Upgrade to unlock more!`);
            }
        }
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {PERSONAS.map((persona) => {
                const isSelected = selected.includes(persona.id);
                return (
                    <motion.button
                        key={persona.id}
                        onClick={() => togglePersona(persona.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`relative p-4 rounded-xl border text-left transition-all duration-200 ${isSelected
                            ? 'bg-purple-500/20 border-purple-500 ring-1 ring-purple-500'
                            : 'bg-slate-900/50 border-white/10 hover:border-white/20 hover:bg-slate-800/50'
                            }`}
                    >
                        <div className="flex items-start gap-4">
                            <div className="text-4xl">{persona.avatar}</div>
                            <div>
                                <h3 className={`font-semibold ${isSelected ? 'text-purple-300' : 'text-slate-200'}`}>
                                    {persona.name}
                                </h3>
                                <p className="text-xs text-slate-500 font-mono mb-1">{persona.role}</p>
                                <p className="text-xs text-slate-400 line-clamp-2">{persona.description}</p>
                            </div>
                        </div>

                        {isSelected && (
                            <div className="absolute top-2 right-2 w-3 h-3 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
                        )}
                    </motion.button>
                );
            })}
        </div>
    );
}
