'use client';
import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
const A = '#8b5cf6';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: 'https://jobinlink.com/auth/callback?next=/dashboard' }
    });
  };

  const handleMagic = async () => {
    if (!email.trim()) return;
    setLoading(true);
    await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: 'https://jobinlink.com/auth/callback?next=/dashboard' }
    });
    setLoading(false);
    setSent(true);
  };

  return (
    <div style={{ minHeight:'100vh', background:'#0a0a0f', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"-apple-system,'Plus Jakarta Sans',sans-serif" }}>
      <div style={{ width:'100%', maxWidth:400, padding:24 }}>
        <div style={{ textAlign:'center', marginBottom:32 }}>
          <div style={{ width:48, height:48, borderRadius:14, background:A, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px', fontSize:22, fontWeight:800, color:'#fff' }}>#</div>
          <h1 style={{ fontSize:26, fontWeight:800, color:'#f1f5f9', marginBottom:6 }}>jobinlink</h1>
          <p style={{ fontSize:14, color:'rgba(241,245,249,0.5)' }}>Sign in — no password needed</p>
        </div>
        <div style={{ background:'rgba(255,255,255,0.05)', border:'0.5px solid rgba(255,255,255,0.10)', borderRadius:20, padding:28 }}>
          {sent ? (
            <div style={{ textAlign:'center', padding:'16px 0' }}>
              <p style={{ fontSize:16, fontWeight:700, color:'#f1f5f9', marginBottom:8 }}>Check your email ✉️</p>
              <p style={{ fontSize:13, color:'rgba(241,245,249,0.5)' }}>Magic link sent to <strong style={{ color:'#f1f5f9' }}>{email}</strong></p>
            </div>
          ) : (
            <>
              <button onClick={handleGoogle}
                style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:10, padding:'13px', borderRadius:14, border:'0.5px solid rgba(255,255,255,0.12)', background:'rgba(255,255,255,0.04)', color:'#f1f5f9', fontSize:14, fontWeight:600, cursor:'pointer', fontFamily:'inherit', marginBottom:16 }}>
                <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Continue with Google
              </button>
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16 }}>
                <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.08)' }}/>
                <span style={{ fontSize:12, color:'rgba(241,245,249,0.3)' }}>or email</span>
                <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.08)' }}/>
              </div>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==='Enter'&&handleMagic()}
                placeholder="your@email.com"
                style={{ width:'100%', padding:'12px 14px', borderRadius:12, border:'0.5px solid rgba(255,255,255,0.12)', background:'rgba(255,255,255,0.04)', color:'#f1f5f9', fontSize:14, outline:'none', fontFamily:'inherit', marginBottom:10, boxSizing:'border-box' as const }}/>
              <button onClick={handleMagic} disabled={loading || !email.trim()}
                style={{ width:'100%', padding:'13px', borderRadius:14, border:'none', background:loading||!email.trim()?'rgba(255,255,255,0.08)':A, color:'#fff', fontSize:14, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>
                {loading ? 'Sending...' : 'Send magic link'}
              </button>
              <p style={{ textAlign:'center', fontSize:12, color:'rgba(241,245,249,0.3)', marginTop:12 }}>No account? Created automatically on first login.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
