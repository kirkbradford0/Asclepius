# Asclepius 🏥

**Premium AI Trading Dashboard with Real-time Token Usage Tracking**

An elegant, modular dashboard for traders using AI-powered tools. Asclepius combines live portfolio tracking with real-time token usage calculation across multiple Claude models, all wrapped in a stunning Liquid Glass aesthetic.

## ✨ Features

### 📊 Real-time Portfolio Tracking
- Live stock portfolio display with current prices
- Gain/loss calculations and percentage tracking
- Interactive portfolio chart with historical price data
- Multi-stock support with individual performance metrics

### 🧮 Token Usage Calculator
- Real-time token tracking across Claude models
- Cost estimation based on actual model pricing
- Input/output token separation
- Cost breakdown by model
- Session-based usage history

### 🎨 Premium UI Design
- **Liquid Glass Aesthetic**: Modern glassmorphism effects
- **Neon Color Palette**: Cyan, purple, and pink accents
- **Responsive Layout**: Works on desktop and mobile
- **Smooth Animations**: Animated fish and floating particles
- **Dark Mode Optimized**: Eye-friendly interface

### 🎵 Ambient Features
- Integrated music player with volume control
- Toggleable animated fish background
- Customizable theme settings
- Real-time WebSocket updates

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd Asclepius

# Install dependencies
npm install

# Create data directory
mkdir -p data
```

### Development

```bash
# Start both server and client in development mode
npm run dev

# In separate terminals:
npm run dev:server  # Port 3001
npm run dev:client  # Port 3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build the client
npm run build

# Build the server
npm run build:server

# Start production server
node dist/index.js
```

## 📁 Architecture

```
Asclepius/
├── src/
│   ├── client/
│   │   ├── components/
│   │   │   ├── App.tsx                 # Main application component
│   │   │   ├── PortfolioWidget.tsx     # Portfolio display & charts
│   │   │   ├── TokenUsageWidget.tsx    # Token tracking & cost analysis
│   │   │   ├── AnimatedFish.tsx        # Animated background elements
│   │   │   ├── MusicPlayer.tsx         # Audio player component
│   │   │   ├── SettingsPanel.tsx       # Settings & configuration
│   │   │   └── GlassCard.tsx           # Reusable glass effect card
│   │   ├── store/
│   │   │   └── useStore.ts             # Zustand state management
│   │   ├── api/
│   │   │   └── client.ts               # API & WebSocket client
│   │   ├── main.tsx                    # React entry point
│   │   └── index.css                   # Global styles & tailwind
│   └── server/
│       ├── index.ts                    # Express server & routes
│       ├── db.ts                       # SQLite database setup
│       └── tokenCalculator.ts          # Token tracking logic
├── public/                             # Static assets
├── index.html                          # HTML template
├── vite.config.ts                      # Vite configuration
├── tailwind.config.js                  # Tailwind CSS config
├── tsconfig.json                       # TypeScript config
└── package.json                        # Project dependencies
```

## 🔌 API Endpoints

### Health & Status
- `GET /api/health` - Server health check

### Token Tracking
- `POST /api/token/track` - Record token usage
  ```json
  { "model": "claude-opus-4", "inputTokens": 100, "outputTokens": 50, "sessionId": "..." }
  ```
- `GET /api/token/stats` - Get usage statistics
  ```json
  { "sessionId": "..." }
  ```

### Portfolio Management
- `GET /api/portfolio` - Get current portfolio
- `POST /api/portfolio/update-price` - Update stock price
  ```json
  { "symbol": "AAPL", "price": 175.50 }
  ```

### Model Pricing
- `GET /api/models/pricing` - Get model pricing information

## 💰 Model Pricing

Default pricing (in USD per 1k tokens):

| Model | Input | Output |
|-------|-------|--------|
| claude-opus-4 | $0.015 | $0.075 |
| claude-sonnet-5 | $0.003 | $0.015 |
| claude-haiku-4 | $0.0008 | $0.004 |

Pricing is configurable via database and updates in real-time.

## 🎯 Core Components

### GlassCard
Reusable component providing the signature glass effect:
```tsx
<GlassCard glow={isPositive}>
  <div>Content goes here</div>
</GlassCard>
```

### Portfolio Widget
- Displays current portfolio value
- Shows interactive chart of value over time
- Individual stock performance cards
- Real-time price updates via WebSocket

### Token Usage Widget
- Real-time cost tracking
- Model-by-model breakdown
- Input/output token separation
- Recent activity log

### Settings Panel
- Theme selection (dark/light)
- Toggle animated fish
- Session information
- System status

## 🔐 WebSocket Events

Real-time updates via WebSocket connection:

```
TOKEN_USAGE_UPDATE  - New token usage recorded
PORTFOLIO_UPDATE    - Portfolio prices changed
PRICE_UPDATE        - Individual stock price update
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` for the neon color palette:
```javascript
colors: {
  neon: {
    cyan: '#00D9FF',
    purple: '#9D4EDD',
    pink: '#FF006E',
  }
}
```

### Theme
- Modify `index.css` for global styles
- Component styles use Tailwind utilities
- Glass effect colors in config

### Animation
- Fish speed: Adjust `duration` prop in `AnimatedFish.tsx`
- Transition timing: Edit Tailwind `animation` config

## 📦 Technologies

**Frontend:**
- React 18
- TypeScript
- Tailwind CSS
- Zustand (state management)
- Recharts (charting)
- Lucide Icons
- Vite (build tool)

**Backend:**
- Express.js
- WebSocket (ws)
- SQLite3
- TypeScript

## 🚀 Production Deployment

### Environment Variables
```bash
PORT=3001
NODE_ENV=production
```

### Database Setup
```bash
# Migrations run automatically on startup
mkdir -p data
```

### Recommended Setup
1. Build: `npm run build && npm run build:server`
2. Use reverse proxy (nginx) for SSL
3. Run with process manager (PM2)
4. Monitor with logging solution

## 📝 License

Proprietary - Built for individual traders and teams

## 🤝 Support

For issues or feature requests, please open a GitHub issue.

---

**Built with ❤️ for AI traders everywhere** 
