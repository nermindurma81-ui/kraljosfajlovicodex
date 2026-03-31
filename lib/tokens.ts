import { getAdminSupabase } from '@/lib/supabase';

type Provider = 'groq' | 'github_models';

type TokenRow = {
  id: string;
  provider: Provider;
  token: string;
  is_active: boolean;
  limited_at: string | null;
};

export async function getActiveToken(provider: Provider): Promise<TokenRow> {
  const supabase = getAdminSupabase();
  const reactivationThreshold = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  await supabase
    .from('ai_tokens')
    .update({ is_active: true, limited_at: null })
    .eq('provider', provider)
    .eq('is_active', false)
    .lt('limited_at', reactivationThreshold);

  const { data, error } = await supabase
    .from('ai_tokens')
    .select('id,provider,token,is_active,limited_at')
    .eq('provider', provider)
    .eq('is_active', true)
    .order('last_used', { ascending: true })
    .limit(1)
    .single();

  if (error || !data) throw new Error(`No active token for ${provider}`);

  await supabase.from('ai_tokens').update({ last_used: new Date().toISOString() }).eq('id', data.id);
  return data as TokenRow;
}

export async function markLimited(tokenId: string) {
  const supabase = getAdminSupabase();
  await supabase
    .from('ai_tokens')
    .update({ is_active: false, limited_at: new Date().toISOString() })
    .eq('id', tokenId);
}
