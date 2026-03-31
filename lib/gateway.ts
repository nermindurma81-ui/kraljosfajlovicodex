import { getActiveToken, markLimited } from '@/lib/tokens';

type Message = { role: 'system' | 'user' | 'assistant'; content: string };

async function callGroq(messages: Message[]) {
  const token = await getActiveToken('groq');
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ model: 'llama-3.3-70b-versatile', messages })
  });

  if (res.status === 429 || res.status === 401) {
    await markLimited(token.id);
    throw new Error('GROQ_LIMITED');
  }

  if (!res.ok) throw new Error(`Groq failed ${res.status}`);
  const data = await res.json();
  return data.choices[0].message.content as string;
}

async function callGitHubModels(messages: Message[]) {
  const token = await getActiveToken('github_models');
  const res = await fetch('https://models.inference.ai.azure.com/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ model: 'gpt-4o-mini', messages })
  });

  if (res.status === 429 || res.status === 401) {
    await markLimited(token.id);
    throw new Error('GITHUB_MODELS_LIMITED');
  }

  if (!res.ok) throw new Error(`GitHub Models failed ${res.status}`);
  const data = await res.json();
  return data.choices[0].message.content as string;
}

export async function completeWithFailover(messages: Message[]) {
  try {
    return await callGroq(messages);
  } catch {
    return await callGitHubModels(messages);
  }
}
