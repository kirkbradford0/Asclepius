import React, { useState, useRef } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'
import { useStore } from '../store/useStore'
import { GlassCard } from './GlassCard'

export function MusicPlayer() {
  const { musicPlaying, toggleMusic } = useStore()
  const [volume, setVolume] = useState(0.5)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handlePlayPause = () => {
    toggleMusic()
    if (audioRef.current) {
      if (musicPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  return (
    <GlassCard className="p-4">
      <audio
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        crossOrigin="anonymous"
        loop
      />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-white mb-1">Now Trading</h3>
            <p className="text-xs text-gray-400">Ambient Market Vibes</p>
          </div>
          <button
            onClick={handlePlayPause}
            className="p-2 rounded-full bg-neon-purple hover:bg-neon-pink transition-colors"
          >
            {musicPlaying ? (
              <Pause size={18} className="text-white" />
            ) : (
              <Play size={18} className="text-white" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Volume2 size={16} className="text-gray-400" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="flex-1 h-1 bg-glass-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>
    </GlassCard>
  )
}
