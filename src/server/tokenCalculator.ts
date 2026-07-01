import { all, get, run } from './db'

export interface ModelPricing {
  model_name: string
  input_cost_per_1k: number
  output_cost_per_1k: number
}

export interface TokenUsage {
  model: string
  input_tokens: number
  output_tokens: number
  total_cost: number
  timestamp: string
}

const DEFAULT_PRICING: Record<string, ModelPricing> = {
  'claude-opus-4': {
    model_name: 'claude-opus-4',
    input_cost_per_1k: 15,
    output_cost_per_1k: 75,
  },
  'claude-sonnet-5': {
    model_name: 'claude-sonnet-5',
    input_cost_per_1k: 3,
    output_cost_per_1k: 15,
  },
  'claude-haiku-4': {
    model_name: 'claude-haiku-4',
    input_cost_per_1k: 0.8,
    output_cost_per_1k: 4,
  },
}

async function initializePricing() {
  for (const [modelName, pricing] of Object.entries(DEFAULT_PRICING)) {
    try {
      await run(
        `INSERT OR REPLACE INTO model_pricing (model_name, input_cost_per_1k, output_cost_per_1k)
         VALUES (?, ?, ?)`,
        [modelName, pricing.input_cost_per_1k, pricing.output_cost_per_1k]
      )
    } catch (err) {
      console.error(`Failed to initialize pricing for ${modelName}:`, err)
    }
  }
}

async function getModelPricing(model: string): Promise<ModelPricing | null> {
  const pricing = await get<ModelPricing>(
    'SELECT * FROM model_pricing WHERE model_name = ?',
    [model]
  )
  return pricing || null
}

function calculateCost(inputTokens: number, outputTokens: number, pricing: ModelPricing): number {
  const inputCost = (inputTokens / 1000) * pricing.input_cost_per_1k
  const outputCost = (outputTokens / 1000) * pricing.output_cost_per_1k
  return parseFloat((inputCost + outputCost).toFixed(6))
}

async function recordTokenUsage(
  model: string,
  inputTokens: number,
  outputTokens: number,
  sessionId?: string
): Promise<TokenUsage> {
  const pricing = await getModelPricing(model)
  if (!pricing) throw new Error(`Pricing not found for model: ${model}`)

  const totalCost = calculateCost(inputTokens, outputTokens, pricing)

  await run(
    `INSERT INTO token_usage (model, input_tokens, output_tokens, total_cost, session_id)
     VALUES (?, ?, ?, ?, ?)`,
    [model, inputTokens, outputTokens, totalCost, sessionId || null]
  )

  return {
    model,
    input_tokens: inputTokens,
    output_tokens: outputTokens,
    total_cost: totalCost,
    timestamp: new Date().toISOString(),
  }
}

async function getUsageStats(sessionId?: string) {
  let query = 'SELECT * FROM token_usage WHERE 1=1'
  const params: any[] = []

  if (sessionId) {
    query += ' AND session_id = ?'
    params.push(sessionId)
  }

  query += ' ORDER BY timestamp DESC'

  const usage = await all<any>(query, params)

  const stats = {
    total_input_tokens: 0,
    total_output_tokens: 0,
    total_cost: 0,
    by_model: {} as Record<string, any>,
    usage_timeline: usage,
  }

  for (const record of usage) {
    stats.total_input_tokens += record.input_tokens
    stats.total_output_tokens += record.output_tokens
    stats.total_cost += record.total_cost

    if (!stats.by_model[record.model]) {
      stats.by_model[record.model] = {
        input_tokens: 0,
        output_tokens: 0,
        total_cost: 0,
      }
    }

    stats.by_model[record.model].input_tokens += record.input_tokens
    stats.by_model[record.model].output_tokens += record.output_tokens
    stats.by_model[record.model].total_cost += record.total_cost
  }

  return stats
}

export const TokenCalculator = {
  initializePricing,
  getModelPricing,
  calculateCost,
  recordTokenUsage,
  getUsageStats,
}
