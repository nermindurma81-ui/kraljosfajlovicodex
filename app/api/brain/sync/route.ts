import { NextResponse } from 'next/server';
import { syncBrain } from '@/lib/brain-sync';
import { getServerSupabase } from '@/lib/supabase-server';

export async function POST() {
  const supabase = await getServerSupabase();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await syncBrain(data.user.id);
  return NextResponse.json({ ok: true });
}
