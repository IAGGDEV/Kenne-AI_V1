export interface Song {
    id: string;
    title: string;
    artist: string;
    coverUrl: string; // URL to image
    audioUrl?: string; // URL to mp3/audio
    duration: number; // in seconds
    tags: string[];
    createdAt: string;
    version: string; // e.g., "v5", "v4"
    isPublic: boolean;
    plays: number;
    likes: number;
}

export type GenerationStatus = 'idle' | 'generating' | 'completed' | 'error';
