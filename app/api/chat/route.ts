import { NextRequest, NextResponse } from 'next/server';
import { completeWithFailover } from '@/lib/gateway';
import { enforceUsageLimit } from '@/lib/usage';
import { getAdminSupabase } from '@/lib/supabase';
import { getServerSupabase } from '@/lib/supabase-server';

export async function POST(req: NextRequest) {
  const supabase = await getServerSupabase();
  const { data: auth } = await supabase.auth.getUser();
  const user = auth.user;

  if (!user?.id || !user.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { message, conversationId } = await req.json();
  await enforceUsageLimit(user.id, user.email);

  const admin = getAdminSupabase();
  let convoId = conversationId as string | undefined;

  if (!convoId) {
    const { data: conversation, error } = await admin
      .from('conversations')
      .insert({ user_id: user.id, title: message.slice(0, 40) })
      .select('id')
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    convoId = conversation.id;
  }

  await admin.from('chat_messages').insert({ conversation_id: convoId, role: 'user', content: message });

  const reply = await completeWithFailover([
    { role: 'system', content: 'You are OpenClaw OS assistant.' },
    { role: 'user', content: message }
  ]);

  await admin.from('chat_messages').insert({ conversation_id: convoId, role: 'assistant', content: reply });
  return NextResponse.json({ reply, conversationId: convoId });
}
