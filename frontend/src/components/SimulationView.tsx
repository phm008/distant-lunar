import { useState, useEffect } from 'react';
import { Persona } from '@/data/personas';
import { motion, AnimatePresence } from 'framer-motion';
import ReportView from './ReportView';

interface SimulationViewProps {
    videoUrl: string;
    selectedPersonas: Persona[];
    tier: 'free' | 'paid' | 'premium';
    onBack: () => void;
}

interface Comment {
    id: string;
    persona: Persona;
    text: string;
    timestamp: string;
    likes: number;
}

export default function SimulationView({ videoUrl, selectedPersonas, tier, onBack }: SimulationViewProps) {
    const [comments, setComments] = useState<Comment[]>([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [loadingStep, setLoadingStep] = useState('Initializing...');
    const [transcript, setTranscript] = useState('');
    const [isReportOpen, setIsReportOpen] = useState(false);

    // Premium States
    const [replyTo, setReplyTo] = useState<string | null>(null);
    const [replies, setReplies] = useState<Record<string, Comment[]>>({});

    const handleReply = async (commentId: string, text: string) => {
        if (!text.trim()) return;

        const parentComment = comments.find(c => c.id === commentId);
        if (!parentComment) return;

        console.log(`User replying to ${parentComment.persona.name}: ${text}`);

        // Add fake "user" reply UI immediately? Or just trigger persona
        // Let's just trigger persona reply for now
        setReplyTo(null);

        // Mocking persona reply - In real implementation, this calls backend
        // To make it feel better, let's show a "thinking" state later
        setTimeout(async () => {
            try {
                const res = await fetch('http://localhost:8000/api/generate-reply', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        video_context: transcript,
                        parent_comment: parentComment.text,
                        user_reply: text,
                        persona: parentComment.persona
                    })
                });

                if (!res.ok) throw new Error('Reply failed');
                const data = await res.json();

                const newReply: Comment = {
                    id: Math.random().toString(36).substr(2, 9),
                    persona: parentComment.persona,
                    text: data.text,
                    timestamp: 'Just now',
                    likes: 0
                };

                setReplies(prev => ({
                    ...prev,
                    [commentId]: [...(prev[commentId] || []), newReply]
                }));
            } catch (e) {
                console.error(e);
            }
        }, 1000);
    };

    // Extract Video ID (more robust regex)
    const getVideoId = (url: string) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    const videoId = getVideoId(videoUrl);

    useEffect(() => {
        const fetchData = async () => {
            if (!videoId) {
                console.error("Invalid Video ID for URL:", videoUrl);
                alert("Invalid YouTube URL format. Please check the link.");
                setIsLoading(false);
                return;
            }

            console.log("Starting ID:", videoId);

            try {
                setLoadingStep('Analyzing Video & Transcript...');
                const analyzeRes = await fetch('http://localhost:8000/api/analyze-video', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ url: videoUrl }),
                });

                if (!analyzeRes.ok) throw new Error('Failed to analyze video');
                const data = await analyzeRes.json();
                setTranscript(data.transcript);

                if (!data.has_transcript) {
                    // TODO: Handle missing transcript (Upload prompt)
                    alert('No transcript found. Please upload a subtitle file (Feature WIP). Using mock generation.');
                    setLoadingStep('Generating Mock Comments...');
                    // Fallback to simulation logic from before?
                    setIsLoading(false);
                    setIsPlaying(true);
                    return;
                }

                setLoadingStep('Generating Persona Reactions...');
                const genRes = await fetch('http://localhost:8000/api/generate-comments', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        video_id: videoId,
                        transcript: data.transcript,
                        personas: selectedPersonas
                    }),
                });

                if (!genRes.ok) throw new Error('Failed to generate comments');
                const genData = await genRes.json();

                // Transform API results to Comment objects
                const newComments = genData.map((res: any) => {
                    const p = selectedPersonas.find(p => p.id === res.persona_id);
                    return {
                        id: Math.random().toString(36).substr(2, 9),
                        persona: p!,
                        text: res.text,
                        timestamp: 'Just now',
                        likes: Math.floor(Math.random() * 50),
                    };
                });

                // Add comments one by one for effect? Or just set them.
                // For now, let's set them but maybe reveal them slowly?
                // Existing logic uses setInterval to add. Let's adapt it.
                // We will store the "queue" of generated comments and release them.
                // But for simplicity, let's just set them all for now or mock the "pouring in" by simple timeout loop

                setComments(newComments);
                setIsLoading(false);
                setIsPlaying(true);

            } catch (error) {
                console.error(error);
                alert('Error during simulation. Check console.');
                setIsLoading(false);
            }
        };

        if (videoId) {
            fetchData();
        }
    }, [videoId, videoUrl, selectedPersonas]);

    return (
        <div className="min-h-screen bg-[#0f0f0f] text-white relative">
            {isLoading && (
                <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
                    <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-xl font-medium animate-pulse">{loadingStep}</p>
                </div>
            )}
            {/* Navbar mimic */}
            <div className="h-14 bg-[#0f0f0f] border-b border-white/10 flex items-center px-4 justify-between sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full">
                        ??Back
                    </button>
                    <span className="font-bold tracking-tighter">YouTube <sup className="font-normal text-xs text-slate-400">Simulation</sup></span>
                </div>
            </div>

            <div className="container mx-auto max-w-6xl p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Video Player Area */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl relative">
                        <iframe
                            width="100%"
                            height="100%"
                            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            onLoad={() => setIsPlaying(true)}
                        ></iframe>
                    </div>
                    <h1 className="text-xl font-semibold">Simulated Video Title</h1>
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                        <span>1.2M views</span>
                        <span>|</span>
                        <span>10 hours ago</span>
                    </div>
                </div>

                {/* Comment Section */}
                <div className="lg:col-span-1 bg-[#0f0f0f] border border-white/10 rounded-xl p-4 h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold">{comments.length} Comments</h3>
                        <div className="flex gap-2 text-sm text-slate-400">
                            <span>Sort by</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <AnimatePresence initial={false}>
                            {comments.map((comment) => (
                                <motion.div
                                    key={comment.id}
                                    initial={{ opacity: 0, y: 20, height: 0 }}
                                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="flex gap-3"
                                >
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-xl">
                                        {comment.persona.avatar}
                                    </div>
                                    <div className="flex-grow">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-semibold text-sm text-white/90">{comment.persona.name}</span>
                                            <span className="text-xs text-slate-500">{comment.timestamp}</span>
                                        </div>
                                        <p className="text-sm text-white/80 leading-relaxed">{comment.text}</p>
                                        <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                                            <button className="hover:text-white">?ëç {comment.likes}</button>
                                            <button className="hover:text-white">?ëé</button>
                                            <button
                                                onClick={() => setReplyTo(replyTo === comment.id ? null : comment.id)}
                                                className="hover:text-white font-medium"
                                            >
                                                Reply
                                            </button>
                                        </div>

                                        {/* Reply Input Area */}
                                        {replyTo === comment.id && (
                                            <div className="mt-4 flex gap-3 animate-fade-in">
                                                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm">?ë§</div>
                                                <div className="flex-grow">
                                                    <input
                                                        type="text"
                                                        placeholder="Add a reply..."
                                                        className="w-full bg-transparent border-b border-white/20 focus:border-blue-500 outline-none pb-1 text-sm transition-colors"
                                                        autoFocus
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') {
                                                                handleReply(comment.id, (e.target as HTMLInputElement).value);
                                                                (e.target as HTMLInputElement).value = '';
                                                            }
                                                        }}
                                                    />
                                                    <div className="flex justify-end gap-2 mt-2">
                                                        <button onClick={() => setReplyTo(null)} className="px-3 py-1.5 hover:bg-white/10 rounded-full">Cancel</button>
                                                        <button className="px-3 py-1.5 bg-blue-600 rounded-full text-white font-medium">Reply</button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Nested Replies Rendering */}
                                        {replies[comment.id] && replies[comment.id].length > 0 && (
                                            <div className="mt-4 space-y-4 border-l-2 border-white/10 pl-6">
                                                {replies[comment.id].map((reply) => (
                                                    <div key={reply.id} className="flex gap-3">
                                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-lg">
                                                            {reply.persona.avatar}
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <span className="font-semibold text-xs text-white/90">{reply.persona.name}</span>
                                                                <span className="text-[10px] text-slate-500">{reply.timestamp}</span>
                                                            </div>
                                                            <p className="text-xs text-white/80">{reply.text}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {comments.length > 0 && (
                            <div className="pt-4 border-t border-white/10 mt-6">
                                <button
                                    onClick={() => setIsReportOpen(true)}
                                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-bold hover:from-purple-500 hover:to-blue-500 transition-all shadow-lg shadow-purple-900/20"
                                >
                                    View AI Analysis Report ?ìä
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {isReportOpen && (
                <ReportView
                    onClose={() => setIsReportOpen(false)}
                    data={{
                        sentiment: "Overall positive but critics are highlighting pacing issues in the second half.",
                        key_themes: ["Pacing", "Production Quality", "Authenticity", "Engagement"],
                        recommendations: [
                            "Tighten the intro to keep mobile viewers engaged.",
                            "Add more visual B-roll during technical explanations.",
                            "Address the logical inconsistency mentioned by the Critic persona at 04:12."
                        ]
                    }}
                />
            )}
        </div>
    );
}

