import React, { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { useStore } from '../store/useStore'
import { api } from '../api/client'
import { GlassCard } from './GlassCard'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export function PortfolioWidget() {
  const { portfolio, portfolioSummary, setPortfolio } = useStore()
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    fetchPortfolio()
    const interval = setInterval(fetchPortfolio, 5000)
    return () => clearInterval(interval)
  }, [])

  const fetchPortfolio = async () => {
    try {
      const response = await api.portfolio.get()
      setPortfolio(response.data.stocks, response.data.summary)

      setChartData(prev => [
        ...prev,
        {
          time: new Date().toLocaleTimeString(),
          value: response.data.summary.total_value,
        },
      ].slice(-20))
    } catch (error) {
      console.error('Failed to fetch portfolio:', error)
    }
  }

  if (!portfolioSummary) {
    return <GlassCard className="p-6">Loading portfolio...</GlassCard>
  }

  const isPositive = portfolioSummary.gain_loss >= 0

  return (
    <GlassCard className="p-6 col-span-1 md:col-span-2" glow={isPositive}>
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">Portfolio</h2>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-neon-cyan">
                ${portfolioSummary.total_value.toFixed(2)}
              </div>
              <div className={`flex items-center gap-2 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {isPositive ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
                <span>
                  ${Math.abs(portfolioSummary.total_gain_loss).toFixed(2)} (
                  {portfolioSummary.gain_loss_percent.toFixed(2)}%)
                </span>
              </div>
            </div>
          </div>
        </div>

        {chartData.length > 1 && (
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" tick={{ fill: 'rgba(255,255,255,0.6)' }} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.6)' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid rgba(0,217,255,0.5)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#00D9FF' }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#00D9FF"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        )}

        <div className="grid grid-cols-3 gap-3">
          {portfolio.map(stock => (
            <GlassCard key={stock.symbol} className="p-3">
              <div className="space-y-2">
                <div className="font-semibold text-white text-sm">{stock.symbol}</div>
                <div className="text-xs text-gray-300">
                  {stock.quantity} @ ${stock.current_price.toFixed(2)}
                </div>
                <div className={`text-sm font-semibold ${stock.gain_loss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  ${stock.total_value.toFixed(2)}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </GlassCard>
  )
}
