"use client";

/**
 * ProfilePage.tsx
 * ──────────────────────────────────────────────────────────────
 * The PUBLIC mini-site shown at jobinlink.com/@username
 *
 * Features:
 *  - Apple Glass morphism aesthetic
 *  - 1 / 2 / 3 column layout
 *  - Custom accent color per user
 *  - Social links, content links (paywall), YouTube videos
 *  - 7-day photo feed with expiry countdown
 *  - Google Maps embed
 *  - Full CV with per-section lock levels
 *  - CV contact unlock ($20 split 50/50) — first on market
 *
 * Usage:
 *   import ProfilePage from "@/components/ProfilePage";
 *   <ProfilePage profile={profileData} isOwner={false} />
 */

import React, { useState, type FC, type ReactNode } from "react";
import type {
  ProfileData, CVExperience, CVEducation, CVCourse,
  CVPublication, LockLevel, VideoItem, ContentLink, FeedPost,
} from "@/types";
import { DEMO_PROFILE, daysLeft, isPostActive } from "@/lib/data";

// ─────────────────────────────────────────────
// GLASS THEME ENGINE
// ─────────────────────────────────────────────

function css(accent: string, dark: boolean) {
  const a = accent;
  const bg = dark ? "#0a0a0f" : "#f0f2f8";
  const surface = dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.55)";
  const border = dark ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.80)";
  const text = dark ? "#f1f5f9" : "#0f172a";
  const muted = dark ? "rgba(241,245,249,0.5)" : "rgba(15,23,42,0.5)";
  return { a, bg, surface, border, text, muted };
}

// ─────────────────────────────────────────────
// LOCK BADGE
// ─────────────────────────────────────────────

const LockBadge: FC<{ level: LockLevel; price?: number; onUnlock?: () => void; t: ReturnType<typeof css> }> = ({ level, price, onUnlock, t }) => {
  if (level === "public") return null;
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      background: level === "paid" ? `${t.a}22` : "rgba(100,100,100,0.15)",
      border: `0.5px solid ${level === "paid" ? t.a + "44" : "rgba(150,150,150,0.3)"}`,
      borderRadius: 20, padding: "4px 12px", cursor: onUnlock ? "pointer" : "default",
      fontSize: 12, color: level === "paid" ? t.a : t.muted,
      backdropFilter: "blur(8px)",
    }} onClick={onUnlock}>
      🔒 {level === "paid" ? (price ? `Desbloquear — $${price}` : "Conteúdo pago") : "Requer conta gratuita"}
    </div>
  );
};

// ─────────────────────────────────────────────
// GLASS CARD
// ─────────────────────────────────────────────

const GlassCard: FC<{ children: ReactNode; t: ReturnType<typeof css>; style?: React.CSSProperties; onClick?: () => void }> = ({ children, t, style, onClick }) => (
  <div onClick={onClick} style={{
    background: t.surface,
    border: `0.5px solid ${t.border}`,
    borderRadius: 20,
    backdropFilter: "blur(20px) saturate(180%)",
    WebkitBackdropFilter: "blur(20px) saturate(180%)",
    padding: 20,
    cursor: onClick ? "pointer" : "default",
    transition: "transform 0.15s, box-shadow 0.15s",
    ...style,
  }}>
    {children}
  </div>
);

// ─────────────────────────────────────────────
// SECTION HEADER
// ─────────────────────────────────────────────

const SecHeader: FC<{ icon: string; title: string; t: ReturnType<typeof css> }> = ({ icon, title, t }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
    <span style={{ fontSize: 16 }}>{icon}</span>
    <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: t.a }}>{title}</span>
  </div>
);

// ─────────────────────────────────────────────
// SOCIAL ICONS SVG
// ─────────────────────────────────────────────

const ICON_PATHS: Record<string, string> = {
  linkedin: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z",
  github: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
  instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  twitter: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
  youtube: "M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z",
  website: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z",
  email: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
  whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z",
  tiktok: "M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.56V6.82a4.85 4.85 0 01-1.07-.13z",
};

const SocialIcon: FC<{ icon: string; size?: number; color: string }> = ({ icon, size = 18, color }) => {
  const path = ICON_PATHS[icon] || ICON_PATHS.website;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d={path} fill={["linkedin", "github", "instagram", "youtube", "whatsapp", "tiktok"].includes(icon) ? color : "none"} stroke={["linkedin", "github", "instagram", "youtube", "whatsapp", "tiktok"].includes(icon) ? "none" : color} />
    </svg>
  );
};

// ─────────────────────────────────────────────
// HERO SECTION
// ─────────────────────────────────────────────

const HeroSection: FC<{ profile: ProfileData; t: ReturnType<typeof css> }> = ({ profile, t }) => (
  <GlassCard t={t} style={{ textAlign: "center", padding: "32px 24px" }}>
    <div style={{ position: "relative", display: "inline-block", marginBottom: 16 }}>
      <div style={{
        width: 88, height: 88, borderRadius: "50%",
        background: profile.avatar ? "transparent" : `linear-gradient(135deg, ${t.a}, ${t.a}88)`,
        border: `2px solid ${t.a}66`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 32, fontWeight: 700, color: "#fff",
        boxShadow: `0 0 30px ${t.a}44`,
        overflow: "hidden",
      }}>
        {profile.avatar
          ? <img src={profile.avatar} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : profile.displayName.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase()
        }
      </div>
      {profile.verified && (
        <div style={{ position: "absolute", bottom: 0, right: 0, width: 22, height: 22, borderRadius: "50%", background: t.a, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>✓</div>
      )}
    </div>
    <div style={{ fontSize: 22, fontWeight: 700, color: t.text, marginBottom: 4 }}>{profile.displayName}</div>
    <div style={{ fontSize: 13, color: t.a, fontWeight: 500, marginBottom: 8 }}>{profile.tagline}</div>
    <div style={{ fontSize: 13, color: t.muted, lineHeight: 1.6, maxWidth: 400, margin: "0 auto 20px" }}>{profile.bio}</div>
    <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 10 }}>
      {profile.socialLinks.map(link => (
        <a key={link.id} href={link.url} target="_blank" rel="noreferrer" style={{
          display: "flex", alignItems: "center", gap: 7,
          padding: "8px 14px", borderRadius: 12,
          background: `${t.a}15`,
          border: `0.5px solid ${t.a}33`,
          color: t.text, textDecoration: "none", fontSize: 12, fontWeight: 500,
          backdropFilter: "blur(8px)",
          transition: "background 0.15s",
        }}>
          <SocialIcon icon={link.icon} size={14} color={t.a} />
          {link.label}
        </a>
      ))}
    </div>
  </GlassCard>
);

// ─────────────────────────────────────────────
// CONTENT LINKS SECTION
// ─────────────────────────────────────────────

const typeIcon: Record<string, string> = { article: "📝", video: "🎬", download: "📥", link: "🔗" };

const LinksSection: FC<{ profile: ProfileData; t: ReturnType<typeof css> }> = ({ profile, t }) => (
  <GlassCard t={t}>
    <SecHeader icon="🔗" title="Links & Conteúdo" t={t} />
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {profile.contentLinks.map(link => (
        <ContentLinkCard key={link.id} link={link} t={t} />
      ))}
    </div>
  </GlassCard>
);

const ContentLinkCard: FC<{ link: ContentLink; t: ReturnType<typeof css> }> = ({ link, t }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "12px 14px", borderRadius: 14,
        background: hovered ? `${t.a}15` : `rgba(255,255,255,0.04)`,
        border: `0.5px solid ${hovered ? t.a + "44" : t.border}`,
        cursor: "pointer", transition: "all 0.15s", gap: 10,
      }}
    >
      <div style={{ display: "flex", gap: 10, alignItems: "center", flex: 1 }}>
        <span style={{ fontSize: 18 }}>{typeIcon[link.type]}</span>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500, color: t.text }}>{link.title}</div>
          <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>{link.description}</div>
        </div>
      </div>
      {link.locked
        ? <LockBadge level="paid" price={link.lockPrice} t={t} onUnlock={() => alert(`Desbloquear por $${link.lockPrice}`)} />
        : <span style={{ fontSize: 11, color: t.a, fontWeight: 500, padding: "4px 10px", borderRadius: 12, background: `${t.a}15` }}>Acessar →</span>
      }
    </div>
  );
};

// ─────────────────────────────────────────────
// VIDEO SECTION
// ─────────────────────────────────────────────

const VideosSection: FC<{ profile: ProfileData; t: ReturnType<typeof css> }> = ({ profile, t }) => (
  <GlassCard t={t}>
    <SecHeader icon="▶️" title="Vídeos" t={t} />
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {profile.videos.map(v => <VideoCard key={v.id} video={v} t={t} />)}
    </div>
  </GlassCard>
);

const VideoCard: FC<{ video: VideoItem; t: ReturnType<typeof css> }> = ({ video, t }) => {
  const [unlocked, setUnlocked] = useState(!video.locked);

  return (
    <div style={{ borderRadius: 14, overflow: "hidden", border: `0.5px solid ${t.border}` }}>
      {unlocked ? (
        <div style={{ position: "relative", paddingBottom: "56.25%", background: "#000" }}>
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}`}
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
            allowFullScreen
            title={video.title}
          />
        </div>
      ) : (
        <div style={{
          background: `linear-gradient(135deg, #1a1a2e, ${t.a}22)`,
          padding: "32px 20px", textAlign: "center",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 12,
        }}>
          <div style={{ fontSize: 40 }}>🎬</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: t.text }}>{video.title}</div>
          {video.description && <div style={{ fontSize: 12, color: t.muted }}>{video.description}</div>}
          <LockBadge level="paid" price={video.lockPrice} t={t} onUnlock={() => setUnlocked(true)} />
        </div>
      )}
      <div style={{ padding: "10px 14px", background: `rgba(0,0,0,0.2)`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 12, color: t.text, fontWeight: 500 }}>{video.title}</span>
        <a href={video.channelUrl} target="_blank" rel="noreferrer" style={{
          fontSize: 10, color: t.a, textDecoration: "none",
          padding: "3px 8px", borderRadius: 8,
          background: `${t.a}15`, border: `0.5px solid ${t.a}33`,
          display: "flex", alignItems: "center", gap: 4,
        }}>
          {video.verifiedChannel ? "✓" : ""} Canal verificado
        </a>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// FEED SECTION
// ─────────────────────────────────────────────

const FeedSection: FC<{ profile: ProfileData; t: ReturnType<typeof css> }> = ({ profile, t }) => {
  const activePosts = profile.feedPosts.filter(isPostActive);
  if (activePosts.length === 0) return null;

  return (
    <GlassCard t={t}>
      <SecHeader icon="📸" title="Feed · 7 dias" t={t} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
        {activePosts.map(post => <FeedCard key={post.id} post={post} t={t} />)}
      </div>
    </GlassCard>
  );
};

const FeedCard: FC<{ post: FeedPost; t: ReturnType<typeof css> }> = ({ post, t }) => {
  const days = daysLeft(post.expiresAt);
  return (
    <div style={{ borderRadius: 12, overflow: "hidden", position: "relative", aspectRatio: "1/1" }}>
      <img src={post.imageUrl} alt={post.caption} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        background: "linear-gradient(transparent, rgba(0,0,0,0.75))",
        padding: "20px 10px 10px",
      }}>
        <div style={{ fontSize: 11, color: "#fff", lineHeight: 1.4 }}>{post.caption}</div>
        <div style={{
          marginTop: 4, fontSize: 10, color: days <= 1 ? "#fbbf24" : "rgba(255,255,255,0.6)",
          fontWeight: days <= 1 ? 600 : 400,
        }}>
          {days === 0 ? "Expira hoje" : `${days}d restantes`}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// MAP SECTION
// ─────────────────────────────────────────────

const MapSection: FC<{ profile: ProfileData; t: ReturnType<typeof css> }> = ({ profile, t }) => {
  if (!profile.location) return null;
  const loc = profile.location;
  const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(loc.address)}&output=embed`;

  return (
    <GlassCard t={t}>
      <SecHeader icon="📍" title="Localização" t={t} />
      <div style={{ fontSize: 13, color: t.text, fontWeight: 500, marginBottom: 12 }}>{loc.label}</div>
      <div style={{ borderRadius: 12, overflow: "hidden", height: 200 }}>
        <iframe
          src={mapsEmbed}
          width="100%" height="200"
          style={{ border: "none", display: "block" }}
          loading="lazy"
          title="Location map"
        />
      </div>
      <a href={loc.mapsUrl} target="_blank" rel="noreferrer" style={{
        display: "inline-flex", alignItems: "center", gap: 6, marginTop: 10,
        fontSize: 12, color: t.a, textDecoration: "none",
        padding: "6px 14px", borderRadius: 10,
        background: `${t.a}15`, border: `0.5px solid ${t.a}33`,
      }}>
        📍 Abrir no Google Maps →
      </a>
    </GlassCard>
  );
};

// ─────────────────────────────────────────────
// CV SECTION
// ─────────────────────────────────────────────

const LevelPct: Record<number, number> = { 1: 20, 2: 40, 3: 60, 4: 80, 5: 100 };

const CVSection: FC<{ profile: ProfileData; t: ReturnType<typeof css>; isOwner: boolean }> = ({ profile, t, isOwner }) => {
  const { cv } = profile;
  const [contactUnlocked, setContactUnlocked] = useState(isOwner);
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());

  const isUnlocked = (id: string, level: LockLevel) =>
    level === "public" || isOwner || unlocked.has(id);

  const unlock = (id: string) => setUnlocked(prev => new Set([...prev, id]));

  return (
    <GlassCard t={t}>
      <SecHeader icon="📋" title="Currículo Profissional" t={t} />

      {/* Unlock CTA banner */}
      {!isOwner && (
        <div style={{
          background: `linear-gradient(135deg, ${t.a}22, ${t.a}11)`,
          border: `0.5px solid ${t.a}44`,
          borderRadius: 14, padding: "14px 16px", marginBottom: 20,
          display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
        }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: t.text }}>
              🔓 Acesse o CV completo + contatos
            </div>
            <div style={{ fontSize: 11, color: t.muted, marginTop: 3 }}>
              ${profile.cvUnlockPrice} — {profile.splitPercent}% vai direto para {cv.name.split(" ")[0]}
            </div>
          </div>
          <button onClick={() => { setContactUnlocked(true); setUnlocked(new Set(cv.experiences.map(e => e.id).concat(cv.education.map(e => e.id)))); }} style={{
            padding: "8px 18px", borderRadius: 12, border: "none",
            background: t.a, color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer",
            boxShadow: `0 0 20px ${t.a}66`,
          }}>
            Desbloquear ${profile.cvUnlockPrice}
          </button>
        </div>
      )}

      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: t.text }}>{cv.name}</div>
        <div style={{ fontSize: 14, color: t.a, marginTop: 2 }}>{cv.headline}</div>
        {cv.summary && <div style={{ fontSize: 13, color: t.muted, marginTop: 8, lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: cv.summary }} />}
      </div>

      {/* Contact */}
      <CVBlock title="Contato" icon="📬" t={t}>
        {contactUnlocked ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[
              { label: "E-mail", val: cv.contact.email },
              { label: "Telefone", val: cv.contact.phone },
              { label: "WhatsApp", val: cv.contact.whatsapp },
              { label: "LinkedIn", val: cv.contact.linkedin },
            ].map(item => item.val ? (
              <div key={item.label} style={{ fontSize: 12, color: t.muted }}>
                <span style={{ color: t.text, fontWeight: 500 }}>{item.label}: </span>{item.val}
              </div>
            ) : null)}
          </div>
        ) : (
          <LockBadge level="paid" price={cv.contactPrice} t={t} onUnlock={() => setContactUnlocked(true)} />
        )}
      </CVBlock>

      {/* Skills */}
      <CVBlock title="Habilidades" icon="⚡" t={t}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {cv.skills.technical.split(",").filter(Boolean).map(s => (
            <span key={s} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: `${t.a}18`, color: t.a, border: `0.5px solid ${t.a}33` }}>{s.trim()}</span>
          ))}
        </div>
        {cv.skills.tools && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
            {cv.skills.tools.split(",").filter(Boolean).map(s => (
              <span key={s} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "rgba(255,255,255,0.07)", color: t.muted, border: `0.5px solid ${t.border}` }}>{s.trim()}</span>
            ))}
          </div>
        )}
      </CVBlock>

      {/* Idiomas */}
      <CVBlock title="Idiomas" icon="🌍" t={t}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {cv.languages.map(l => (
            <div key={l.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 12, color: t.text, fontWeight: 500, minWidth: 80 }}>{l.language}</span>
              <div style={{ flex: 1, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${LevelPct[l.stars] || 0}%`, background: t.a, borderRadius: 2 }} />
              </div>
              <span style={{ fontSize: 11, color: t.muted, minWidth: 80 }}>{l.level}</span>
            </div>
          ))}
        </div>
      </CVBlock>

      {/* Experiência */}
      <CVBlock title="Experiência Profissional" icon="💼" t={t}>
        {cv.experiences.map(exp => (
          <CVEntry key={exp.id} title={exp.role} subtitle={exp.company} period={`${exp.start} — ${exp.current ? "Atual" : exp.end}`} desc={exp.description} lockLevel={exp.lockLevel} unlocked={isUnlocked(exp.id, exp.lockLevel)} onUnlock={() => unlock(exp.id)} price={cv.contactPrice} t={t} />
        ))}
      </CVBlock>

      {/* Formação */}
      <CVBlock title="Formação Acadêmica" icon="🎓" t={t}>
        {cv.education.map(edu => (
          <CVEntry key={edu.id} title={`${edu.degree} em ${edu.field}`} subtitle={edu.institution} period={`${edu.start} — ${edu.current ? "Cursando" : edu.end}`} lockLevel={edu.lockLevel} unlocked={isUnlocked(edu.id, edu.lockLevel)} onUnlock={() => unlock(edu.id)} price={cv.contactPrice} t={t} />
        ))}
      </CVBlock>

      {/* Cursos */}
      <CVBlock title="Cursos & Certificações" icon="📜" t={t}>
        {cv.courses.map(c => (
          <CVEntry key={c.id} title={c.name} subtitle={`${c.institution}${c.year ? ` · ${c.year}` : ""}${c.hours ? ` · ${c.hours}` : ""}`} certUrl={c.certUrl} lockLevel={c.lockLevel} unlocked={isUnlocked(c.id, c.lockLevel)} onUnlock={() => unlock(c.id)} price={cv.contactPrice} t={t} />
        ))}
      </CVBlock>

      {/* Publicações */}
      {cv.publications.some(p => p.title) && (
        <CVBlock title="Publicações" icon="✍️" t={t}>
          {cv.publications.map(p => (
            <CVEntry key={p.id} title={p.title} subtitle={`${p.publisher}${p.year ? ` · ${p.year}` : ""}`} certUrl={p.url} lockLevel={p.lockLevel} unlocked={isUnlocked(p.id, p.lockLevel)} onUnlock={() => unlock(p.id)} price={cv.contactPrice} t={t} />
          ))}
        </CVBlock>
      )}

      {/* Awards */}
      {cv.awards && (
        <CVBlock title="Prêmios & Reconhecimentos" icon="🏆" t={t}>
          <div style={{ fontSize: 12, color: t.muted, whiteSpace: "pre-line", lineHeight: 1.7 }}>{cv.awards}</div>
        </CVBlock>
      )}

      {/* Voluntariado */}
      {cv.volunteer && (
        <CVBlock title="Voluntariado" icon="🤝" t={t}>
          <div style={{ fontSize: 12, color: t.muted, lineHeight: 1.7 }}>{cv.volunteer}</div>
        </CVBlock>
      )}
    </GlassCard>
  );
};

const CVBlock: FC<{ title: string; icon: string; t: ReturnType<typeof css>; children: ReactNode }> = ({ title, icon, t, children }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
      <span style={{ fontSize: 14 }}>{icon}</span>
      <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: t.a }}>{title}</span>
    </div>
    <div style={{ paddingLeft: 20, borderLeft: `1.5px solid ${t.a}33` }}>
      {children}
    </div>
  </div>
);

const CVEntry: FC<{
  title: string; subtitle: string; period?: string; desc?: string;
  certUrl?: string; lockLevel: LockLevel; unlocked: boolean;
  onUnlock: () => void; price: number; t: ReturnType<typeof css>;
}> = ({ title, subtitle, period, desc, certUrl, lockLevel, unlocked, onUnlock, price, t }) => {
  if (!unlocked) {
    return (
      <div style={{ marginBottom: 14, padding: "10px 12px", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: `0.5px solid ${t.border}` }}>
        <div style={{ fontSize: 12, color: `${t.text}60`, marginBottom: 6 }}>🔒 Item bloqueado</div>
        <LockBadge level={lockLevel} price={price} t={t} onUnlock={onUnlock} />
      </div>
    );
  }
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{title}</div>
      <div style={{ fontSize: 12, color: t.a, marginTop: 2 }}>{subtitle}</div>
      {period && <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>{period}</div>}
      {desc && <div style={{ fontSize: 12, color: t.muted, marginTop: 6, lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: desc }} />}
      {certUrl && certUrl !== "#" && <a href={certUrl} target="_blank" rel="noreferrer" style={{ fontSize: 11, color: t.a, textDecoration: "none", marginTop: 4, display: "inline-block" }}>Ver certificado →</a>}
    </div>
  );
};

// ─────────────────────────────────────────────
// CONTACT SECTION
// ─────────────────────────────────────────────

const ContactSection: FC<{ profile: ProfileData; t: ReturnType<typeof css> }> = ({ profile, t }) => (
  <GlassCard t={t}>
    <SecHeader icon="✉️" title="Contato" t={t} />
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {profile.socialLinks.map(link => (
        <a key={link.id} href={link.url} target="_blank" rel="noreferrer" style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "10px 16px", borderRadius: 12,
          background: `${t.a}15`, border: `0.5px solid ${t.a}33`,
          color: t.text, textDecoration: "none", fontSize: 13, fontWeight: 500,
        }}>
          <SocialIcon icon={link.icon} size={16} color={t.a} />
          {link.label}
        </a>
      ))}
    </div>
  </GlassCard>
);

// ─────────────────────────────────────────────
// MAIN PROFILE PAGE
// ─────────────────────────────────────────────

interface ProfilePageProps {
  profile?: ProfileData;
  isOwner?: boolean;
}

export default function ProfilePage({ profile = DEMO_PROFILE, isOwner = false }: ProfilePageProps) {
  const { theme } = profile;
  const t = css(theme.accent, theme.darkMode);
  const cols = theme.columns;

  const sectionMap: Record<string, ReactNode> = {
    hero: <HeroSection profile={profile} t={t} />,
    links: <LinksSection profile={profile} t={t} />,
    videos: <VideosSection profile={profile} t={t} />,
    feed: <FeedSection profile={profile} t={t} />,
    cv: <CVSection profile={profile} t={t} isOwner={isOwner} />,
    map: <MapSection profile={profile} t={t} />,
    contact: <ContactSection profile={profile} t={t} />,
  };

  // Hero always full-width
  const heroSection = sectionMap["hero"];
  const restSections = profile.sectionsOrder.filter(s => s !== "hero").map(s => sectionMap[s]).filter(Boolean);

  // Split into columns
  const colItems: ReactNode[][] = Array.from({ length: cols }, () => []);
  restSections.forEach((sec, i) => colItems[i % cols].push(sec));

  return (
    <div style={{
      minHeight: "100vh",
      background: t.bg,
      color: t.text,
      fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Ambient glow blobs */}
      <div style={{ position: "absolute", top: -200, left: -200, width: 600, height: 600, borderRadius: "50%", background: `${t.a}18`, filter: "blur(100px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -200, right: -200, width: 500, height: 500, borderRadius: "50%", background: `${t.a}10`, filter: "blur(80px)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px", position: "relative" }}>

        {/* Username bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 13, color: t.muted }}>
            <span style={{ color: t.a, fontWeight: 600 }}>jobinlink.com</span>
            <span style={{ color: t.muted }}>/@{profile.username}</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {profile.plan === "pro" && (
              <span style={{ fontSize: 11, padding: "4px 10px", borderRadius: 20, background: `${t.a}22`, color: t.a, border: `0.5px solid ${t.a}44`, fontWeight: 600 }}>
                PRO
              </span>
            )}
            {!isOwner && (
              <a href="#" style={{ fontSize: 11, padding: "4px 12px", borderRadius: 20, background: t.a, color: "#fff", textDecoration: "none", fontWeight: 600 }}>
                Criar o meu →
              </a>
            )}
          </div>
        </div>

        {/* Hero always full-width */}
        <div style={{ marginBottom: 16 }}>{heroSection}</div>

        {/* Multi-column grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 16,
          alignItems: "start",
        }}>
          {colItems.map((col, ci) => (
            <div key={ci} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {col}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: 40, fontSize: 11, color: `${t.muted}80` }}>
          Powered by <span style={{ color: t.a, fontWeight: 600 }}>Jobinlink</span> · $16/mês · Primeiro no mercado que paga você por seu CV
        </div>
      </div>
    </div>
  );
}
