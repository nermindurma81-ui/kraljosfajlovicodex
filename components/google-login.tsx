'use client';

import { getBrowserSupabase } from '@/lib/supabase-browser';

export function GoogleLogin() {
  async function signIn() {
    const supabase = getBrowserSupabase();
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` }
    });
  }

  return (
    <button onClick={signIn} className="rounded-xl bg-white px-4 py-2 font-semibold text-black">
      Sign in with Google
    </button>
  );
}
