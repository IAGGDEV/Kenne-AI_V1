# Kenne AI - Technical Architecture & Vision

## Mission
To surpass Suno AI by providing granular control over music generation through intelligent agents and real-time voice editing.

## Stack
- **Frontend**: Next.js 15 (App Router), Tailwind CSS (Dark/Sleek Theme)
- **Audio Engine**: Web Audio API + Wavesurfer.js (Visualization & Manipulation)
- **Voice Control**: Web Speech API (Native browser support)
- **Backend/AI**: AntiGravity Micro-Agent Swarm (Conceptual)

## Key Modules
1.  **Stem Editor**: Isolate and manipulate tracks (Bass, Drums, Vocals).
2.  **Voice Command Interface**: "Remove the drums at 0:30", "Loop the chorus".
3.  **Timeline Visualizer**: Granular waveform editing.

## Design Philosophy
- **Dark & Sleek**: Glassmorphism, Neon accents (Cyan/Purple), High contrast.
- **Responsive**: Mobile-first, but optimized for desktop studios.
- **Pro-User First**: Dense information, keyboard shortcuts, low latency.

## Next Steps
1.  **Analyze Competitor UI**: Receive screenshots from user.
2.  **MVP Layout**: Implement the core shell (Sidebar, Player, Workspace).
3.  **Voice Integration**: specialized hooks for commands.

## Development Protocol

### Phase 1: Functional Replica (The Foundation)
- Clone Suno UX/UI flow.
- Credit system & Text-to-Song generation.
- Professional Audio Player.

### Phase 2: Data Infrastructure (The Brain)
- DB Schema for generic Audio + Stems (Tracks).
- Timestamp metadata for granular editing.

### Phase 3: AI Layer (The Magic)
- Voice Agents for editing ("Remove drums at 0:30").
- Audio Inpainting engine.

