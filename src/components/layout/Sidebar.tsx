"use client";

import React from 'react';
import Link from 'next/link';
import { useGlobalContext } from '@/context/GlobalContext';
import {
    Home,
    Music,
    Disc3,
    Library,
    Search,
    Sparkles,
    Radio,
    Bell,
    MoreHorizontal,
    Mic2
} from 'lucide-react';

const Sidebar = () => {
    const { userCredits } = useGlobalContext();

    const navItems = [
        { name: 'Home', icon: Home, active: false, href: '/' },
        { name: 'Create', icon: Music, active: false, href: '/create' },
        { name: 'Studio', icon: Disc3, active: false, href: '#' },
        { name: 'Library', icon: Library, active: false, href: '/library' },
        { name: 'Search', icon: Search, active: false, href: '#' },
    ];

    const secondaryItems = [
        { name: 'Hooks', icon: Sparkles, badge: '+ Create', href: '#' },
        { name: 'Explore', icon: Disc3, href: '/' }, // Using Disc3 as generic explore icon
        { name: 'Radio', icon: Radio, href: '#' },
        { name: 'Notifications', icon: Bell, href: '#' },
    ];

    return (
        <div className="w-[240px] h-screen bg-[#0a0a0a] flex flex-col p-4 border-r border-white/5 text-gray-300 fixed left-0 top-0 z-40">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-8 px-2">
                <h1 className="text-2xl font-bold text-white tracking-wide">KENNE AI</h1>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3 mb-8 px-2">
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                    G
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-white">goldmaind</span>
                    <span className="text-xs text-gray-500">{userCredits} credits</span>
                </div>
            </div>

            {/* Primary Navigation */}
            <nav className="flex-1 flex flex-col gap-1">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${item.active
                            ? 'bg-white/10 text-white font-medium'
                            : 'hover:bg-white/5 text-gray-400 hover:text-white'
                            }`}
                    >
                        <item.icon size={20} />
                        {item.name}
                    </Link>
                ))}

                <div className="mt-4 mb-2 h-px bg-white/5 mx-3" />

                {secondaryItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center justify-between px-3 py-2 rounded-lg transition-colors hover:bg-white/5 text-gray-400 hover:text-white"
                    >
                        <div className="flex items-center gap-3">
                            <item.icon size={20} />
                            {item.name}
                        </div>
                        {item.badge && (
                            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full border border-white/10">
                                {item.badge}
                            </span>
                        )}
                    </Link>
                ))}
            </nav>

            {/* Upgrade Button */}
            <div className="mt-auto px-2 mb-4">
                <button className="w-full bg-white/10 hover:bg-white/15 text-white font-medium py-2 rounded-full transition-colors border border-white/5">
                    Upgrade
                </button>
            </div>

            {/* Footer */}
            <button className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white text-sm">
                <MoreHorizontal size={20} />
                More
            </button>
        </div>
    );
};

export default Sidebar;
