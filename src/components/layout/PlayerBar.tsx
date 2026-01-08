"use client";

import React from 'react';
import { useGlobalContext } from '@/context/GlobalContext';
import {
    Play,
    Pause,
    SkipBack,
    SkipForward,
    Shuffle,
    Repeat,
    Mic2,
    Tweak,
    Heart,
    MessageSquare,
    Share2,
    Volume2,
    Maximize2,
    ListVideo
} from 'lucide-react';
import Image from 'next/image';

const PlayerBar = () => {
    const { currentSong, isPlaying, togglePlay } = useGlobalContext();

    if (!currentSong) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 h-[80px] bg-[#0d0d0d] border-t border-white/5 flex items-center justify-between px-4 z-50 text-white">
            {/* Left: Song Info */}
            <div className="flex items-center gap-4 min-w-[300px]">
                <div className="w-12 h-12 rounded bg-gray-800 relative overflow-hidden group">
                    {/* Placeholder for actual image */}
                    <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center text-xs">IMG</div>
                </div>
                <div className="flex flex-col justify-center">
                    <h4 className="text-sm font-bold leading-tight">{currentSong.title}</h4>
                    <span className="text-xs text-gray-400">{currentSong.artist}</span>
                </div>
                <button className="text-gray-400 hover:text-white ml-2">
                    <Heart size={18} />
                </button>
            </div>

            {/* Center: Controls & Progress */}
            <div className="flex flex-col items-center flex-1 max-w-[600px] gap-1">
                <div className="flex items-center gap-6 text-gray-400">
                    <button className="hover:text-white"><Shuffle size={16} /></button>
                    <button className="hover:text-white"><SkipBack size={20} className="fill-current" /></button>
                    <button
                        onClick={togglePlay}
                        className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
                    >
                        {isPlaying ? <Pause size={18} className="fill-current" /> : <Play size={18} className="fill-current" />}
                    </button>
                    <button className="hover:text-white"><SkipForward size={20} className="fill-current" /></button>
                    <button className="hover:text-white"><Repeat size={16} /></button>
                </div>

                <div className="w-full flex items-center gap-3 text-xs text-gray-500 font-mono">
                    <span>0:00</span>
                    <div className="flex-1 h-1 bg-white/10 rounded-full relative group cursor-pointer">
                        <div className="absolute top-0 left-0 h-full w-1/3 bg-white rounded-full group-hover:bg-cyan-400 transition-colors"></div>
                        {/* Thumb hidden by default, shown on hover */}
                        <div className="absolute top-1/2 left-1/3 w-3 h-3 bg-white rounded-full -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"></div>
                    </div>
                    <span>4:49</span>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center justify-end gap-4 min-w-[300px] text-gray-400">
                <div className="flex items-center gap-1">
                    <Mic2 size={18} />
                    <span className="text-xs">Lyrics</span>
                </div>
                <MessageSquare size={18} />
                <Share2 size={18} />
                <div className="flex items-center gap-2 w-24">
                    <Volume2 size={18} />
                    <div className="flex-1 h-1 bg-white/10 rounded-full">
                        <div className="h-full w-3/4 bg-gray-400 hover:bg-white rounded-full relative"></div>
                    </div>
                </div>
                <Maximize2 size={18} />
                <ListVideo size={18} />
            </div>
        </div>
    );
};

export default PlayerBar;
