"use client";

import React from 'react';
import { Song } from '@/types/music';
import { useGlobalContext } from '@/context/GlobalContext';
import {
    Play,
    Pause,
    Heart,
    MoreHorizontal,
    Repeat,
    Share2,
    Trash2,
    Edit,
    Globe,
    Clock,
    Filter
} from 'lucide-react';
import Image from 'next/image';

const LibraryTable = () => {
    const { currentSong, isPlaying, playSong, pauseSong, togglePlay } = useGlobalContext();

    // Mock Library Data
    const songs: Song[] = [
        {
            id: '1',
            title: 'Pacto Convoy',
            artist: 'Ruta 246',
            coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80',
            duration: 282, // 4:42
            tags: ['Tropical Pop', 'Latin Fusion', 'Acoustic Guitar', 'Brass'],
            createdAt: 'Just now',
            version: 'v5',
            isPublic: true,
            plays: 0,
            likes: 0
        },
        {
            id: '2',
            title: 'Pacto Convoy',
            artist: 'Ruta 246',
            coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80',
            duration: 274, // 4:34
            tags: ['Tropical Pop', 'Latin Fusion', 'Acoustic Guitar', 'Latin'],
            createdAt: '2 mins ago',
            version: 'v5',
            isPublic: true,
            plays: 1,
            likes: 0
        },
        {
            id: '3',
            title: 'Neon Drift',
            artist: 'CyberAgent',
            coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80',
            duration: 185,
            tags: ['Synthwave', 'Dark', 'Electronic'],
            createdAt: '1 hour ago',
            version: 'v4',
            isPublic: false,
            plays: 45,
            likes: 12
        }
    ];

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const isCurrent = (song: Song) => currentSong?.id === song.id;

    return (
        <div className="w-full text-white p-6 pb-32">

            {/* Library Header */}
            <div className="flex flex-col gap-6 mb-8">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Library</h1>
                    <div className="flex gap-2">
                        <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm font-bold transition-colors flex items-center gap-2">
                            + Audio
                        </button>
                        <button className="bg-white/5 hover:bg-white/10 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                            <Trash2 size={16} className="text-gray-400" />
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-6 border-b border-white/5 pb-1 text-sm font-bold text-gray-500 overflow-x-auto">
                    <button className="text-white border-b-2 border-white pb-3">Songs</button>
                    <button className="hover:text-white pb-3 transition-colors">Playlists</button>
                    <button className="hover:text-white pb-3 transition-colors">Workspaces</button>
                    <button className="hover:text-white pb-3 transition-colors">Studio Projects</button>
                    <button className="hover:text-white pb-3 transition-colors">Personas</button>
                </div>

                {/* Search & Filter Bar */}
                <div className="flex items-center gap-3">
                    <input
                        type="text"
                        placeholder="Search"
                        className="flex-1 bg-[#181818] text-gray-200 placeholder-gray-500 px-4 py-2.5 rounded-lg border border-white/5 focus:outline-none focus:border-white/20 transition-colors"
                    />
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-[#181818] rounded-lg border border-white/5 text-sm font-bold text-gray-300 hover:text-white">
                        <Filter size={16} />
                        Filters (2)
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-[#181818] rounded-lg border border-white/5 text-sm font-bold text-gray-300 hover:text-white">
                        Newest
                    </button>
                </div>
            </div>

            {/* Song List */}
            <div className="flex flex-col gap-2">
                {songs.map((song) => (
                    <div
                        key={song.id}
                        className={`group flex items-center gap-4 p-3 rounded-xl transition-colors border border-transparent ${isCurrent(song) ? 'bg-white/5 border-white/5' : 'hover:bg-[#151515] hover:border-white/5'}`}
                    >
                        {/* Artwork & Play Action */}
                        <div className="relative w-16 h-16 rounded bg-gray-800 shrink-0 overflow-hidden group-hover:scale-105 transition-transform duration-300">
                            {/* Placeholder Image Logic */}
                            <div className="absolute inset-0 bg-linear-to-br from-purple-800 to-blue-900"></div>
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => isCurrent(song) ? togglePlay() : playSong(song)}
                                    className="w-10 h-10 rounded-full bg-white/90 text-black flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                                >
                                    {isCurrent(song) && isPlaying ? <Pause size={18} className="fill-current" /> : <Play size={18} className="fill-current ml-0.5" />}
                                </button>
                            </div>
                            {isCurrent(song) && isPlaying && (
                                <div className="absolute bottom-1 right-1 flex gap-0.5 items-end h-3 group-hover:opacity-0 transition-opacity">
                                    <div className="w-1 bg-white animate-bounce [animation-delay:-0.3s]"></div>
                                    <div className="w-1 bg-white animate-bounce [animation-delay:-0.15s]"></div>
                                    <div className="w-1 bg-white animate-bounce"></div>
                                </div>
                            )}
                        </div>

                        {/* Song Info */}
                        <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                            <div className="flex items-center gap-2">
                                <h3 className={`font-bold truncate text-base ${isCurrent(song) ? 'text-amber-400' : 'text-white'}`}>{song.title}</h3>
                                <span className="px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-400 text-[10px] font-bold border border-pink-500/30">{song.version}</span>
                                {song.isPublic && <Globe size={12} className="text-gray-500" />}
                            </div>
                            <p className="text-xs text-gray-400 truncate w-full pr-4">
                                {song.tags.join(', ')}
                            </p>

                        </div>

                        {/* Metadata Columns (Hidden on small screens) */}
                        <div className="hidden lg:flex items-center gap-6 text-sm text-gray-500 font-mono w-[200px] justify-end">
                            <span>{formatTime(song.duration)}</span>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                            <button className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
                                <Heart size={18} />
                            </button>
                            <button className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
                                <Share2 size={18} />
                            </button>
                            <button className="hidden xl:flex items-center gap-2 bg-[#222] hover:bg-gray-700 px-3 py-1.5 rounded-full text-xs font-bold text-gray-300 hover:text-white transition-colors border border-white/5">
                                <Edit size={14} />
                                Remix/Edit
                            </button>
                            <button className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
                                <MoreHorizontal size={18} />
                            </button>
                        </div>
                    </div>
                ))}

                {songs.length === 0 && (
                    <div className="py-20 text-center text-gray-500">
                        <p>No songs found.</p>
                        <button className="mt-4 text-sm font-bold text-white bg-white/10 px-4 py-2 rounded-full">Reset filters</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LibraryTable;
