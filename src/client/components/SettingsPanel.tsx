import React, { useState } from 'react'
import { Settings, X, Moon, Sun, Fish } from 'lucide-react'
import { useStore } from '../store/useStore'
import { GlassCard } from './GlassCard'

interface SettingsPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const { theme, setTheme, showFish, toggleFish } = useStore()

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <GlassCard className="fixed top-4 right-4 z-50 w-80 max-h-96 overflow-y-auto">
        <div className="p-6 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <Settings size={20} />
              Settings
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                <Moon size={16} />
                Theme
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setTheme('dark')}
                  className={`flex-1 py-2 px-3 rounded-lg transition-all ${
                    theme === 'dark'
                      ? 'bg-neon-purple text-white'
                      : 'bg-glass-200 text-gray-300 hover:bg-glass-300'
                  }`}
                >
                  <Moon size={16} className="mx-auto mb-1" />
                  Dark
                </button>
                <button
                  onClick={() => setTheme('light')}
                  className={`flex-1 py-2 px-3 rounded-lg transition-all ${
                    theme === 'light'
                      ? 'bg-neon-cyan text-white'
                      : 'bg-glass-200 text-gray-300 hover:bg-glass-300'
                  }`}
                >
                  <Sun size={16} className="mx-auto mb-1" />
                  Light
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                <Fish size={16} />
                Animated Fish
              </label>
              <button
                onClick={toggleFish}
                className={`w-full py-2 px-3 rounded-lg transition-all flex items-center justify-between ${
                  showFish
                    ? 'bg-neon-blue text-white'
                    : 'bg-glass-200 text-gray-300 hover:bg-glass-300'
                }`}
              >
                <span>{showFish ? 'Enabled' : 'Disabled'}</span>
                <Fish size={16} />
              </button>
            </div>

            <div className="pt-4 border-t border-glass-200 space-y-2 text-xs text-gray-400">
              <div className="flex justify-between">
                <span>Session ID</span>
                <span className="font-mono text-neon-cyan">{useStore.getState().sessionId.slice(0, 8)}...</span>
              </div>
              <div className="flex justify-between">
                <span>Version</span>
                <span>1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span>Build</span>
                <span>Premium Glass Edition</span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </>
  )
}
