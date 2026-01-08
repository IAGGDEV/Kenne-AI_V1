"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Song } from '@/types/music';

interface GlobalContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  userCredits: number;
  playSong: (song: Song) => void;
  pauseSong: () => void;
  togglePlay: () => void;
  decrementCredits: (amount: number) => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider = ({ children }: { children: ReactNode }) => {
  const [currentSong, setCurrentSong] = useState<Song | null>({
    id: '1',
    title: 'Pacto Convoy',
    artist: 'Ruta 246',
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop',
    duration: 289,
    tags: ['Tropical Pop', 'Latin Fusion', 'Acoustic Guitar', 'Brass', 'Catchy', 'Upbeat'],
    createdAt: '2024-03-20',
    version: 'v5',
    isPublic: true,
    plays: 1200,
    likes: 340
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [userCredits, setUserCredits] = useState(2000);

  const playSong = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const pauseSong = () => {
    setIsPlaying(false);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const decrementCredits = (amount: number) => {
    setUserCredits(prev => Math.max(0, prev - amount));
  };

  return (
    <GlobalContext.Provider value={{ currentSong, isPlaying, userCredits, playSong, pauseSong, togglePlay, decrementCredits }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (context === undefined) {
    throw new Error('useGlobalContext must be used within a GlobalProvider');
  }
  return context;
};
