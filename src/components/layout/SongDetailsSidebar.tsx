"use client";

import React from 'react';
import { useGlobalContext } from '@/context/GlobalContext';
import { MoreVertical, Copy, Sliders, RefreshCw, Mic } from 'lucide-react';

const SongDetailsSidebar = () => {
    const { currentSong } = useGlobalContext();

    if (!currentSong) return (
        <div className="w-[300px] h-screen bg-[#0a0a0a] border-l border-white/5 hidden xl:flex items-center justify-center text-gray-600">
            Select a song
        </div>
    );

    return (
        <div className="w-[300px] h-[calc(100vh-80px)] bg-[#0a0a0a] border-l border-white/5 hidden xl:flex flex-col fixed right-0 top-0 overflow-y-auto z-40">
            {/* Cover Image */}
            <div className="w-full aspect-square relative bg-gray-900 group">
                <div className="absolute inset-0 bg-blue-500/10 flex items-center justify-center text-gray-500">
                    {/* Visualizer Placeholder */}
                    <div className="flex items-end gap-1 h-20">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="w-2 bg-cyan-500/50 animate-pulse" style={{ height: `${Math.random() * 100}%` }}></div>
                        ))}
                    </div>
                </div>
                {/* Overlay Gradients */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-black/80 to-transparent"></div>

                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="bg-white/10 px-1.5 py-0.5 rounded text-[10px] text-white">v3.5</span>
                            <span className="text-[10px] text-gray-300">2:14 PM</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Song Info */}
            <div className="p-5 flex flex-col gap-6">
                <div>
                    <div className="flex items-start justify-between mb-2">
                        <h2 className="text-xl font-bold text-white leading-snug">{currentSong.title}</h2>
                        <button className="text-gray-400 hover:text-white">
                            <MoreVertical size={20} />
                        </button>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-[10px] text-white font-bold">R</div>
                        <span className="text-sm font-medium text-gray-200">Ruta 246</span>
                    </div>

                    <div className="flex gap-2 mb-4">
                        <button className="flex-1 bg-white/5 hover:bg-white/10 py-2 rounded-lg text-sm text-gray-300 flex items-center justify-center gap-2 border border-white/5 placeholder-opacity-50">
                            Add a Caption <span className="opacity-50">+</span>
                        </button>
                    </div>

                    <p className="text-sm text-gray-400 leading-relaxed mb-1">
                        {currentSong.tags.join(', ')}
                    </p>
                    <p className="text-sm text-gray-500 truncate">
                        Acoustic Guitar, Brass, Catchy ...
                    </p>
                </div>

                {/* Control Settings (Phase 3 Placeholder: Agent Control) */}
                <div className="bg-[#111] rounded-xl p-4 border border-white/5">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-bold text-gray-200">Control Settings</h3>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex justify-between text-xs text-gray-400">
                            <span>Style Strength</span>
                            <span>100%</span>
                        </div>
                        {/* Visual slider placeholder */}
                        <div className="w-full h-1 bg-white/10 rounded-full relative">
                            <div className="absolute left-0 top-0 h-full w-full bg-gray-500 rounded-full"></div>
                        </div>

                        {/* Agent Control Feature - The "Differentiator" */}
                        <div className="mt-2 pt-3 border-t border-white/5">
                            <div className="flex items-center gap-2 text-cyan-400 mb-2">
                                <Mic size={14} />
                                <span className="text-xs font-bold uppercase tracking-wider">Voice Agent</span>
                            </div>
                            <button className="w-full bg-cyan-950/30 hover:bg-cyan-900/40 text-cyan-200 text-xs py-2 rounded-lg border border-cyan-900/50 flex items-center justify-center gap-2 transition-colors">
                                "Make it faster at 0:30"
                            </button>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <button className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
                    <RefreshCw size={18} />
                    Remix
                </button>

                <div className="grid grid-cols-2 gap-3">
                    <button className="bg-transparent border border-white/10 hover:bg-white/5 text-gray-300 text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-2">
                        <Copy size={14} />
                        Copy Link
                    </button>
                    <button className="bg-transparent border border-white/10 hover:bg-white/5 text-gray-300 text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-2">
                        <Sliders size={14} />
                        Details
                    </button>
                </div>

            </div>
        </div>
    );
};

export default SongDetailsSidebar;
