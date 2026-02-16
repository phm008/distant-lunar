'use client';

import { motion } from 'framer-motion';

type Tier = 'free' | 'paid' | 'premium';

interface TierToggleProps {
    currentTier: Tier;
    onChange: (tier: Tier) => void;
}

export default function TierToggle({ currentTier, onChange }: TierToggleProps) {
    const tiers: Tier[] = ['free', 'paid', 'premium'];

    return (
        <div className="flex bg-slate-900/50 p-1 rounded-full border border-white/10 backdrop-blur-md">
            {tiers.map((tier) => (
                <button
                    key={tier}
                    onClick={() => onChange(tier)}
                    className={`relative px-6 py-2 rounded-full text-sm font-medium transition-colors duration-200 capitalize ${currentTier === tier ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                        }`}
                >
                    {currentTier === tier && (
                        <motion.div
                            layoutId="activeTier"
                            className="absolute inset-0 bg-white/10 rounded-full border border-white/20"
                            initial={false}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                    )}
                    {tier}
                </button>
            ))}
        </div>
    );
}
