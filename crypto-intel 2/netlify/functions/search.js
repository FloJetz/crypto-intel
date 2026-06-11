exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
  if (!ANTHROPIC_API_KEY) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "ANTHROPIC_API_KEY not configured in Netlify environment variables." }),
    };
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  const SYSTEM = `You are an intelligence analyst for Acceleration Partners (AP), a global affiliate marketing agency. AP manages performance affiliate programs for five crypto clients: Coinbase, Kraken, Crypto.com, OKX, and NinjaTrader.

Return a JSON array only — no markdown, no preamble, no backticks. Each element must have exactly these fields:
- client: string (must be one of: Coinbase, Kraken, Crypto.com, OKX, NinjaTrader)
- headline: string (12–16 words, factual, no hype)
- summary: string (2–3 sentences: what happened + why it specifically matters for AP managing their affiliate program)
- category: one of exactly: News, Financial, Product, Regulatory, Restructuring, Marketing
- date: string (e.g. "June 2026" or "May 2026")
- high_relevance: boolean (true only if it directly affects AP's revenue, contract, or strategic position)

Aim for 3–5 signals per client. Use web search to find real, recent developments from the last 4–6 weeks.`;

  const USER = `Today is ${dateStr}. Search for the most recent and relevant intelligence on these five crypto companies for an affiliate marketing agency: Coinbase, Kraken, Crypto.com, OKX, NinjaTrader.

Focus on:
- Major news and press releases
- Financial results, earnings, or budget changes
- Product launches or roadmap updates
- Regulatory or legal developments
- Layoffs, restructuring, or leadership changes
- Marketing, sponsorship or partnership moves

For each item, explain in the summary how it may impact an affiliate program managed by an external agency (AP) — revenue risk, growth opportunity, cost pressure, relationship risk, etc.

Return ONLY a JSON array. No markdown. No explanation outside the JSON.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 4000,
        tools: [{ type: "web_search_20250305", name: "web_search" }],
        system: SYSTEM,
        messages: [{ role: "user", content: USER }],
      }),
    });

    const data = await response.json();

    if (data.error) {
      return { statusCode: 500, body: JSON.stringify({ error: data.error.message }) };
    }

    let jsonText = data.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("");

    jsonText = jsonText.replace(/```json|```/g, "").trim();
    const start = jsonText.indexOf("[");
    const end = jsonText.lastIndexOf("]");
    if (start === -1 || end === -1) throw new Error("No JSON array in response");
    jsonText = jsonText.slice(start, end + 1);

    const parsed = JSON.parse(jsonText);

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ signals: parsed, date: dateStr }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
