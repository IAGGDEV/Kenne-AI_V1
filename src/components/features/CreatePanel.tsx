"use client";

import React, { useState } from 'react';
import { Sparkles, Mic2, Upload, X, ChevronRight, Music } from 'lucide-react';
import { useGlobalContext } from '@/context/GlobalContext';

const CreatePanel = () => {
    const { decrementCredits } = useGlobalContext();
    const [description, setDescription] = useState('');
    const [isInstrumental, setIsInstrumental] = useState(false);
    const [mode, setMode] = useState<'simple' | 'custom'>('simple');
    const [isGenerating, setIsGenerating] = useState(false);

    const inspirationTags = ['apocalipsis', 'fusión de rock', 'pulido', 'taiwan pop', 'jazz fusion', 'lo-fi beats', 'epic orchestral'];

    const handleCreate = () => {
        if (!description && !isInstrumental) return;

        setIsGenerating(true);
        // Mimic API latency
        setTimeout(() => {
            setIsGenerating(false);
            decrementCredits(10);
            alert('Agent Composer: Song generation started! (Mock)');
        }, 2000);
    };

    const addTag = (tag: string) => {
        setDescription(prev => prev ? `${prev}, ${tag}` : tag);
    };

    return (
        <div className="flex flex-col h-full bg-[#0a0a0a] text-white p-6 max-w-xl mx-auto border-r border-white/5">

            {/* Header Controls */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex bg-[#181818] rounded-full p-1 border border-white/5">
                    <button
                        onClick={() => setMode('simple')}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${mode === 'simple' ? 'bg-[#333] text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                        Simple
                    </button>
                    <button
                        onClick={() => setMode('custom')}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${mode === 'custom' ? 'bg-[#333] text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                        Custom
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <button className="text-gray-400 hover:text-white text-sm font-bold">v5</button>
                </div>
            </div>

            {/* Create Form */}
            <div className="flex-1 flex flex-col gap-6">

                {/* Song Description Area */}
                <div className="relative">
                    <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-bold text-gray-200">Song Description</label>
                        <button className="text-gray-400 hover:text-white transition-colors">
                            <Sparkles size={16} />
                        </button>
                    </div>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="A song about abstract connections..."
                        className="w-full h-32 bg-[#181818] rounded-xl p-4 text-sm text-gray-200 placeholder-gray-500 border border-white/5 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 resize-none transition-all"
                    />
                    <div className="absolute bottom-4 right-4 flex items-center gap-2">
                        {/* Toggle Instrumental */}
                        <button
                            onClick={() => setIsInstrumental(!isInstrumental)}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${isInstrumental ? 'bg-amber-900/30 border-amber-600/50 text-amber-500' : 'bg-[#222] border-white/10 text-gray-400'}`}
                        >
                            Instrumental
                            <div className={`w-2 h-2 rounded-full ${isInstrumental ? 'bg-amber-500' : 'bg-gray-600'}`}></div>
                        </button>
                    </div>
                </div>

                {/* Upload Buttons */}
                <div className="flex gap-3">
                    <button className="flex-1 bg-[#181818] hover:bg-[#222] border border-white/5 text-gray-300 py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-bold transition-colors">
                        <Upload size={16} />
                        Audio
                    </button>
                    <button className="flex-1 bg-[#181818] hover:bg-[#222] border border-white/5 text-gray-300 py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-bold transition-colors">
                        <Mic2 size={16} />
                        Lyrics
                    </button>
                </div>

                {/* Inspiration Tags */}
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 block">Inspiration</label>
                    <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                        {inspirationTags.map(tag => (
                            <button
                                key={tag}
                                onClick={() => addTag(tag)}
                                className="bg-[#181818] hover:bg-[#252525] text-gray-300 text-xs px-3 py-1.5 rounded-full border border-white/5 whitespace-nowrap transition-colors flex items-center gap-1 group"
                            >
                                <span className="opacity-50 group-hover:opacity-100">+</span> {tag}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-auto py-4">
                <button
                    onClick={handleCreate}
                    disabled={isGenerating || (!description && !isInstrumental)}
                    className={`w-full py-3 rounded-full font-bold text-sm tracking-wide flex items-center justify-center gap-2 transition-all ${isGenerating
                            ? 'bg-gray-700 cursor-not-allowed text-gray-400'
                            : 'bg-linear-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white shadow-lg shadow-purple-900/20'
                        }`}
                >
                    {isGenerating ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Creating...
                        </>
                    ) : (
                        <>
                            <Music size={18} />
                            Create
                        </>
                    )}
                </button>
                <div className="text-center mt-3 text-xs text-gray-500 flex items-center justify-center gap-1">
                    <span>10 credits</span>
                    <span>•</span>
                    <span>Public generation</span>
                </div>
            </div>
        </div>
    );
};

export default CreatePanel;
