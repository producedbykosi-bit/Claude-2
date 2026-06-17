# 💸 AI App Ideas — Buildability & Upkeep Analysis
*Source: "50+ AI App Ideas Making Millions [Starter Story]". Filtered for a solo builder on a near-free budget.*

## How to read this

**Your stack (all have free tiers):** Next.js · Supabase (DB/Auth/Storage/pgvector/cron) · Vercel · Stripe.

**The one near-universal add-on:** an **LLM API key** (OpenAI or Anthropic). It's pay-as-you-go, pennies per use, and **$0 when nobody's using it**. Wherever you see "LLM key" below, that's all that's needed.

**Upkeep tiers — the whole game is here:**
| | Meaning |
|---|---|
| 🟩 **~$0 idle** | Costs nothing to keep alive. AI only costs you *per use* (text = pennies). Gate free usage and it's basically free. **This is your sweet spot.** |
| 🟧 **Pay-per-generation** | Images / audio / video cost **real money every single time** (GPU APIs). Viable *only* if you gate hard and charge per use. Thin margins, abuse risk. |
| 🟥 **Real monthly infra** | Needs email-sending, messaging, or data services that **cost money even at low scale**. |

---

## 🟩 TIER 1 — ~$0 to keep alive (text/logic AI — gate the free usage)
*The closest to "build once, runs for free." All buildable on your exact stack + an LLM key.*

| Idea | What it does | Sheet revenue | How it was built | Upkeep | Beyond your stack |
|---|---|---|---|---|---|
| **Excelformulabot** | Type a request → get the Excel/Sheets formula | **$276K/yr** | Solo · Bubble+OpenAI · FT-job side project | ~$0 (cache repeats) | LLM key |
| **Questgen** | Paste text → auto-generate a quiz | **$25K/yr** | Solo side project · *Next+Supabase+OpenAI+Vercel* | ~$0 | LLM key |
| **FounderPal** | Few answers → full marketing strategy (one-time pay) | **$120K/yr** | 2 ppl · Bubble+Xano+OpenAI · built in 3 weeks | ~$0 | LLM key |
| **BizPlanner.ai** | Generate a business plan (one-time $9.99) | **$12K/yr** | Solo · Next+Node+Mongo | ~$0 | LLM key |
| **My AskAI** | "Support agent" chatbot for SaaS sites | **$300K/yr** | No-code Bubble · 2 weeks · *"built for <$50"* | ~$0 idle | LLM key (uses Supabase **pgvector** ✅) |
| **SiteGPT** | Chatbot trained on a business's website | **$180K/yr** | Remix+Cloudflare · *$10K MRR in <1 month* | ~$0 idle | LLM key (pgvector ✅) |
| **aiCarousels** | Non-designers make LinkedIn/IG carousels | **$60K/yr** | Solo · Outseta+OpenAI · built in 10 days | ~$0 (render client-side) | LLM key |
| **Sitekick** | AI landing-page builder for non-coders | **$110K/yr** | GPT-3 + templates · grew off 1 YouTuber | ~$0 idle | LLM key |
| **nichesss** | Generate blog posts, ads, social copy | **$360K/yr** | Solo · GPT-3 | ~$0 idle | LLM key ⚠️ *commodity now* |
| **AiApply** | Auto-fills job applications + resumes/cover letters | **$300K/yr** | 2 ppl · PHP | ~$0 idle | LLM key ⚠️ *competitive* |
| **Oscar Stories** | Personalized kids' bedtime stories | **$72K/yr** | 2 ppl · React Native+Express+GPT3 | ~$0 (text) | LLM key (+image API optional) |
| **Life Note** | AI journaling / "wisdom" companion | small | Solo · Claude+ChatGPT | ~$0 idle | LLM key |
| **Watchdog** | Auto-moderates community chats | small B2B | Solo · PyTorch/TextBlob | ~$0 (LLM classify) | LLM key |
| **Dimmo** | Directory of software demos (no sales calls) | B2B $399–999/mo | Solo · YouTube-style site | ~$0 (+video storage) | Supabase Storage ✅ |
| **StealthGPT** | "Humanizes" AI-written text | **$186K/yr** | Solo · Next+Vercel+Planetscale | ~$0 idle | LLM key 🚩 *ethics: AI-detection evasion* |
| **Aithor** | AI essay / coursework writer | **$12M/yr** | 2 ppl · OpenAI | ~$0 idle | LLM key 🚩 *ethics: student essays* |

---

## 🟧 TIER 2 — Pay-per-generation (only costs when used — gate hard + charge per use)
*Idle cost is still ~$0, BUT every image/audio/video a user makes costs YOU real money. The PDF's biggest revenues live here — and so does the money-pit risk.*

| Idea | What it does | Sheet revenue | How it was built | Upkeep | Beyond your stack |
|---|---|---|---|---|---|
| **Betterpic** | AI professional headshots | **$240K/yr** | 2 ppl · *Vue+Supabase+Vercel* | $ per image | **Image API** (Replicate/Fal) |
| **BlendAI** | Product photos for e-commerce | **$1.2M/yr** | 3 ppl · Flutter | $ per image | Image API |
| **SnapEdit** | Remove objects/backgrounds from photos | 4M users | Solo · TensorFlow/PyTorch | $ per edit | Image API |
| **Logo Crisp** | AI logo maker (free) | $0 | 2 ppl · Figma+AI | $ per logo | Image API |
| **Ecomtent** | Product listings + lifestyle images | **$100K/yr** | 2 ppl · Webflow | text ¢ + image $ | Image API |
| **BasedLabs** | AI art/video for creators | **$120K/yr** | 2 ppl · Replicate+Vast.ai | $$ per video | Video GPU API ⚠️⚠️ |
| **Neural Frames** | Text → music videos / visuals | **$204K/yr** | Solo · Stable Diffusion | $$ per video | Video GPU API ⚠️⚠️ |
| **Pictory / OneTake / Veed** | Long content → short videos / editing | **$3.9M / $500K / $10.6M** | Teams | $$$ per video + storage | Video infra ⚠️⚠️⚠️ |
| **talknotes** | Voice notes → structured content | **$60K/yr** | Solo · Nuxt | $ per minute (transcription) | **Transcription API** (Whisper) + mobile |
| **Fireflies** | Transcribe & search meetings | **$5.8M/yr** | Team | $$ per meeting + storage | Transcription API + heavy storage ⚠️ |
| **Smartcat** | AI document translation | **$29M/yr** | Team | ¢ per word | Translation/LLM API |
| **Recroo** | Automated AI interviews | small | Solo · Next+Postgres | ¢ per interview | LLM key (+voice API optional) |

---

## 🟥 TIER 3 — Needs real external infrastructure (costs money even at low scale)
*Avoid unless the model justifies it — these have monthly bills baked in regardless of usage.*

| Idea | What it does | Sheet revenue | Upkeep | Beyond your stack |
|---|---|---|---|---|
| **Instantly.ai** | Cold-email outreach at scale | **$2.4M/yr** | Email sending + inbox warmup + lead data | **Email infra** (Resend/SendGrid) + domains + data ⚠️ |
| **Nureply** | AI personalized cold email | **$48K/yr** | Same as above | Email infra ⚠️ |
| **SalesBot** | Lead sourcing + outreach automation | small | Email + contact database | Email infra + lead data ⚠️ |
| **Whautomate** | WhatsApp/IG/Telegram chat automation | small B2B | Per-message fees | **WhatsApp Business / Twilio API** ⚠️ |
| **fyli** | Auto-creates & posts social content | small | LLM + posting | Social platform APIs (X/LinkedIn) |
| **ReplAI** | Chrome extension for AI tweet replies | tiny ($3.5K) | ¢ per reply | Chrome extension + X API |
| **Groundhogg** | CRM + marketing automation (WordPress) | **$300K/yr** | ~$0 for you (users self-host!) | ⚠️ It's a **WordPress plugin** — entirely outside your stack |

---

## 🚫 Not included (not realistic solo / near-free)
Built by big teams, VC money, or enterprise sales — skip for now:
**Superhuman** ($100M, 130 staff) · **Lovable** (huge LLM compute) · **Nektar.ai** ($8M seed) · **Panintelligence** · **Six Atomic** · **Fello** (24 staff) · **Krateo AI** (2-yr build) · **Scheduler AI** (~$1M to build MVP) · **Fleak.ai** (dev infra) · **Document360** (enterprise .NET/Azure) · **Scalenut** (team of 30) · **WildTrack/Theryo** (niche/sensitive ML).

---

## 🧩 Add-ons glossary (what the "beyond your stack" column means)
- **LLM key** — OpenAI or Anthropic API key. Pay-per-token, ~$0 idle. *Basically a default; not a real hurdle.*
- **pgvector** — vector search for "chat with your docs." **Already in Supabase** — no new service. ✅
- **Image API** — Replicate / Fal / fal.ai for image generation. Costs **per image** (≈$0.002–0.05+). The thing to gate.
- **Transcription API** — Whisper / Deepgram for audio→text. Costs **per minute**.
- **Video GPU** — the most expensive; **dollars per video**. Hardest to keep cheap.
- **Email infra** — Resend/SendGrid + domain warmup. Monthly cost + deliverability headaches.
- **WhatsApp/Twilio** — messaging APIs charge **per message**, plus approval processes.

---

## 🎯 The shortlist (if you just want the answer)
Cheapest to run + easiest to clone on your stack, in order:
1. **Excelformulabot** — formula tool, cache-to-$0, huge SEO.
2. **Questgen** — quiz tool, *your exact stack*, "$4K/mo on 5 hrs/mo".
3. **FounderPal / BizPlanner** — one-time-payment generator, zero churn.
4. **My AskAI / SiteGPT** — website chatbot, highest $/customer, uses pgvector you already have.
5. **aiCarousels** — carousel maker, renders free client-side.

Everything in Tier 1 runs for ~$0 with just an LLM key. Tiers 2 and 3 can absolutely make money (some make millions) — they just cost real money to keep running, which is the line you drew.
