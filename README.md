# Open SaaS, AI Voice & Cloud Pricing Dataset (2026)

Machine-readable, live-verified pricing tiers, overage rates, and billing rules for modern automation, AI voice agent, and cloud/PaaS platforms.

Powered by and continuously synced with **[BillMyStack](https://billmystack.com/)** — free, zero-cookie interactive pricing calculators.

- **Last Verified:** 23 Dec 2026
- **Currency:** USD (official list prices excluding VAT/sales tax)
- **Dataset:** [`pricing-2026.json`](./pricing-2026.json)
- **License:** MIT

---

## 1. Workflow Automation (Verified Dec 2026)

| Provider | Billing Unit | Entry Paid Tier (Annual) | 50k Tasks / 10k Runs (Annual) | Official Pricing |
| :--- | :--- | :--- | :--- | :--- |
| **Make.com** | Credits (1/module incl. trigger) | $10.59/mo (10k credits) | $63.59/mo (Core 80k) | [make.com/en/pricing](https://www.make.com/en/pricing) |
| **Zapier** | Tasks (1/action step) | $19.99/mo (750 tasks) | $289.00/mo (Pro 50k) | [zapier.com/pricing](https://zapier.com/pricing) |
| **n8n Cloud** | Full workflow executions | $20.00/mo (2.5k execs) | $50.00/mo (Pro 10k) | [n8n.io/pricing](https://n8n.io/pricing/) |
| **n8n Self-Hosted (Hostinger KVM)** | Fixed VPS (unlimited runs) | $6.49/mo (KVM 1, 4GB) | $6.49/mo (KVM 1) | [hostinger.com/vps-hosting](https://www.hostinger.com/vps-hosting) |

Interactive calculator: [Make vs Zapier vs n8n Calculator](https://billmystack.com/calculators/automation/)

---

## 2. AI Voice & Agents (Verified Dec 2026)

| Provider | Billing Unit | Typical Rate | 1,000 Balanced Mins/Mo | Official Pricing |
| :--- | :--- | :--- | :--- | :--- |
| **Retell AI** | All-in per minute ($0 base) | $0.105–$0.326/min | $134.00/mo | [retellai.com/pricing](https://www.retellai.com/pricing) |
| **Vapi** | $0.05/min + STT/TTS/LLM/SIP | ~$0.107–$0.157/min all-in | ~$124.00/mo | [vapi.ai/pricing](https://vapi.ai/pricing) |
| **ElevenLabs** | Monthly credit bundles | ~500–1,000 credits/min | $249.17/mo (Scale) or $82.50/mo (Pro @ 900m) | [elevenlabs.io/pricing](https://elevenlabs.io/pricing) |
| **Botpress** | Per conversation | $150/mo (250 convos, $0.65 extra) | $150.00/mo (250 × 4m calls) | [botpress.com/pricing](https://botpress.com/pricing) |

Interactive calculator: [AI Voice & Agent Pricing Calculator](https://billmystack.com/calculators/ai-voice-agents/)

---

## 3. Cloud & PaaS Hosting (Verified Dec 2026)

| Provider | Billing Model | 4 GB RAM / 2 vCPU Base | Bandwidth Overage | Official Pricing |
| :--- | :--- | :--- | :--- | :--- |
| **DigitalOcean** | Fixed Droplet (per-sec) | $24/mo (4 TB incl.) | $0.01/GB | [digitalocean.com/pricing/droplets](https://www.digitalocean.com/pricing/droplets) |
| **Cloudways Managed** | Managed cloud server | $30/mo (4 TB incl.) | $0.02/GB | [cloudways.com/en/pricing.php](https://www.cloudways.com/en/pricing.php) |
| **Railway** | Usage-based (RAM/vCPU/egress) | $10/GB-mo + $20/vCPU-mo | $0.05/GB | [railway.com/pricing](https://railway.com/pricing) |
| **Render (Aug 2026)** | Workspace + fixed instance | $25 Pro + $85 instance (25 GB incl.) | $0.15/GB | [render.com/pricing](https://render.com/pricing) |

Interactive calculator: [Cloud & PaaS Hosting Calculator](https://billmystack.com/calculators/cloud-hosting/)

---

## Weekly Automated Source Verification

Run the built-in URL & pricing-drift check script (Node 18+):

```bash
node scripts/verify-sources.mjs
```

PRs correcting vendor price changes are welcome — please include the official vendor pricing URL and date verified.
