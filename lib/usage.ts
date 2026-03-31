import { getAdminSupabase } from '@/lib/supabase';

const OWNER_EMAIL = 'nermindurma81@gmail.com';
const LIMIT_PER_DAY = 100;

export async function enforceUsageLimit(userId: string, email: string) {
  if (email === OWNER_EMAIL) return;

  const supabase = getAdminSupabase();
  const today = new Date().toISOString().slice(0, 10);
  const { data } = await supabase.from('usage_control').select('*').eq('user_id', userId).maybeSingle();

  if (!data) {
    await supabase.from('usage_control').insert({ user_id: userId, count: 1, last_at: new Date().toISOString() });
    return;
  }

  const lastDate = new Date(data.last_at).toISOString().slice(0, 10);
  const count = lastDate === today ? data.count + 1 : 1;
  if (count > LIMIT_PER_DAY) {
    throw new Error('Daily limit reached (100 messages/day).');
  }

  await supabase.from('usage_control').update({ count, last_at: new Date().toISOString() }).eq('user_id', userId);
}
