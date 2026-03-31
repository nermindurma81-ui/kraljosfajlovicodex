const required = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'GROQ_API_KEY',
  'GITHUB_MODELS_API_KEY',
  'GITHUB_BRAIN_TOKEN',
  'TELEGRAM_BOT_TOKEN'
] as const;

export function validateEnv() {
  for (const key of required) {
    if (!process.env[key]) {
      throw new Error(`Missing environment variable: ${key}`);
    }
  }
}
