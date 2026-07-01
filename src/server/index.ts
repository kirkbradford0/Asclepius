import express from 'express'
import cors from 'cors'
import { WebSocketServer } from 'ws'
import { createServer } from 'http'
import { initDatabase } from './db'
import { TokenCalculator } from './tokenCalculator'

const app = express()
const httpServer = createServer(app)
const wss = new WebSocketServer({ server: httpServer })

const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

let mockPortfolio = [
  { symbol: 'AAPL', quantity: 10, purchase_price: 150, current_price: 175 },
  { symbol: 'MSFT', quantity: 5, purchase_price: 300, current_price: 380 },
  { symbol: 'GOOGL', quantity: 3, purchase_price: 2800, current_price: 3100 },
]

let sessionTokenUsage = new Map<string, any>()

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/token/track', async (req, res) => {
  try {
    const { model, inputTokens, outputTokens, sessionId } = req.body
    const usage = await TokenCalculator.recordTokenUsage(model, inputTokens, outputTokens, sessionId)

    if (sessionId) {
      if (!sessionTokenUsage.has(sessionId)) {
        sessionTokenUsage.set(sessionId, { total_cost: 0, models: {} })
      }
      const session = sessionTokenUsage.get(sessionId)
      session.total_cost += usage.total_cost
      if (!session.models[model]) session.models[model] = 0
      session.models[model] += usage.total_cost
    }

    broadcast({ type: 'TOKEN_USAGE_UPDATE', data: usage })
    res.json(usage)
  } catch (error) {
    res.status(400).json({ error: String(error) })
  }
})

app.get('/api/token/stats', async (req, res) => {
  try {
    const { sessionId } = req.query
    const stats = await TokenCalculator.getUsageStats(sessionId as string | undefined)
    res.json(stats)
  } catch (error) {
    res.status(400).json({ error: String(error) })
  }
})

app.get('/api/portfolio', (req, res) => {
  const portfolio = mockPortfolio.map(stock => ({
    ...stock,
    total_value: stock.quantity * stock.current_price,
    gain_loss: (stock.current_price - stock.purchase_price) * stock.quantity,
    gain_loss_percent: ((stock.current_price - stock.purchase_price) / stock.purchase_price) * 100,
  }))

  const totalValue = portfolio.reduce((sum, stock) => sum + stock.total_value, 0)
  const totalInvested = portfolio.reduce((sum, stock) => sum + stock.quantity * stock.purchase_price, 0)
  const totalGainLoss = totalValue - totalInvested

  res.json({
    stocks: portfolio,
    summary: {
      total_value: totalValue,
      total_invested: totalInvested,
      total_gain_loss: totalGainLoss,
      gain_loss_percent: (totalGainLoss / totalInvested) * 100,
    },
  })
})

app.post('/api/portfolio/update-price', (req, res) => {
  const { symbol, price } = req.body
  const stock = mockPortfolio.find(s => s.symbol === symbol)
  if (stock) {
    stock.current_price = price
    broadcast({ type: 'PRICE_UPDATE', data: { symbol, price } })
    res.json({ success: true })
  } else {
    res.status(404).json({ error: 'Stock not found' })
  }
})

app.get('/api/models/pricing', async (req, res) => {
  try {
    const pricing = await TokenCalculator.getModelPricing('claude-opus-4')
    res.json(pricing)
  } catch (error) {
    res.status(400).json({ error: String(error) })
  }
})

wss.on('connection', (ws) => {
  console.log('New WebSocket connection')

  ws.on('message', (message: string) => {
    try {
      const data = JSON.parse(message)
      if (data.type === 'PING') {
        ws.send(JSON.stringify({ type: 'PONG' }))
      }
    } catch (error) {
      console.error('WebSocket message error:', error)
    }
  })

  ws.on('close', () => {
    console.log('WebSocket connection closed')
  })
})

function broadcast(message: any) {
  const json = JSON.stringify(message)
  wss.clients.forEach(client => {
    if (client.readyState === 1) {
      client.send(json)
    }
  })
}

async function start() {
  try {
    await initDatabase()
    await TokenCalculator.initializePricing()

    httpServer.listen(PORT, () => {
      console.log(`🏥 Asclepius server running on http://localhost:${PORT}`)
    })

    setInterval(() => {
      mockPortfolio.forEach(stock => {
        const change = (Math.random() - 0.5) * stock.current_price * 0.02
        stock.current_price = Math.max(stock.current_price + change, 1)
      })

      broadcast({
        type: 'PORTFOLIO_UPDATE',
        data: mockPortfolio,
      })
    }, 5000)
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

start()

export { app, wss, broadcast }
