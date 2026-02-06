# NEAR Intents Swap Frontend

A simple, no-frills frontend for performing cross-chain token swaps using NEAR Intents and the 1Click API.

## 🎯 What This Does

- Connect your NEAR wallet
- Select tokens to swap from/to
- Get a quote with pricing and deposit address
- Execute cross-chain swaps automatically
- Track swap status in real-time

## 🚀 Quick Start

### Option 1: Open Directly
1. Open `index.html` in your browser
2. No build required — it's a single-page app

### Option 2: Run with Local Server (Recommended)
```bash
cd near-intents-swap
npx serve .
```
Then open `http://localhost:3000`

## 📋 How It Works

1. **Get Supported Tokens** → Fetch all assets available across chains
2. **Get Quote** → Enter amount, select tokens, get pricing + deposit address
3. **Deposit** → Send tokens to the deposit address
4. **Track** → Monitor swap status until completion

## 🔧 API Endpoints Used

- `GET /v0/tokens` — List all supported tokens
- `POST /v0/quote` — Get swap quote (dry run first, then actual)
- `POST /v0/deposit/submit` — Notify of deposit (optional)
- `GET /v0/status` — Check swap status

## ⚠️ Notes

- **Mainnet only** — NEAR Intents has no testnet deployment currently
- **Optional JWT** — Get one for 0.1% lower fees (see: https://docs.google.com/forms/d/e/1FAIpQLSdrSrqSkKOMb_a8XhwF0f7N5xZ0Y5CYgyzxiAuoC2g4a2N68g/viewform)
- **Refund protection** — Failed swaps automatically refund to your address

## 🔗 Resources

- NEAR Intents Docs: https://docs.near-intents.org
- 1Click API: https://docs.near-intents.org/near-intents/integration/distribution-channels/1click-api
- Example Repo: https://github.com/near-examples/near-intents-examples

## 📁 Files

- `index.html` — Main application
- `app.js` — Swap logic and API calls
- `styles.css` — Simple styling
- `package.json` — Dependencies (serve for local dev)

---

Built with vanilla JS — no framework needed. Simple, fast, NEAR. 🐱⚡