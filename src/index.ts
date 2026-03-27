import { PumpAgent } from 'getpumpagent'
import 'dotenv/config'

const WALLET_PUBLIC_KEY = process.env.WALLET_PUBLIC_KEY!
const BUY_AMOUNT = Number(process.env.BUY_AMOUNT_SOL || '0.1') * 1e9
const SOL = 'So11111111111111111111111111111111111111112'
const POLL_INTERVAL = 10_000

const agent = new PumpAgent()
const seen = new Set<string>()

async function scan() {
  const { tokens } = await agent.tokens.new()

  for (const token of tokens) {
    if (seen.has(token.mint)) continue
    seen.add(token.mint)

    console.log(`[NEW] ${token.name} (${token.symbol})`)
    console.log(`      Mint: ${token.mint}`)

    if (token.createdAt) {
      const ts = new Date(token.createdAt).getTime()
      if (!isNaN(ts)) {
        const age = (Date.now() - ts) / 1000
        console.log(`      Age: ${Math.round(age)}s`)
      }
    }

    console.log()

    // Uncomment to go live:
    // const tx = await agent.swap({
    //   inputMint: SOL,
    //   outputMint: token.mint,
    //   amount: BUY_AMOUNT,
    //   userWallet: WALLET_PUBLIC_KEY,
    //   jito: true,
    //   priorityLevel: 'medium'
    // })
    // Sign and submit tx with your wallet
  }
}

console.log('Sniper bot started')
console.log(`Polling every ${POLL_INTERVAL / 1000}s`)
console.log()

setInterval(scan, POLL_INTERVAL)
scan()
