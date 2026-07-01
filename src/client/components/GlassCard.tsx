import React from 'react'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  glow?: boolean
}

export function GlassCard({ children, className = '', glow = false }: GlassCardProps) {
  return (
    <div
      className={`
        rounded-2xl
        bg-gradient-to-br from-glass-100 via-glass-100 to-glass-50
        backdrop-blur-lg
        border border-glass-200
        shadow-glass
        transition-all duration-300 hover:shadow-glass-lg hover:border-glass-300
        ${glow ? 'shadow-glow' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
