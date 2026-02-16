'use client';

import { motion } from 'framer-motion';

interface ReportViewProps {
    data: {
        sentiment: string;
        key_themes: string[];
        recommendations: string[];
        comparison?: {
            base_score: number;
            competitor_scores: number[];
        }
    };
    onClose: () => void;
}

export default function ReportView({ data, onClose }: ReportViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
        >
            <div className="bg-[#1a1a1a] border border-white/10 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar p-8 relative">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-slate-400 hover:text-white text-2xl"
                >
                    ✕
                </button>

                <header className="mb-8 border-b border-white/5 pb-6">
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
                        AI Video Analysis Report
                    </h2>
                    <p className="text-slate-400 mt-2">Detailed sentiment analysis and improvement suggestions.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Sentiment Section */}
                    <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                        <h3 className="text-xl font-semibold mb-4 text-purple-300">Overall Sentiment</h3>
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center text-3xl">
                                📊
                            </div>
                            <p className="text-lg text-slate-200 italic">"{data.sentiment}"</p>
                        </div>
                    </div>

                    {/* Key Themes */}
                    <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                        <h3 className="text-xl font-semibold mb-4 text-blue-300">Key Themes</h3>
                        <div className="flex flex-wrap gap-2">
                            {data.key_themes.map((theme, i) => (
                                <span key={i} className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs text-blue-300">
                                    #{theme}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Recommendations */}
                    <div className="md:col-span-2 bg-white/5 rounded-2xl p-6 border border-white/5">
                        <h3 className="text-xl font-semibold mb-6 text-green-300">Actionable Recommendations</h3>
                        <ul className="space-y-4">
                            {data.recommendations.map((rec, i) => (
                                <li key={i} className="flex gap-4 items-start">
                                    <span className="w-6 h-6 rounded-full bg-green-500/10 text-green-500 flex-shrink-0 flex items-center justify-center text-xs">
                                        {i + 1}
                                    </span>
                                    <p className="text-slate-300 leading-relaxed">{rec}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-8 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-semibold transition-all"
                    >
                        Close Report
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
