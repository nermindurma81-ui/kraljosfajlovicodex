import { NextRequest, NextResponse } from 'next/server';
import { completeWithFailover } from '@/lib/gateway';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const text = body?.message?.text;
  const chatId = body?.message?.chat?.id;

  if (!text || !chatId) return NextResponse.json({ ok: true });

  const reply = await completeWithFailover([
    { role: 'system', content: 'You are OpenClaw OS Telegram assistant.' },
    { role: 'user', content: text }
  ]);

  await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text: reply })
  });

  return NextResponse.json({ ok: true });
}
