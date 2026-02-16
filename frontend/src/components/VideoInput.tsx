'use client';

import { useState } from 'react';

interface VideoInputProps {
    onUrlChange: (url: string) => void;
    tier: 'free' | 'paid' | 'premium';
}

export default function VideoInput({ onUrlChange, tier }: VideoInputProps) {
    const [inputMode, setInputMode] = useState<'url' | 'file'>('url');
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex gap-4 border-b border-white/10 pb-2 mb-4">
                <button
                    onClick={() => setInputMode('url')}
                    className={`pb-2 text-sm font-medium transition-colors ${inputMode === 'url' ? 'text-purple-400 border-b-2 border-purple-400' : 'text-slate-400'
                        }`}
                >
                    YouTube URL
                </button>
                <button
                    onClick={() => setInputMode('file')}
                    className={`pb-2 text-sm font-medium transition-colors ${inputMode === 'file' ? 'text-purple-400 border-b-2 border-purple-400' : 'text-slate-400'
                        }`}
                >
                    Upload File
                </button>
            </div>

            {inputMode === 'url' ? (
                <div className="relative group">
                    <input
                        type="text"
                        placeholder="https://www.youtube.com/watch?v=..."
                        onChange={(e) => onUrlChange(e.target.value)}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all placeholder:text-slate-600"
                    />
                    <div className="absolute inset-0 rounded-xl ring-1 ring-white/10 pointer-events-none group-hover:ring-white/20 transition-all" />
                </div>
            ) : (
                <div
                    className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${dragActive ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 hover:border-white/20 bg-slate-900/50'
                        }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrag}
                >
                    <div className="space-y-2 pointer-events-none">
                        <p className="text-slate-300">Drag & drop video file here</p>
                        <p className="text-xs text-slate-500">or click to browse</p>
                    </div>
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="video/*" />
                </div>
            )}

            {inputMode === 'file' && (
                <div className="mt-4 p-4 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-200 text-sm">
                    Warning: For file uploads, you must also provide a subtitle file unless you have Premium (Whisper AI).
                    <div className="mt-2">
                        <button className="text-xs bg-orange-500/20 hover:bg-orange-500/30 px-3 py-1 rounded transition-colors">
                            Upload .SRT / .VTT
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
