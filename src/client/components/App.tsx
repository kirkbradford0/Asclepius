import React, { useEffect, useState } from 'react'
import { Settings as SettingsIcon } from 'lucide-react'
import { useStore } from '../store/useStore'
import { api, wsManager } from '../api/client'
import { PortfolioWidget } from './PortfolioWidget'
import { TokenUsageWidget } from './TokenUsageWidget'
import { MusicPlayer } from './MusicPlayer'
import { AnimatedFish } from './AnimatedFish'
import { SettingsPanel } from './SettingsPanel'

export function App() {
  const { showFish } = useStore()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await api.health()
        setConnected(true)
        await wsManager.connect()
      } catch (error) {
        console.error('Failed to connect to server:', error)
        setConnected(false)
      }
    }

    initializeApp()

    return () => {
      wsManager.close()
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {showFish && <AnimatedFish />}

      <div className="relative z-10">
        <header className="sticky top-0 z-20 backdrop-blur-lg bg-glass-50 border-b border-glass-200 shadow-glass">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent">
                Asclepius
              </h1>
              <p className="text-xs text-gray-400 mt-1">AI Trading Dashboard • Premium Edition</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${connected ? 'bg-green-400' : 'bg-red-400'}`} />
                <span className="text-sm text-gray-300">{connected ? 'Connected' : 'Disconnected'}</span>
              </div>

              <button
                onClick={() => setSettingsOpen(!settingsOpen)}
                className="p-2 hover:bg-glass-200 rounded-lg transition-colors"
              >
                <SettingsIcon size={20} />
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PortfolioWidget />
            <TokenUsageWidget />

            <div className="space-y-6">
              <MusicPlayer />

              <div className="grid grid-cols-1 gap-4">
                <div className="bg-gradient-to-br from-glass-100 via-glass-100 to-glass-50 backdrop-blur-lg border border-glass-200 rounded-2xl p-4 shadow-glass">
                  <h3 className="text-sm font-semibold text-gray-300 mb-3">Quick Stats</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400">Session Duration</span>
                      <span className="text-neon-cyan font-semibold">Live</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400">API Status</span>
                      <span className={connected ? 'text-green-400' : 'text-red-400'}>
                        {connected ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400">Data Refresh</span>
                      <span className="text-neon-purple">5s Interval</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-glass-100 via-glass-100 to-glass-50 backdrop-blur-lg border border-glass-200 rounded-2xl p-4 shadow-glass">
                  <h3 className="text-sm font-semibold text-gray-300 mb-3">Features</h3>
                  <ul className="space-y-2 text-xs text-gray-400">
                    <li>✓ Real-time Portfolio Tracking</li>
                    <li>✓ Live Token Usage Calculation</li>
                    <li>✓ Multi-Model Cost Analysis</li>
                    <li>✓ Responsive Glass UI</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  )
}
