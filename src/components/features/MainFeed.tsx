"use client";

import React from 'react';
import { Play, MoreHorizontal, User } from 'lucide-react';

const MainFeed = () => {
    // Mock Data
    const trendingSongs = [
        { id: '1', title: 'Hip Hop', artist: 'Marcio Cam...', plays: '116K', likes: '2K', coverColor: 'bg-purple-600' },
        { id: '2', title: '¿Por Qué Tú Estás con Él?', artist: 'fat low end...', plays: '89K', likes: '1.2K', coverColor: 'bg-pink-600' },
        { id: '3', title: 'Neon Nights', artist: 'SyntaxError', plays: '45K', likes: '900', coverColor: 'bg-blue-600' },
        { id: '4', title: 'Cyber Jungle', artist: 'BotBeat', plays: '32K', likes: '600', coverColor: 'bg-green-600' },
    ];

    const suggestedCreators = [
        { name: 'Ladyspiritbird', followers: '2.4K', description: '@ladyspiritbird - Suggested', image: 'bg-orange-400' },
        { name: 'ManuelRamirezPreza', followers: '1 followers', description: '', image: 'bg-blue-400' },
    ];

    return (
        <div className="flex-1 min-h-screen bg-[#0a0a0a] text-white">
            {/* Search Header (Inline with content for now, or fixed? Suno has it fixed top. We'll simplify for now as part of feed top) */}
            <div className="sticky top-0 z-30 bg-[#0a0a0a]/90 backdrop-blur-md p-4 flex items-center justify-between border-b border-white/5">
                <div className="flex-1 max-w-xl mx-auto flex items-center gap-2">
                    <input
                        type="text"
                        placeholder="Create your own song"
                        className="w-full bg-[#181818] text-gray-200 placeholder-gray-500 px-4 py-2.5 rounded-full border border-white/5 focus:outline-none focus:border-white/20 transition-colors"
                        disabled // Disabled for Phase 1
                    />
                    <button className="bg-linear-to-r from-purple-600 to-pink-600 px-6 py-2.5 rounded-full font-bold text-sm tracking-wide hover:opacity-90 transition-opacity">
                        Create
                    </button>
                </div>
            </div>

            <div className="p-6 pb-32 max-w-7xl mx-auto">

                {/* Hero Banner */}
                <div className="relative w-full h-[400px] rounded-2xl overflow-hidden mb-12 group">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-105 duration-700" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2670&auto=format&fit=crop)' }}>
                        <div className="absolute inset-0 bg-black/40"></div>
                        <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
                    </div>

                    <div className="relative z-10 h-full flex flex-col justify-end p-10 max-w-2xl">
                        <span className="inline-block bg-pink-600 text-white text-[10px] font-bold px-2 py-1 rounded mb-4 w-fit">NEW PRODUCT</span>
                        <h1 className="text-5xl font-bold mb-4 leading-tight">Suno Studio is here</h1>
                        <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                            Unlock your full creative potential with the first-ever generative audio workstation. Generate stems, layer sounds, and edit seamlessly.
                        </p>
                        <div className="flex gap-4">
                            <button className="bg-white text-black font-bold px-6 py-3 rounded-full hover:bg-gray-200 transition-colors">
                                Explore Studio
                            </button>
                            <button className="bg-black/50 backdrop-blur-md text-white font-bold px-6 py-3 rounded-full border border-white/20 hover:bg-black/70 transition-colors">
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>

                {/* Section: For You */}
                <div className="mb-10">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold flex items-center gap-2">For You <span className="text-gray-500 text-sm font-normal">{'>'}</span></h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                        <div className="bg-[#111] p-3 rounded-xl hover:bg-[#161616] transition-colors group cursor-pointer flex gap-4 items-center">
                            <div className="w-20 h-20 rounded bg-amber-600 relative shrink-0">
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                                    <Play className="fill-white text-white drop-shadow-lg" size={32} />
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-lg truncate">Gone For Good</h3>
                                <p className="text-xs text-gray-400 mb-1">NWOBHM, heavy metal</p>
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-purple-500"></div> EG Pow...</span>
                                    <span>• 21K plays</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#111] p-3 rounded-xl hover:bg-[#161616] transition-colors group cursor-pointer flex gap-4 items-center">
                            <div className="w-20 h-20 rounded bg-orange-400 relative shrink-0"></div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-lg truncate">Gruop Beat - Old Tracks</h3>
                                <p className="text-xs text-gray-400 mb-1">(no style)</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section: Suggested Creators */}
                <div className="mb-10">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">Suggested Creators</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {suggestedCreators.map((creator, i) => (
                            <div key={i} className="flex items-center justify-between bg-[#111] p-3 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className={`w-12 h-12 rounded-full ${creator.image} flex items-center justify-center`}>
                                        <User className="text-white/50" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm">{creator.name}</h4>
                                        <p className="text-xs text-gray-500">{creator.followers}</p>
                                    </div>
                                </div>
                                <button className="px-4 py-1.5 rounded-full border border-white/10 text-xs font-bold hover:bg-white hover:text-black transition-colors">
                                    + Follow
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Section: Trending */}
                <div className="mb-10">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold flex items-center gap-2">Trending <span className="text-gray-500 text-sm font-normal">{'>'}</span></h2>
                        <div className="flex gap-2">
                            <button className="text-xs bg-[#111] px-3 py-1.5 rounded-full border border-white/5">Spanish</button>
                            <button className="text-xs bg-[#111] px-3 py-1.5 rounded-full border border-white/5 text-gray-500">All Time</button>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                        {trendingSongs.map((song) => (
                            <div key={song.id} className="bg-[#111] p-3 rounded-xl hover:bg-[#161616] transition-colors group cursor-pointer flex gap-4 items-center">
                                <h4 className="text-gray-600 font-bold ml-2 w-4">#{song.id}</h4>
                                <div className={`w-16 h-16 rounded ${song.coverColor} relative shrink-0`}>
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                                        <Play className="fill-white text-white drop-shadow-md" size={24} />
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold text-base truncate">{song.title}</h3>
                                    <p className="text-xs text-gray-400 mb-1">{song.title}</p>
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <div className="w-4 h-4 rounded-full bg-gray-600"></div>
                                        <span>{song.artist}</span>
                                        <span className="ml-auto">{song.plays}</span>
                                    </div>
                                </div>
                                <button className="text-gray-500 hover:text-white mr-2"><MoreHorizontal size={18} /></button>
                            </div>
                        ))}
                    </div>
                </div>


            </div>
        </div>
    );
};

export default MainFeed;
