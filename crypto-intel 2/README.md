# Crypto Client Intelligence Dashboard

A live intelligence briefing tool for Acceleration Partners' crypto client portfolio: Coinbase, Kraken, Crypto.com, OKX and NinjaTrader.

Each refresh pulls real-time signals via web search and filters them for affiliate programme relevance.

---

## Deploy in 5 steps

### 1. Create a GitHub repository

- Go to [github.com](https://github.com) and sign in (or create a free account)
- Click **New repository**
- Name it `crypto-intel` (or anything you like)
- Set it to **Public** or **Private** — either works
- Click **Create repository**
- Upload these three files:
  - `index.html`
  - `netlify.toml`
  - `netlify/functions/search.js` (keep the folder structure)

### 2. Connect to Netlify

- Go to [netlify.com](https://netlify.com) and sign in (free account, or sign in with GitHub)
- Click **Add new site → Import an existing project**
- Choose **GitHub** and select your `crypto-intel` repo
- Build settings: leave everything blank (no build command needed)
- Click **Deploy site**

### 3. Add your Anthropic API key

- In Netlify, go to **Site configuration → Environment variables**
- Click **Add a variable**
- Key: `ANTHROPIC_API_KEY`
- Value: your Anthropic API key (from [console.anthropic.com](https://console.anthropic.com))
- Click **Save**

### 4. Redeploy

- Go to **Deploys** in Netlify and click **Trigger deploy → Deploy site**
- Wait ~30 seconds

### 5. Share your URL

- Netlify gives you a URL like `https://crypto-intel-ap.netlify.app`
- You can customise the subdomain under **Site configuration → Domain management**
- Share the link — anyone can visit and click **Refresh briefing**

---

## How it works

- `index.html` — the full dashboard UI
- `netlify/functions/search.js` — serverless function that calls the Anthropic API with web search enabled
- `netlify.toml` — routing config that connects the frontend to the function

Each refresh runs a live web search across all five clients and returns structured intelligence cards filtered for AP relevance. Takes 20–30 seconds per refresh.

---

## Cost

The Anthropic API call uses approximately 2,000–4,000 output tokens per refresh. At current Sonnet 4.6 pricing this is well under $0.10 per refresh. Netlify's free tier supports 125,000 function invocations per month — far more than needed for weekly use.
