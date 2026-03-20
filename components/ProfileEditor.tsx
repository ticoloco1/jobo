"use client";

/**
 * ProfileEditor.tsx
 * ──────────────────────────────────────────────────────────────
 * The OWNER dashboard where the user builds their mini-site.
 * Tabs: Tema | Perfil | Links | Vídeos | Feed | CV | Monetização
 *
 * Usage:
 *   import ProfileEditor from "@/components/ProfileEditor";
 *   <ProfileEditor />
 */

import React, { useState, useCallback, type FC, type ReactNode } from "react";
import type { ProfileData, AccentColor, LayoutColumns, LockLevel } from "@/types";
import { DEMO_PROFILE, ACCENT_COLORS, uid } from "@/lib/data";

// ─────────────────────────────────────────────
// EDITOR STYLES
// ─────────────────────────────────────────────

const E: Record<string, React.CSSProperties> = {
  wrap: { display: "flex", height: "100vh", fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', sans-serif", background: "#0d0d14", color: "#e2e8f0" },
  sidebar: { width: 220, background: "#0a0a10", borderRight: "0.5px solid rgba(255,255,255,0.07)", display: "flex", flexDirection: "column", flexShrink: 0 },
  sideHeader: { padding: "20px 16px 12px", borderBottom: "0.5px solid rgba(255,255,255,0.06)" },
  navBtn: (active: boolean, accent: string): React.CSSProperties => ({
    display: "flex", alignItems: "center", gap: 10, padding: "10px 16px",
    fontSize: 13, cursor: "pointer", border: "none", background: active ? `${accent}18` : "none",
    color: active ? accent : "rgba(226,232,240,0.6)",
    fontWeight: active ? 600 : 400, borderLeft: active ? `2px solid ${accent}` : "2px solid transparent",
    transition: "all 0.15s", textAlign: "left", width: "100%",
  }),
  main: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  topbar: { padding: "14px 24px", borderBottom: "0.5px solid rgba(255,255,255,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0d0d14" },
  content: { flex: 1, overflowY: "auto", padding: "24px" },
  section: { marginBottom: 28 },
  sectionTitle: { fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(226,232,240,0.4)", marginBottom: 14 },
  card: { background: "rgba(255,255,255,0.04)", border: "0.5px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 18, marginBottom: 14 },
  label: { display: "block", fontSize: 12, color: "rgba(226,232,240,0.55)", marginBottom: 5 },
  input: { width: "100%", padding: "9px 12px", fontSize: 13, border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 10, background: "rgba(255,255,255,0.04)", color: "#e2e8f0", fontFamily: "inherit", boxSizing: "border-box" as const },
  textarea: { width: "100%", padding: "9px 12px", fontSize: 13, border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 10, background: "rgba(255,255,255,0.04)", color: "#e2e8f0", fontFamily: "inherit", resize: "vertical" as const, minHeight: 72, boxSizing: "border-box" as const },
  select: { width: "100%", padding: "9px 12px", fontSize: 13, border: "0.5px solid rgba(255,255,255,0.12)", borderRadius: 10, background: "#1a1a2e", color: "#e2e8f0", fontFamily: "inherit" },
  row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 },
  row3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 },
  btnPrimary: (accent: string): React.CSSProperties => ({ padding: "9px 20px", borderRadius: 10, border: "none", background: accent, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }),
  btnGhost: { padding: "8px 16px", borderRadius: 10, border: "0.5px solid rgba(255,255,255,0.15)", background: "none", color: "rgba(226,232,240,0.6)", fontSize: 12, cursor: "pointer" },
  btnDanger: { padding: "6px 12px", borderRadius: 8, border: "0.5px solid rgba(239,68,68,0.3)", background: "none", color: "rgba(239,68,68,0.7)", fontSize: 11, cursor: "pointer" },
  addBtn: { width: "100%", padding: "9px", background: "none", border: "0.5px dashed rgba(255,255,255,0.15)", borderRadius: 10, color: "rgba(226,232,240,0.4)", fontSize: 12, cursor: "pointer", marginTop: 4 },
  tag: (accent: string): React.CSSProperties => ({ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: `${accent}18`, color: accent, border: `0.5px solid ${accent}33` }),
  savedBadge: { fontSize: 12, color: "#10b981", background: "rgba(16,185,129,0.12)", padding: "5px 14px", borderRadius: 10, border: "0.5px solid rgba(16,185,129,0.25)" },
};

// ─────────────────────────────────────────────
// FIELD WRAPPER
// ─────────────────────────────────────────────

const F: FC<{ label: string; children: ReactNode }> = ({ label, children }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={E.label}>{label}</label>
    {children}
  </div>
);

// ─────────────────────────────────────────────
// LOCK SELECT
// ─────────────────────────────────────────────

const LockSelect: FC<{ value: LockLevel; onChange: (v: LockLevel) => void; accent: string }> = ({ value, onChange, accent }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value as LockLevel)}
    style={{ ...E.select, color: value === "paid" ? accent : value === "free_account" ? "#f59e0b" : "#10b981", fontSize: 12, padding: "5px 10px" }}
  >
    <option value="public">🔓 Público</option>
    <option value="free_account">👤 Requer conta</option>
    <option value="paid">🔒 Pago</option>
  </select>
);

// ─────────────────────────────────────────────
// TAB: TEMA
// ─────────────────────────────────────────────

const TabTema: FC<{ profile: ProfileData; update: (k: keyof ProfileData, v: unknown) => void }> = ({ profile, update }) => {
  const { theme } = profile;
  const setTheme = (k: string, v: unknown) => update("theme", { ...theme, [k]: v });

  return (
    <>
      <div style={E.section}>
        <div style={E.sectionTitle}>Cor de destaque</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {ACCENT_COLORS.map(c => (
            <button key={c.value} onClick={() => setTheme("accent", c.value)} style={{
              width: 36, height: 36, borderRadius: "50%", border: `2px solid ${theme.accent === c.value ? "#fff" : "transparent"}`,
              background: c.value, cursor: "pointer", boxShadow: theme.accent === c.value ? `0 0 12px ${c.value}88` : "none",
              outline: "none",
            }} title={c.label} />
          ))}
        </div>
      </div>

      <div style={E.section}>
        <div style={E.sectionTitle}>Colunas do layout</div>
        <div style={{ display: "flex", gap: 10 }}>
          {([1, 2, 3] as LayoutColumns[]).map(n => (
            <button key={n} onClick={() => setTheme("columns", n)} style={{
              padding: "8px 20px", borderRadius: 10, border: `0.5px solid`,
              borderColor: theme.columns === n ? theme.accent : "rgba(255,255,255,0.12)",
              background: theme.columns === n ? `${theme.accent}22` : "none",
              color: theme.columns === n ? theme.accent : "rgba(226,232,240,0.5)",
              cursor: "pointer", fontSize: 13, fontWeight: theme.columns === n ? 600 : 400,
            }}>
              {n} {n === 1 ? "coluna" : "colunas"}
            </button>
          ))}
        </div>
      </div>

      <div style={E.section}>
        <div style={E.sectionTitle}>Modo</div>
        <div style={{ display: "flex", gap: 10 }}>
          {[{ label: "🌙 Escuro", dark: true }, { label: "☀️ Claro", dark: false }].map(m => (
            <button key={String(m.dark)} onClick={() => setTheme("darkMode", m.dark)} style={{
              padding: "8px 18px", borderRadius: 10, border: `0.5px solid`,
              borderColor: theme.darkMode === m.dark ? theme.accent : "rgba(255,255,255,0.12)",
              background: theme.darkMode === m.dark ? `${theme.accent}22` : "none",
              color: theme.darkMode === m.dark ? theme.accent : "rgba(226,232,240,0.5)",
              cursor: "pointer", fontSize: 13,
            }}>
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div style={E.section}>
        <div style={E.sectionTitle}>Ordem das seções</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {profile.sectionsOrder.map((sec, i) => (
            <div key={sec} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 10, background: "rgba(255,255,255,0.04)", border: "0.5px solid rgba(255,255,255,0.08)" }}>
              <span style={{ fontSize: 12, color: "rgba(226,232,240,0.35)", cursor: "grab", userSelect: "none" }}>⠿</span>
              <span style={{ flex: 1, fontSize: 13, textTransform: "capitalize" }}>{sec}</span>
              <div style={{ display: "flex", gap: 4 }}>
                <button onClick={() => {
                  if (i === 0) return;
                  const arr = [...profile.sectionsOrder];
                  [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
                  update("sectionsOrder", arr);
                }} style={{ ...E.btnGhost, padding: "3px 8px", fontSize: 12 }}>↑</button>
                <button onClick={() => {
                  if (i === profile.sectionsOrder.length - 1) return;
                  const arr = [...profile.sectionsOrder];
                  [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
                  update("sectionsOrder", arr);
                }} style={{ ...E.btnGhost, padding: "3px 8px", fontSize: 12 }}>↓</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

// ─────────────────────────────────────────────
// TAB: PERFIL
// ─────────────────────────────────────────────

const TabPerfil: FC<{ profile: ProfileData; update: (k: keyof ProfileData, v: unknown) => void }> = ({ profile, update }) => (
  <>
    <F label="Nome de exibição"><input style={E.input} value={profile.displayName} onChange={e => update("displayName", e.target.value)} /></F>
    <F label="Username (URL)">
      <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
        <span style={{ padding: "9px 10px", fontSize: 13, color: "rgba(226,232,240,0.4)", background: "rgba(255,255,255,0.03)", border: "0.5px solid rgba(255,255,255,0.12)", borderRight: "none", borderRadius: "10px 0 0 10px" }}>@</span>
        <input style={{ ...E.input, borderRadius: "0 10px 10px 0" }} value={profile.username} onChange={e => update("username", e.target.value)} />
      </div>
    </F>
    <F label="Tagline / título profissional"><input style={E.input} value={profile.tagline} onChange={e => update("tagline", e.target.value)} /></F>
    <F label="Bio"><textarea style={E.textarea} value={profile.bio} onChange={e => update("bio", e.target.value)} /></F>

    <div style={E.sectionTitle}>Redes sociais</div>
    {profile.socialLinks.map((link, i) => (
      <div key={link.id} style={{ ...E.card, padding: 12 }}>
        <div style={E.row3}>
          <F label="Label"><input style={E.input} value={link.label} onChange={e => {
            const arr = [...profile.socialLinks]; arr[i] = { ...arr[i], label: e.target.value }; update("socialLinks", arr);
          }} /></F>
          <F label="Ícone">
            <select style={E.select} value={link.icon} onChange={e => {
              const arr = [...profile.socialLinks]; arr[i] = { ...arr[i], icon: e.target.value as typeof link.icon }; update("socialLinks", arr);
            }}>
              {["linkedin", "github", "instagram", "twitter", "youtube", "tiktok", "website", "email", "whatsapp", "custom"].map(ic => <option key={ic}>{ic}</option>)}
            </select>
          </F>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <button style={E.btnDanger} onClick={() => update("socialLinks", profile.socialLinks.filter((_, idx) => idx !== i))}>Remover</button>
          </div>
        </div>
        <F label="URL"><input style={E.input} value={link.url} onChange={e => {
          const arr = [...profile.socialLinks]; arr[i] = { ...arr[i], url: e.target.value }; update("socialLinks", arr);
        }} /></F>
      </div>
    ))}
    <button style={E.addBtn} onClick={() => update("socialLinks", [...profile.socialLinks, { id: uid(), label: "", url: "", icon: "website" }])}>+ adicionar link social</button>
  </>
);

// ─────────────────────────────────────────────
// TAB: LINKS
// ─────────────────────────────────────────────

const TabLinks: FC<{ profile: ProfileData; update: (k: keyof ProfileData, v: unknown) => void }> = ({ profile, update }) => (
  <>
    <div style={E.sectionTitle}>Links de conteúdo</div>
    {profile.contentLinks.map((link, i) => (
      <div key={link.id} style={E.card}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: 12, color: "rgba(226,232,240,0.4)" }}>Link {i + 1}</span>
          <button style={E.btnDanger} onClick={() => update("contentLinks", profile.contentLinks.filter((_, idx) => idx !== i))}>Remover</button>
        </div>
        <F label="Título"><input style={E.input} value={link.title} onChange={e => { const a = [...profile.contentLinks]; a[i] = { ...a[i], title: e.target.value }; update("contentLinks", a); }} /></F>
        <F label="Descrição"><input style={E.input} value={link.description} onChange={e => { const a = [...profile.contentLinks]; a[i] = { ...a[i], description: e.target.value }; update("contentLinks", a); }} /></F>
        <F label="URL"><input style={E.input} value={link.url} onChange={e => { const a = [...profile.contentLinks]; a[i] = { ...a[i], url: e.target.value }; update("contentLinks", a); }} /></F>
        <div style={E.row2}>
          <F label="Tipo">
            <select style={E.select} value={link.type} onChange={e => { const a = [...profile.contentLinks]; a[i] = { ...a[i], type: e.target.value as typeof link.type }; update("contentLinks", a); }}>
              {["link", "article", "video", "download"].map(t => <option key={t}>{t}</option>)}
            </select>
          </F>
          <F label="Bloqueado?">
            <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 8 }}>
              <input type="checkbox" checked={link.locked} onChange={e => { const a = [...profile.contentLinks]; a[i] = { ...a[i], locked: e.target.checked }; update("contentLinks", a); }} />
              <span style={{ fontSize: 13 }}>Paywall</span>
              {link.locked && <input style={{ ...E.input, width: 80 }} type="number" value={link.lockPrice || ""} placeholder="$" onChange={e => { const a = [...profile.contentLinks]; a[i] = { ...a[i], lockPrice: Number(e.target.value) }; update("contentLinks", a); }} />}
            </div>
          </F>
        </div>
      </div>
    ))}
    <button style={E.addBtn} onClick={() => update("contentLinks", [...profile.contentLinks, { id: uid(), title: "", description: "", url: "", type: "link", locked: false }])}>+ adicionar link</button>
  </>
);

// ─────────────────────────────────────────────
// TAB: VÍDEOS
// ─────────────────────────────────────────────

const TabVideos: FC<{ profile: ProfileData; update: (k: keyof ProfileData, v: unknown) => void }> = ({ profile, update }) => (
  <>
    <div style={{ ...E.card, background: "rgba(239,68,68,0.05)", border: "0.5px solid rgba(239,68,68,0.15)", marginBottom: 20 }}>
      <div style={{ fontSize: 12, color: "rgba(239,68,68,0.8)", fontWeight: 500 }}>📌 Canal verificado</div>
      <div style={{ fontSize: 11, color: "rgba(226,232,240,0.45)", marginTop: 4, lineHeight: 1.5 }}>
        Para vídeos com paywall, o canal do YouTube deve ser verificado via backlink — cole a URL do canal e confirme que o link jobinlink.com/@{profile.username} aparece na bio do canal.
      </div>
    </div>

    {profile.videos.map((video, i) => (
      <div key={video.id} style={E.card}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: 12, color: "rgba(226,232,240,0.4)" }}>Vídeo {i + 1}</span>
          <button style={E.btnDanger} onClick={() => update("videos", profile.videos.filter((_, idx) => idx !== i))}>Remover</button>
        </div>
        <F label="Título"><input style={E.input} value={video.title} onChange={e => { const a = [...profile.videos]; a[i] = { ...a[i], title: e.target.value }; update("videos", a); }} /></F>
        <div style={E.row2}>
          <F label="YouTube Video ID">
            <input style={E.input} value={video.youtubeId} onChange={e => { const a = [...profile.videos]; a[i] = { ...a[i], youtubeId: e.target.value }; update("videos", a); }} placeholder="dQw4w9WgXcQ" />
          </F>
          <F label="URL do Canal (verificação)">
            <input style={E.input} value={video.channelUrl} onChange={e => { const a = [...profile.videos]; a[i] = { ...a[i], channelUrl: e.target.value }; update("videos", a); }} placeholder="https://youtube.com/@..." />
          </F>
        </div>
        <F label="Descrição"><input style={E.input} value={video.description || ""} onChange={e => { const a = [...profile.videos]; a[i] = { ...a[i], description: e.target.value }; update("videos", a); }} /></F>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
            <input type="checkbox" checked={video.locked} onChange={e => { const a = [...profile.videos]; a[i] = { ...a[i], locked: e.target.checked }; update("videos", a); }} />
            Paywall
          </label>
          {video.locked && (
            <input style={{ ...E.input, width: 100 }} type="number" value={video.lockPrice || ""} placeholder="Preço $" onChange={e => { const a = [...profile.videos]; a[i] = { ...a[i], lockPrice: Number(e.target.value) }; update("videos", a); }} />
          )}
        </div>
      </div>
    ))}
    <button style={E.addBtn} onClick={() => update("videos", [...profile.videos, { id: uid(), title: "", youtubeId: "", channelUrl: "", verifiedChannel: false, locked: false }])}>+ adicionar vídeo</button>
  </>
);

// ─────────────────────────────────────────────
// TAB: FEED
// ─────────────────────────────────────────────

const TabFeed: FC<{ profile: ProfileData; update: (k: keyof ProfileData, v: unknown) => void }> = ({ profile, update }) => {
  const activePosts = profile.feedPosts.filter(p => new Date(p.expiresAt) > new Date());
  return (
    <>
      <div style={{ ...E.card, background: "rgba(99,102,241,0.06)", border: "0.5px solid rgba(99,102,241,0.18)", marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: "rgba(139,92,246,0.9)", fontWeight: 500 }}>📸 Feed de 7 dias</div>
        <div style={{ fontSize: 11, color: "rgba(226,232,240,0.45)", marginTop: 4, lineHeight: 1.5 }}>
          Posts expiram automaticamente após 7 dias. Ativos agora: <strong style={{ color: "#e2e8f0" }}>{activePosts.length}</strong> posts.
        </div>
      </div>

      {profile.feedPosts.map((post, i) => {
        const expired = new Date(post.expiresAt) <= new Date();
        return (
          <div key={post.id} style={{ ...E.card, opacity: expired ? 0.5 : 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontSize: 12, color: expired ? "rgba(239,68,68,0.6)" : "rgba(226,232,240,0.4)" }}>
                {expired ? "⏰ Expirado" : "✓ Ativo"}
              </span>
              <button style={E.btnDanger} onClick={() => update("feedPosts", profile.feedPosts.filter((_, idx) => idx !== i))}>Remover</button>
            </div>
            <F label="URL da imagem"><input style={E.input} value={post.imageUrl} onChange={e => { const a = [...profile.feedPosts]; a[i] = { ...a[i], imageUrl: e.target.value }; update("feedPosts", a); }} /></F>
            <F label="Legenda"><input style={E.input} value={post.caption} onChange={e => { const a = [...profile.feedPosts]; a[i] = { ...a[i], caption: e.target.value }; update("feedPosts", a); }} /></F>
            {post.imageUrl && <img src={post.imageUrl} alt="" style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 8, marginTop: 8 }} />}
          </div>
        );
      })}
      <button style={E.addBtn} onClick={() => {
        const now = new Date();
        const expires = new Date(now.getTime() + 7 * 86400000);
        update("feedPosts", [...profile.feedPosts, { id: uid(), imageUrl: "", caption: "", createdAt: now.toISOString(), expiresAt: expires.toISOString() }]);
      }}>+ adicionar post (expira em 7 dias)</button>
    </>
  );
};

// ─────────────────────────────────────────────
// TAB: CV
// ─────────────────────────────────────────────

const TabCV: FC<{ profile: ProfileData; update: (k: keyof ProfileData, v: unknown) => void }> = ({ profile, update }) => {
  const { cv } = profile;
  const [cvSec, setCvSec] = useState("basic");
  const accent = profile.theme.accent;

  const setCV = (k: string, v: unknown) => update("cv", { ...cv, [k]: v });
  const setContact = (k: string, v: string) => setCV("contact", { ...cv.contact, [k]: v });
  const setSkills = (k: string, v: string) => setCV("skills", { ...cv.skills, [k]: v });

  const cvSections = [
    { key: "basic", label: "Básico" },
    { key: "contact", label: "Contato" },
    { key: "exp", label: "Experiência" },
    { key: "edu", label: "Formação" },
    { key: "skills", label: "Habilidades" },
    { key: "languages", label: "Idiomas" },
    { key: "publications", label: "Publicações" },
    { key: "extras", label: "Extras" },
  ];

  return (
    <>
      {/* CV sub-tabs */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
        {cvSections.map(s => (
          <button key={s.key} onClick={() => setCvSec(s.key)} style={{
            padding: "5px 14px", fontSize: 12, borderRadius: 20, cursor: "pointer", border: "0.5px solid",
            borderColor: cvSec === s.key ? accent : "rgba(255,255,255,0.12)",
            background: cvSec === s.key ? `${accent}22` : "none",
            color: cvSec === s.key ? accent : "rgba(226,232,240,0.5)",
            fontWeight: cvSec === s.key ? 600 : 400,
          }}>{s.label}</button>
        ))}
      </div>

      {cvSec === "basic" && (
        <>
          <F label="Nome completo"><input style={E.input} value={cv.name} onChange={e => setCV("name", e.target.value)} /></F>
          <F label="Título profissional"><input style={E.input} value={cv.headline} onChange={e => setCV("headline", e.target.value)} /></F>
          <F label="Resumo"><textarea style={E.textarea} value={cv.summary.replace(/<[^>]+>/g, "")} onChange={e => setCV("summary", `<p>${e.target.value}</p>`)} /></F>
          <F label="Objetivo"><textarea style={E.textarea} value={cv.objective.replace(/<[^>]+>/g, "")} onChange={e => setCV("objective", `<p>${e.target.value}</p>`)} /></F>
        </>
      )}

      {cvSec === "contact" && (
        <>
          <div style={{ ...E.card, background: "rgba(16,185,129,0.05)", border: "0.5px solid rgba(16,185,129,0.2)", marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: "#10b981", fontWeight: 500 }}>💰 Primeiro no mercado — Receba por abrir seus contatos</div>
            <div style={{ fontSize: 11, color: "rgba(226,232,240,0.45)", marginTop: 6, lineHeight: 1.6 }}>
              Empresas pagam <strong style={{ color: "#e2e8f0" }}>${cv.contactPrice}</strong> para ver seus contatos completos. Você recebe <strong style={{ color: "#10b981" }}>${(cv.contactPrice * profile.splitPercent / 100).toFixed(2)}</strong> ({profile.splitPercent}% do split). Nenhuma outra plataforma faz isso.
            </div>
          </div>
          <F label="E-mail"><input style={E.input} value={cv.contact.email} onChange={e => setContact("email", e.target.value)} /></F>
          <div style={E.row2}>
            <F label="Telefone"><input style={E.input} value={cv.contact.phone} onChange={e => setContact("phone", e.target.value)} /></F>
            <F label="WhatsApp"><input style={E.input} value={cv.contact.whatsapp} onChange={e => setContact("whatsapp", e.target.value)} /></F>
          </div>
          <F label="LinkedIn"><input style={E.input} value={cv.contact.linkedin} onChange={e => setContact("linkedin", e.target.value)} /></F>
          <F label="Endereço"><input style={E.input} value={cv.contact.address} onChange={e => setContact("address", e.target.value)} /></F>
          <div style={E.row2}>
            <F label="Nível de acesso aos contatos">
              <LockSelect value={cv.contactLock} onChange={v => setCV("contactLock", v)} accent={accent} />
            </F>
            <F label="Preço para desbloquear ($)">
              <input style={E.input} type="number" value={cv.contactPrice} onChange={e => setCV("contactPrice", Number(e.target.value))} min={1} />
            </F>
          </div>
        </>
      )}

      {cvSec === "exp" && (
        <>
          {cv.experiences.map((exp, i) => (
            <div key={exp.id} style={E.card}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: "rgba(226,232,240,0.4)" }}>Experiência {i + 1}</span>
                {cv.experiences.length > 1 && <button style={E.btnDanger} onClick={() => setCV("experiences", cv.experiences.filter((_, idx) => idx !== i))}>Remover</button>}
              </div>
              <div style={E.row2}>
                <F label="Empresa"><input style={E.input} value={exp.company} onChange={e => { const a = [...cv.experiences]; a[i] = { ...a[i], company: e.target.value }; setCV("experiences", a); }} /></F>
                <F label="Cargo"><input style={E.input} value={exp.role} onChange={e => { const a = [...cv.experiences]; a[i] = { ...a[i], role: e.target.value }; setCV("experiences", a); }} /></F>
              </div>
              <div style={E.row3}>
                <F label="Início"><input style={E.input} value={exp.start} onChange={e => { const a = [...cv.experiences]; a[i] = { ...a[i], start: e.target.value }; setCV("experiences", a); }} placeholder="MM/AAAA" /></F>
                <F label="Fim"><input style={E.input} value={exp.end} onChange={e => { const a = [...cv.experiences]; a[i] = { ...a[i], end: e.target.value }; setCV("experiences", a); }} disabled={exp.current} placeholder="MM/AAAA" /></F>
                <F label=" ">
                  <label style={{ display: "flex", alignItems: "center", gap: 6, paddingTop: 10, fontSize: 13 }}>
                    <input type="checkbox" checked={exp.current} onChange={e => { const a = [...cv.experiences]; a[i] = { ...a[i], current: e.target.checked }; setCV("experiences", a); }} /> Atual
                  </label>
                </F>
              </div>
              <F label="Visibilidade">
                <LockSelect value={exp.lockLevel} onChange={v => { const a = [...cv.experiences]; a[i] = { ...a[i], lockLevel: v }; setCV("experiences", a); }} accent={accent} />
              </F>
              <F label="Descrição">
                <textarea style={E.textarea} value={exp.description.replace(/<[^>]+>/g, "")} onChange={e => { const a = [...cv.experiences]; a[i] = { ...a[i], description: `<p>${e.target.value}</p>` }; setCV("experiences", a); }} />
              </F>
            </div>
          ))}
          <button style={E.addBtn} onClick={() => setCV("experiences", [...cv.experiences, { id: uid(), company: "", role: "", start: "", end: "", current: false, description: "", lockLevel: "public" }])}>+ adicionar experiência</button>
        </>
      )}

      {cvSec === "edu" && (
        <>
          {cv.education.map((edu, i) => (
            <div key={edu.id} style={E.card}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: "rgba(226,232,240,0.4)" }}>Formação {i + 1}</span>
                {cv.education.length > 1 && <button style={E.btnDanger} onClick={() => setCV("education", cv.education.filter((_, idx) => idx !== i))}>Remover</button>}
              </div>
              <F label="Instituição"><input style={E.input} value={edu.institution} onChange={e => { const a = [...cv.education]; a[i] = { ...a[i], institution: e.target.value }; setCV("education", a); }} /></F>
              <div style={E.row2}>
                <F label="Curso/Área"><input style={E.input} value={edu.field} onChange={e => { const a = [...cv.education]; a[i] = { ...a[i], field: e.target.value }; setCV("education", a); }} /></F>
                <F label="Grau">
                  <select style={E.select} value={edu.degree} onChange={e => { const a = [...cv.education]; a[i] = { ...a[i], degree: e.target.value }; setCV("education", a); }}>
                    {["Ensino Médio", "Técnico", "Graduação", "MBA", "Especialização", "Mestrado", "Doutorado"].map(d => <option key={d}>{d}</option>)}
                  </select>
                </F>
              </div>
              <div style={E.row2}>
                <F label="Início"><input style={E.input} value={edu.start} onChange={e => { const a = [...cv.education]; a[i] = { ...a[i], start: e.target.value }; setCV("education", a); }} /></F>
                <F label="Fim"><input style={E.input} value={edu.end} onChange={e => { const a = [...cv.education]; a[i] = { ...a[i], end: e.target.value }; setCV("education", a); }} disabled={edu.current} /></F>
              </div>
              <F label="Visibilidade"><LockSelect value={edu.lockLevel} onChange={v => { const a = [...cv.education]; a[i] = { ...a[i], lockLevel: v }; setCV("education", a); }} accent={accent} /></F>
            </div>
          ))}
          <button style={E.addBtn} onClick={() => setCV("education", [...cv.education, { id: uid(), institution: "", degree: "Graduação", field: "", start: "", end: "", current: false, lockLevel: "public" }])}>+ adicionar formação</button>
        </>
      )}

      {cvSec === "skills" && (
        <>
          <F label="Tecnologias / linguagens (vírgulas)"><input style={E.input} value={cv.skills.technical} onChange={e => setSkills("technical", e.target.value)} placeholder="React, Node.js, Python..." /></F>
          <F label="Ferramentas e plataformas"><input style={E.input} value={cv.skills.tools} onChange={e => setSkills("tools", e.target.value)} placeholder="Figma, Jira, AWS..." /></F>
          <F label="Soft skills"><input style={E.input} value={cv.skills.soft} onChange={e => setSkills("soft", e.target.value)} placeholder="Liderança, Facilitação..." /></F>
        </>
      )}

      {cvSec === "languages" && (
        <>
          {cv.languages.map((lang, i) => (
            <div key={lang.id} style={E.card}>
              <div style={E.row3}>
                <F label="Idioma"><input style={E.input} value={lang.language} onChange={e => { const a = [...cv.languages]; a[i] = { ...a[i], language: e.target.value }; setCV("languages", a); }} /></F>
                <F label="Nível">
                  <select style={E.select} value={lang.level} onChange={e => { const a = [...cv.languages]; a[i] = { ...a[i], level: e.target.value as typeof lang.level }; setCV("languages", a); }}>
                    {["Básico", "Intermediário", "Avançado", "Fluente", "Nativo"].map(l => <option key={l}>{l}</option>)}
                  </select>
                </F>
                <F label="Estrelas">
                  <div style={{ display: "flex", gap: 4, paddingTop: 8 }}>
                    {[1,2,3,4,5].map(s => (
                      <span key={s} onClick={() => { const a = [...cv.languages]; a[i] = { ...a[i], stars: s }; setCV("languages", a); }} style={{ fontSize: 18, cursor: "pointer", color: s <= lang.stars ? "#f59e0b" : "rgba(255,255,255,0.2)" }}>★</span>
                    ))}
                  </div>
                </F>
              </div>
            </div>
          ))}
          <button style={E.addBtn} onClick={() => setCV("languages", [...cv.languages, { id: uid(), language: "", level: "Intermediário", stars: 3 }])}>+ adicionar idioma</button>
        </>
      )}

      {cvSec === "publications" && (
        <>
          {cv.publications.map((pub, i) => (
            <div key={pub.id} style={E.card}>
              <F label="Título"><input style={E.input} value={pub.title} onChange={e => { const a = [...cv.publications]; a[i] = { ...a[i], title: e.target.value }; setCV("publications", a); }} /></F>
              <div style={E.row3}>
                <F label="Veículo"><input style={E.input} value={pub.publisher} onChange={e => { const a = [...cv.publications]; a[i] = { ...a[i], publisher: e.target.value }; setCV("publications", a); }} /></F>
                <F label="Ano"><input style={E.input} value={pub.year} onChange={e => { const a = [...cv.publications]; a[i] = { ...a[i], year: e.target.value }; setCV("publications", a); }} /></F>
                <F label="URL"><input style={E.input} value={pub.url} onChange={e => { const a = [...cv.publications]; a[i] = { ...a[i], url: e.target.value }; setCV("publications", a); }} /></F>
              </div>
            </div>
          ))}
          <button style={E.addBtn} onClick={() => setCV("publications", [...cv.publications, { id: uid(), title: "", publisher: "", year: "", url: "", lockLevel: "public" }])}>+ adicionar publicação</button>
        </>
      )}

      {cvSec === "extras" && (
        <>
          <F label="Prêmios e reconhecimentos"><textarea style={E.textarea} value={cv.awards} onChange={e => setCV("awards", e.target.value)} /></F>
          <F label="Voluntariado"><textarea style={E.textarea} value={cv.volunteer} onChange={e => setCV("volunteer", e.target.value)} /></F>
        </>
      )}
    </>
  );
};

// ─────────────────────────────────────────────
// TAB: MONETIZAÇÃO
// ─────────────────────────────────────────────

const TabMoney: FC<{ profile: ProfileData; update: (k: keyof ProfileData, v: unknown) => void }> = ({ profile, update }) => {
  const yourShare = (profile.cvUnlockPrice * profile.splitPercent / 100).toFixed(2);
  const platformShare = (profile.cvUnlockPrice * (100 - profile.splitPercent) / 100).toFixed(2);
  const accent = profile.theme.accent;

  return (
    <>
      <div style={{ ...E.card, background: "rgba(16,185,129,0.06)", border: "0.5px solid rgba(16,185,129,0.2)", marginBottom: 24 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#10b981", marginBottom: 6 }}>💰 Primeiro no mundo — você recebe por seu CV</div>
        <div style={{ fontSize: 12, color: "rgba(226,232,240,0.6)", lineHeight: 1.7 }}>
          Quando uma empresa paga para acessar seus contatos completos, você recebe diretamente sua parte do split. Nenhuma outra plataforma de empregos paga ao candidato.
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
        <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 16, border: `0.5px solid rgba(255,255,255,0.08)` }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#10b981" }}>${yourShare}</div>
          <div style={{ fontSize: 11, color: "rgba(226,232,240,0.4)", marginTop: 4 }}>Você recebe (por unlock)</div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 16, border: `0.5px solid rgba(255,255,255,0.08)` }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: accent }}>${profile.cvUnlockPrice}</div>
          <div style={{ fontSize: 11, color: "rgba(226,232,240,0.4)", marginTop: 4 }}>Preço total unlock</div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 16, border: `0.5px solid rgba(255,255,255,0.08)` }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "rgba(226,232,240,0.4)" }}>${platformShare}</div>
          <div style={{ fontSize: 11, color: "rgba(226,232,240,0.35)", marginTop: 4 }}>Plataforma</div>
        </div>
      </div>

      <F label="Preço do unlock do CV/contatos ($)">
        <input style={E.input} type="number" value={profile.cvUnlockPrice} min={5} onChange={e => update("cvUnlockPrice", Number(e.target.value))} />
      </F>

      <F label="Seu percentual do split (%)">
        <input style={E.input} type="range" min={20} max={80} step={5} value={profile.splitPercent} onChange={e => update("splitPercent", Number(e.target.value))} />
        <div style={{ fontSize: 12, color: accent, marginTop: 4 }}>{profile.splitPercent}% para você · {100 - profile.splitPercent}% para a plataforma</div>
      </F>

      <div style={E.sectionTitle} >Plano</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { plan: "free", label: "Gratuito", price: "$0/mês", features: ["Mini site básico", "5 links", "CV público", "Sem feed", "Sem paywall"] },
          { plan: "pro", label: "Pro", price: "$16/mês", features: ["Mini site completo", "Links ilimitados", "CV com cadeados", "Feed 7 dias", "Paywall em conteúdos", "Indexado no diretório", "Split de receita 50/50", "Canal YouTube verificado"] },
        ].map(p => (
          <div key={p.plan} style={{
            borderRadius: 14, padding: 18,
            background: profile.plan === p.plan ? `${accent}12` : "rgba(255,255,255,0.03)",
            border: `0.5px solid ${profile.plan === p.plan ? accent + "55" : "rgba(255,255,255,0.08)"}`,
            cursor: "pointer",
          }} onClick={() => update("plan", p.plan as "free" | "pro")}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: profile.plan === p.plan ? accent : "#e2e8f0" }}>{p.label}</span>
              <span style={{ fontSize: 13, color: profile.plan === p.plan ? accent : "rgba(226,232,240,0.4)" }}>{p.price}</span>
            </div>
            {p.features.map(f => (
              <div key={f} style={{ fontSize: 12, color: "rgba(226,232,240,0.55)", marginBottom: 4, display: "flex", gap: 6 }}>
                <span style={{ color: profile.plan === p.plan ? accent : "rgba(226,232,240,0.25)" }}>✓</span>{f}
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
};

// ─────────────────────────────────────────────
// MAIN EDITOR
// ─────────────────────────────────────────────

const TABS = [
  { key: "tema", label: "🎨 Tema", icon: "🎨" },
  { key: "perfil", label: "👤 Perfil", icon: "👤" },
  { key: "links", label: "🔗 Links", icon: "🔗" },
  { key: "videos", label: "▶️ Vídeos", icon: "▶️" },
  { key: "feed", label: "📸 Feed", icon: "📸" },
  { key: "cv", label: "📋 CV", icon: "📋" },
  { key: "money", label: "💰 Monetização", icon: "💰" },
];

export default function ProfileEditor() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("jl_profile");
      if (stored) return JSON.parse(stored);
    }
    return DEMO_PROFILE;
  });
  const [activeTab, setActiveTab] = useState("tema");
  const [saved, setSaved] = useState(false);

  const update = useCallback((k: keyof ProfileData, v: unknown) => {
    setProfile(prev => ({ ...prev, [k]: v }));
  }, []);

  const handleSave = () => {
    localStorage.setItem("jl_profile", JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const accent = profile.theme.accent;

  const renderTab = () => {
    switch (activeTab) {
      case "tema": return <TabTema profile={profile} update={update} />;
      case "perfil": return <TabPerfil profile={profile} update={update} />;
      case "links": return <TabLinks profile={profile} update={update} />;
      case "videos": return <TabVideos profile={profile} update={update} />;
      case "feed": return <TabFeed profile={profile} update={update} />;
      case "cv": return <TabCV profile={profile} update={update} />;
      case "money": return <TabMoney profile={profile} update={update} />;
      default: return null;
    }
  };

  return (
    <div style={E.wrap}>
      {/* Sidebar */}
      <div style={E.sidebar}>
        <div style={E.sideHeader}>
          <div style={{ fontSize: 15, fontWeight: 700, color: accent }}>jobinlink</div>
          <div style={{ fontSize: 11, color: "rgba(226,232,240,0.35)", marginTop: 2 }}>@{profile.username}</div>
        </div>
        <nav style={{ flex: 1, padding: "8px 0" }}>
          {TABS.map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={E.navBtn(activeTab === tab.key, accent)}>
              <span>{tab.icon}</span> {tab.label.split(" ")[1]}
            </button>
          ))}
        </nav>
        <div style={{ padding: "12px 16px", borderTop: "0.5px solid rgba(255,255,255,0.06)" }}>
          <a href={`/@${profile.username}`} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: accent, textDecoration: "none", display: "block", marginBottom: 8 }}>
            👁 Ver mini site →
          </a>
          <div style={{ fontSize: 11, color: "rgba(226,232,240,0.25)" }}>Plano: <span style={{ color: profile.plan === "pro" ? accent : "rgba(226,232,240,0.4)", textTransform: "uppercase", fontWeight: 600 }}>{profile.plan}</span></div>
        </div>
      </div>

      {/* Main */}
      <div style={E.main}>
        {/* Topbar */}
        <div style={E.topbar}>
          <div style={{ fontSize: 14, fontWeight: 500 }}>{TABS.find(t => t.key === activeTab)?.label}</div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {saved && <span style={E.savedBadge}>✓ Salvo!</span>}
            <button style={E.btnGhost} onClick={() => setProfile(DEMO_PROFILE)}>Resetar demo</button>
            <button style={E.btnPrimary(accent)} onClick={handleSave}>Salvar alterações</button>
          </div>
        </div>

        {/* Tab content */}
        <div style={E.content}>
          {renderTab()}
        </div>
      </div>
    </div>
  );
}
