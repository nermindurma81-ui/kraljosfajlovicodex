import { getAdminSupabase } from '@/lib/supabase';

const owner = 'nermindurma81-ui';
const repo = 'Kralj-backup-master';

async function gh(path: string) {
  const token = process.env.GITHUB_BRAIN_TOKEN!;
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}` , {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json'
    },
    cache: 'no-store'
  });

  if (!res.ok) throw new Error(`GitHub fetch failed ${path}: ${res.status}`);
  return res.json();
}

function decode(content: string) {
  return Buffer.from(content, 'base64').toString('utf8');
}

export async function syncBrain(userId?: string) {
  const [soulRes, identityRes, skillsRes] = await Promise.all([gh('SOUL.md'), gh('IDENTITY.md'), gh('skills')]);
  const supabase = getAdminSupabase();

  await supabase.from('system_settings').upsert([
    { key: 'soul_markdown', value: decode(soulRes.content), user_id: userId },
    { key: 'identity_markdown', value: decode(identityRes.content), user_id: userId }
  ], { onConflict: 'key' });

  if (Array.isArray(skillsRes)) {
    for (const file of skillsRes.filter((f: { type: string }) => f.type === 'file')) {
      const skillRes = await gh(`skills/${file.name}`);
      await supabase.from('installed_skills').upsert({
        user_id: userId,
        name: file.name.replace('.md', ''),
        slug: file.name.toLowerCase().replace('.md', ''),
        instructions: decode(skillRes.content)
      }, { onConflict: 'user_id,slug' });
    }
  }
}
