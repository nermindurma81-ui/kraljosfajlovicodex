# OpenClaw OS

Next.js 14 + Tailwind AI platform with:

- Groq-first AI gateway with GitHub Models failover.
- Token rotation from Supabase `ai_tokens` plus 24h reactivation.
- GitHub Brain sync from private repo `nermindurma81-ui/Kralj-backup-master`.
- Supabase Auth (Google), chat history persistence, usage limiting.
- Telegram webhook endpoint for live channel replies.

## Environment Variables

Set these in `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GROQ_API_KEY` (optional bootstrap token)
- `GITHUB_MODELS_API_KEY` (optional bootstrap token)
- `GITHUB_BRAIN_TOKEN`
- `TELEGRAM_BOT_TOKEN`

## Run

```bash
npm install
npm run dev
```

## Supabase SQL

Run `supabase/schema.sql` in Supabase SQL Editor.
