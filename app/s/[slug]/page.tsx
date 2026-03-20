import { createClient } from '@supabase/supabase-js';
import { notFound } from 'next/navigation';
import MiniSiteClient from './MiniSiteClient';
import { DEMO_PROFILE } from '@/lib/data';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const profile = await getProfile(params.slug);
  if (!profile) return { title: 'JobinLink' };
  return {
    title: `${profile.displayName || profile.username} | JobinLink`,
    description: profile.bio || `${profile.displayName}'s professional mini-site`,
    openGraph: {
      title: profile.displayName,
      description: profile.bio,
      images: profile.avatarUrl ? [{ url: profile.avatarUrl }] : [],
    },
  };
}

async function getProfile(slug: string) {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return null;
    const sb = createClient(url, key);
    const { data } = await sb
      .from('mini_sites')
      .select('*, mini_site_links(*), mini_site_videos(*)')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();
    if (!data) return null;
    // Map Supabase shape → ProfileData shape
    return {
      username: data.slug,
      displayName: data.site_name || data.slug,
      tagline: data.tagline || '',
      bio: data.bio || '',
      verified: data.badge === 'blue' || data.badge === 'gold',
      plan: 'pro' as const,
      accent: data.accent_color || '#8b5cf6',
      dark: data.bg_style === 'dark' || data.bg_style === 'midnight',
      columns: (data.columns || 2) as 1 | 2 | 3,
      avatarUrl: data.avatar_url || '',
      bannerUrl: data.banner_url || '',
      socialLinks: [],
      contentLinks: (data.mini_site_links || []).map((l: any) => ({
        id: l.id, title: l.title, description: '', url: l.url,
        type: 'link' as const, locked: l.locked || false, lockPrice: l.lock_price,
      })),
      videos: (data.mini_site_videos || []).map((v: any) => ({
        id: v.id, title: v.title, youtubeId: v.youtube_id,
        paywallEnabled: v.paywall_enabled, paywallPrice: v.paywall_price,
      })),
      feedPosts: [],
      showCv: data.show_cv || false,
      cv: { headline: data.cv_headline || '', location: data.cv_location || '', summary: '', skills: (data.cv_skills || '').split(',').filter(Boolean), experience: [], education: [] },
      contact: { email: data.contact_email || '', phone: data.contact_phone || '', price: data.contact_price || 20 },
    };
  } catch { return null; }
}

export default async function MiniSitePage({ params }: { params: { slug: string } }) {
  const profile = await getProfile(params.slug);
  // Falls back to demo if not found in DB
  const data = profile || { ...DEMO_PROFILE, username: params.slug };
  return <MiniSiteClient profile={data as any} />;
}
