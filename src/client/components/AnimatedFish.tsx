import React from 'react'

interface Fish {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
}

export function AnimatedFish() {
  const fish: Fish[] = [
    { id: 1, x: 20, y: 30, size: 40, duration: 25, delay: 0 },
    { id: 2, x: 70, y: 60, size: 35, duration: 30, delay: 3 },
    { id: 3, x: 50, y: 45, size: 30, duration: 28, delay: 6 },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden opacity-30 pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 1000 600" preserveAspectRatio="none">
        <defs>
          <style>{`
            @keyframes swim {
              0%, 100% { transform: translateX(0) translateY(0); }
              50% { transform: translateX(150px) translateY(30px); }
            }
            @keyframes tailWag {
              0%, 100% { transform: scaleX(1); }
              50% { transform: scaleX(-1); }
            }
            .fish-body {
              animation: tailWag 0.8s ease-in-out infinite;
            }
          `}</style>
        </defs>

        {fish.map(f => (
          <g
            key={f.id}
            className="fish"
            style={{
              animation: `swim ${f.duration}s ease-in-out infinite`,
              animationDelay: `${f.delay}s`,
            }}
          >
            <g
              className="fish-body"
              style={{
                transformOrigin: `${f.x}% ${f.y}%`,
              }}
            >
              <ellipse
                cx={`${f.x}%`}
                cy={`${f.y}%`}
                rx={f.size / 2}
                ry={f.size / 3}
                fill="#00D9FF"
                opacity="0.6"
              />
              <circle
                cx={`${f.x - f.size * 0.25}%`}
                cy={`${f.y - f.size * 0.15}%`}
                r={f.size / 8}
                fill="#00D9FF"
              />
              <polygon
                points={`${f.x + f.size * 0.3}%,${f.y}% ${f.x + f.size * 0.5}%,${f.y - f.size * 0.2}% ${f.x + f.size * 0.5}%,${f.y + f.size * 0.2}%`}
                fill="#9D4EDD"
                opacity="0.7"
              />
              <circle
                cx={`${f.x - f.size * 0.15}%`}
                cy={`${f.y - f.size * 0.1}%`}
                r={f.size / 16}
                fill="#FF006E"
              />
            </g>
          </g>
        ))}

        <g opacity="0.2">
          {[...Array(15)].map((_, i) => (
            <circle
              key={`bubble-${i}`}
              cx={`${10 + Math.random() * 80}%`}
              cy={`${Math.random() * 100}%`}
              r={Math.random() * 3 + 1}
              fill="none"
              stroke="#00D9FF"
              strokeWidth="0.5"
              style={{
                animation: `float ${Math.random() * 4 + 3}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
