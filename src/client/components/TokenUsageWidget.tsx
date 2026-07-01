import React, { useEffect, useState } from 'react'
import { Zap, Clock } from 'lucide-react'
import { useStore } from '../store/useStore'
import { api, wsManager } from '../api/client'
import { GlassCard } from './GlassCard'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export function TokenUsageWidget() {
  const { sessionId, tokenUsage, currentTokenCost, setCurrentTokenCost, addTokenUsage } = useStore()
  const [stats, setStats] = useState<any>(null)
  const [modelChartData, setModelChartData] = useState<any[]>([])

  useEffect(() => {
    fetchStats()
    const interval = setInterval(fetchStats, 10000)

    wsManager.on('TOKEN_USAGE_UPDATE', (data) => {
      addTokenUsage(data)
      setCurrentTokenCost(data.total_cost)
    })

    return () => {
      clearInterval(interval)
      wsManager.off('TOKEN_USAGE_UPDATE', () => {})
    }
  }, [])

  const fetchStats = async () => {
    try {
      const response = await api.token.stats(sessionId)
      setStats(response.data)

      const chartData = Object.entries(response.data.by_model).map(([model, data]: any) => ({
        model: model.replace('claude-', ''),
        cost: data.total_cost,
        input: Math.round(data.input_tokens / 1000),
      }))
      setModelChartData(chartData)
    } catch (error) {
      console.error('Failed to fetch token stats:', error)
    }
  }

  return (
    <GlassCard className="p-6 col-span-1" glow={currentTokenCost > 0.01}>
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="text-neon-purple" size={20} />
            <h2 className="text-xl font-semibold text-white">Token Usage</h2>
          </div>

          {stats && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs text-gray-400 mb-1">Total Cost</div>
                  <div className="text-2xl font-bold text-neon-cyan">
                    ${stats.total_cost.toFixed(6)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-1">Total Tokens</div>
                  <div className="text-2xl font-bold text-neon-pink">
                    {(stats.total_input_tokens + stats.total_output_tokens).toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-glass-100 p-2 rounded-lg">
                  <div className="text-gray-400">Input Tokens</div>
                  <div className="text-lg font-semibold text-white">
                    {stats.total_input_tokens.toLocaleString()}
                  </div>
                </div>
                <div className="bg-glass-100 p-2 rounded-lg">
                  <div className="text-gray-400">Output Tokens</div>
                  <div className="text-lg font-semibold text-white">
                    {stats.total_output_tokens.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {modelChartData.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-300 mb-3">Cost by Model</h3>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={modelChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="model" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(0,217,255,0.5)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#00D9FF' }}
                />
                <Bar dataKey="cost" fill="#9D4EDD" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className="space-y-2 max-h-32 overflow-y-auto">
          <h3 className="text-sm font-semibold text-gray-300">Recent Activity</h3>
          {tokenUsage.slice(0, 5).map((usage, idx) => (
            <div key={idx} className="flex justify-between items-center text-xs p-2 bg-glass-100 rounded">
              <div>
                <span className="text-neon-purple font-semibold">{usage.model.split('-').pop()}</span>
                <span className="text-gray-400 ml-2">{usage.input_tokens + usage.output_tokens} tokens</span>
              </div>
              <span className="text-neon-cyan font-semibold">${usage.total_cost.toFixed(6)}</span>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  )
}
