import { NextResponse } from 'next/server';
import { getAdminSupabase } from '@/lib/supabase';
import { getServerSupabase } from '@/lib/supabase-server';

export async function GET() {
  const supabase = await getServerSupabase();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const admin = getAdminSupabase();
  const { data: conversations, error } = await admin
    .from('conversations')
    .select('id,title,created_at')
    .eq('user_id', data.user.id)
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ conversations });
}
