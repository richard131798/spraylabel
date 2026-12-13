# SprayLabel

Create OSHA 29 CFR 1910.1200 GHS spray bottle labels & NFPA 704 fire diamonds. 30+ workplace chemicals, 300 DPI Avery & thermal PDF export.

**Live Web App:** [https://spraylabel.com/](https://spraylabel.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://spraylabel.com/mcp` (server card: `https://spraylabel.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://spraylabel.com/
