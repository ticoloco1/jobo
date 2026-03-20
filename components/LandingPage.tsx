"use client";

/**
 * LandingPage.tsx
 * ──────────────────────────────────────────────────────────────
 * Marketing page for jobinlink.com
 * Highlights: $16/mo plan + unique CV unlock monetization (50/50 split)
 */

import React, { useState, type FC } from "react";

const ACCENT = "#8b5cf6";
const ACCENT2 = "#06b6d4";

const S: Record<string, React.CSSProperties> = {
  page: { minHeight: "100vh", background: "#050508", color: "#e2e8f0", fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', sans-serif", overflowX: "hidden" },
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 48px", borderBottom: "0.5px solid rgba(255,255,255,0.06)", position: "sticky", top: 0, background: "rgba(5,5,8,0.9)", backdropFilter: "blur(20px)", zIndex: 100 },
  hero: { textAlign: "center", padding: "80px 24px 60px", maxWidth: 820, margin: "0 auto" },
  badge: { display: "inline-block", fontSize: 12, fontWeight: 600, padding: "5px 14px", borderRadius: 20, background: `${ACCENT}18`, color: ACCENT, border: `0.5px solid ${ACCENT}44`, marginBottom: 24 },
  h1: { fontSize: 52, fontWeight: 800, lineHeight: 1.1, color: "#f8fafc", marginBottom: 20, letterSpacing: "-0.03em" },
  sub: { fontSize: 18, color: "rgba(226,232,240,0.55)", lineHeight: 1.6, maxWidth: 560, margin: "0 auto 36px" },
  ctaRow: { display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" },
  btnPrimary: { padding: "14px 32px", borderRadius: 14, border: "none", background: ACCENT, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", boxShadow: `0 0 30px ${ACCENT}55` },
  btnOutline: { padding: "13px 28px", borderRadius: 14, border: `0.5px solid rgba(255,255,255,0.2)`, background: "none", color: "rgba(226,232,240,0.7)", fontSize: 15, cursor: "pointer" },
  section: { maxWidth: 1000, margin: "0 auto", padding: "60px 24px" },
  sectionTitle: { textAlign: "center", fontSize: 36, fontWeight: 800, color: "#f8fafc", marginBottom: 12, letterSpacing: "-0.02em" },
  sectionSub: { textAlign: "center", fontSize: 16, color: "rgba(226,232,240,0.45)", marginBottom: 48 },
  grid3: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 },
  grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18 },
  card: { background: "rgba(255,255,255,0.04)", border: "0.5px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 24 },
  iconBox: { width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 14 },
  cardTitle: { fontSize: 16, fontWeight: 600, color: "#f8fafc", marginBottom: 8 },
  cardDesc: { fontSize: 13, color: "rgba(226,232,240,0.45)", lineHeight: 1.6 },
  divider: { border: "none", borderTop: "0.5px solid rgba(255,255,255,0.06)", margin: "0" },
  footer: { textAlign: "center", padding: "40px 24px", borderTop: "0.5px solid rgba(255,255,255,0.06)", color: "rgba(226,232,240,0.3)", fontSize: 13 },
};

const GlassCard: FC<{ children: React.ReactNode; accent?: string; style?: React.CSSProperties }> = ({ children, accent, style }) => (
  <div style={{
    background: accent ? `${accent}08` : "rgba(255,255,255,0.04)",
    border: `0.5px solid ${accent ? accent + "25" : "rgba(255,255,255,0.08)"}`,
    borderRadius: 20, padding: 24,
    backdropFilter: "blur(12px)",
    ...style,
  }}>
    {children}
  </div>
);

export default function LandingPage() {
  const [billingYear, setBillingYear] = useState(false);
  const monthlyPrice = billingYear ? 12.8 : 16;

  return (
    <div style={S.page}>
      {/* Ambient */}
      <div style={{ position: "fixed", top: -300, left: "50%", transform: "translateX(-50%)", width: 800, height: 800, borderRadius: "50%", background: `${ACCENT}10`, filter: "blur(120px)", pointerEvents: "none", zIndex: 0 }} />

      {/* Nav */}
      <nav style={S.nav}>
        <div style={{ fontSize: 18, fontWeight: 800, color: ACCENT, letterSpacing: "-0.02em" }}>jobinlink</div>
        <div style={{ display: "flex", gap: 28, fontSize: 14, color: "rgba(226,232,240,0.5)" }}>
          {["Recursos", "Preços", "Empresas", "Blog"].map(l => <a key={l} href="#" style={{ color: "inherit", textDecoration: "none" }}>{l}</a>)}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={S.btnOutline}>Entrar</button>
          <button style={{ ...S.btnPrimary, padding: "10px 22px", fontSize: 14, boxShadow: `0 0 20px ${ACCENT}44` }}>Criar grátis</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={S.hero}>
        <div style={S.badge}>🚀 Plataforma de carreiras com monetização</div>
        <h1 style={S.h1}>
          Seu mini site profissional.<br />
          <span style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Você cobra por ser recrutado.
          </span>
        </h1>
        <p style={S.sub}>
          A única plataforma que paga o candidato quando uma empresa acessa seu CV. CV + links + vídeos + feed + paywall em um mini site com visual Apple Glass.
        </p>
        <div style={S.ctaRow}>
          <button style={S.btnPrimary}>Criar meu perfil grátis →</button>
          <button style={S.btnOutline}>Ver demo ↗</button>
        </div>

        {/* Social proof */}
        <div style={{ marginTop: 40, display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap" }}>
          {[
            { val: "$0", label: "para criar seu perfil" },
            { val: "50%", label: "do unlock vai pra você" },
            { val: "$16", label: "plano pro/mês" },
            { val: "1º", label: "no mundo a pagar o candidato" },
          ].map(s => (
            <div key={s.val} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: ACCENT }}>{s.val}</div>
              <div style={{ fontSize: 12, color: "rgba(226,232,240,0.4)", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <hr style={S.divider} />

      {/* Unique angle — CV monetization */}
      <section style={S.section}>
        <div style={{ background: `linear-gradient(135deg, ${ACCENT}12, ${ACCENT2}08)`, border: `0.5px solid ${ACCENT}30`, borderRadius: 24, padding: "40px 36px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: ACCENT, marginBottom: 12 }}>💡 Inovação exclusiva</div>
              <h2 style={{ fontSize: 32, fontWeight: 800, color: "#f8fafc", lineHeight: 1.2, marginBottom: 16 }}>
                A primeira plataforma que paga você por seu currículo
              </h2>
              <p style={{ fontSize: 15, color: "rgba(226,232,240,0.55)", lineHeight: 1.7, marginBottom: 24 }}>
                Você define o preço para desbloquear seus contatos — ex: $20. Quando uma empresa paga, <strong style={{ color: "#f8fafc" }}>você recebe $10 (50%)</strong> diretamente. Nenhuma outra plataforma no mundo faz isso.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { icon: "🔐", text: "Bloqueie parte ou todo o CV — contatos, experiências, formação" },
                  { icon: "💸", text: "Defina o preço: $5 a $500 — você controla" },
                  { icon: "✂️", text: "Split 50/50 — $10 para você, $10 para a plataforma" },
                  { icon: "🏦", text: "Pagamento via Stripe — saque direto na sua conta" },
                ].map(item => (
                  <div key={item.text} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 14, color: "rgba(226,232,240,0.65)" }}>
                    <span style={{ fontSize: 16 }}>{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
            <div>
              {/* Mock CV card */}
              <GlassCard style={{ borderRadius: 18 }}>
                <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: ACCENT, marginBottom: 12 }}>📋 CV de Ana Carvalho</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#f8fafc" }}>Senior Product Designer</div>
                <div style={{ fontSize: 12, color: "rgba(226,232,240,0.4)", marginTop: 4, marginBottom: 16 }}>Nubank · Curitiba, BR</div>

                {[
                  { label: "Resumo", public: true },
                  { label: "Habilidades", public: true },
                  { label: "Nubank — Experiência", public: true },
                  { label: "TOTVS — Experiência anterior", public: false },
                  { label: "Contatos (e-mail, telefone)", public: false },
                ].map(item => (
                  <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}>
                    <span style={{ fontSize: 12, color: item.public ? "rgba(226,232,240,0.7)" : "rgba(226,232,240,0.3)" }}>{item.label}</span>
                    {item.public
                      ? <span style={{ fontSize: 11, color: "#10b981", background: "rgba(16,185,129,0.12)", padding: "2px 8px", borderRadius: 10 }}>público</span>
                      : <span style={{ fontSize: 11, color: ACCENT, background: `${ACCENT}15`, padding: "2px 8px", borderRadius: 10 }}>🔒 $20</span>
                    }
                  </div>
                ))}
                <button style={{ ...S.btnPrimary, width: "100%", marginTop: 14, padding: "10px", fontSize: 13 }}>
                  Desbloquear tudo — $20
                </button>
                <div style={{ fontSize: 11, color: "rgba(226,232,240,0.35)", textAlign: "center", marginTop: 8 }}>
                  💚 $10 vão direto para Ana
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={S.section}>
        <div style={S.sectionTitle}>Tudo que você precisa</div>
        <div style={S.sectionSub}>Um mini site completo com tudo em um lugar só</div>
        <div style={S.grid3}>
          {[
            { icon: "🎨", color: ACCENT, title: "Design Apple Glass", desc: "Visual premium com glassmorphism. 8 cores de destaque, modo escuro/claro, 1/2/3 colunas." },
            { icon: "📋", color: "#10b981", title: "CV Profissional", desc: "CV completo com locks por seção. Contatos, experiências, formação, idiomas, publicações." },
            { icon: "🔗", color: ACCENT2, title: "Links & Paywall", desc: "Bio links, artigos, downloads e vídeos — com paywall integrado. Você define o preço." },
            { icon: "▶️", color: "#f59e0b", title: "Vídeos YouTube", desc: "Embed de vídeos do seu canal com verificação por backlink. Gratuitos ou pagos." },
            { icon: "📸", color: "#ec4899", title: "Feed de 7 dias", desc: "Posts com fotos que expiram automaticamente em 7 dias. Mantém o perfil sempre fresco." },
            { icon: "📍", color: "#ef4444", title: "Mapa integrado", desc: "Google Maps embed no seu mini site. Ideal para freelancers e empresas locais." },
            { icon: "🗂️", color: "#8b5cf6", title: "Diretório indexado", desc: "Seu perfil aparece no diretório do jobinlink.com e é indexado por Google." },
            { icon: "💼", color: "#f97316", title: "Mini site empresa", desc: "Empresas criam perfil com vagas, cultura, benefícios e dados da equipe." },
            { icon: "💰", color: "#10b981", title: "Split de receita", desc: "Candidate-se recebendo. 50% do unlock vai direto para você via Stripe." },
          ].map(feat => (
            <GlassCard key={feat.title}>
              <div style={{ ...S.iconBox, background: `${feat.color}18` }}>
                <span>{feat.icon}</span>
              </div>
              <div style={S.cardTitle}>{feat.title}</div>
              <div style={S.cardDesc}>{feat.desc}</div>
            </GlassCard>
          ))}
        </div>
      </section>

      <hr style={S.divider} />

      {/* Pricing */}
      <section style={S.section}>
        <div style={S.sectionTitle}>Preços simples</div>
        <div style={S.sectionSub}>Sem surpresas. Comece grátis.</div>

        {/* Billing toggle */}
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 36, alignItems: "center" }}>
          <span style={{ fontSize: 13, color: !billingYear ? "#f8fafc" : "rgba(226,232,240,0.4)" }}>Mensal</span>
          <div onClick={() => setBillingYear(!billingYear)} style={{
            width: 44, height: 24, borderRadius: 12, background: billingYear ? ACCENT : "rgba(255,255,255,0.12)",
            cursor: "pointer", position: "relative", transition: "background 0.2s",
          }}>
            <div style={{ position: "absolute", top: 3, left: billingYear ? 22 : 3, width: 18, height: 18, borderRadius: "50%", background: "#fff", transition: "left 0.2s" }} />
          </div>
          <span style={{ fontSize: 13, color: billingYear ? "#f8fafc" : "rgba(226,232,240,0.4)" }}>Anual <span style={{ color: "#10b981", fontSize: 11 }}>-20%</span></span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18, maxWidth: 860, margin: "0 auto" }}>
          {[
            {
              name: "Grátis", price: "$0", sub: "para sempre",
              accent: "rgba(226,232,240,0.2)",
              features: ["Mini site básico", "5 links", "CV público (sem locks)", "1 coluna", "Sem feed", "Sem paywall", "Sem split de receita"],
              cta: "Criar grátis",
            },
            {
              name: "Pro", price: `$${monthlyPrice.toFixed(2)}`, sub: "/mês",
              accent: ACCENT,
              highlight: true,
              features: ["Mini site completo", "Links ilimitados", "CV com cadeados por seção", "1/2/3 colunas + glassmorphism", "Feed de fotos 7 dias", "Paywall em conteúdos e vídeos", "Split 50/50 nas desbloqueios", "Canal YouTube verificado", "Indexado no diretório Jobinlink", "Mapa Google integrado", "Analytics de visitas"],
              cta: "Começar Pro →",
            },
            {
              name: "Empresa", price: "Sob consulta", sub: "",
              accent: ACCENT2,
              features: ["Tudo do Pro", "Mini site empresa completo", "Vagas ilimitadas com paywall", "Acesso ao diretório de candidatos", "Desbloqueio de CVs em massa", "Dashboard de recrutamento", "API integração ATS", "Suporte dedicado"],
              cta: "Falar com vendas",
            },
          ].map(plan => (
            <div key={plan.name} style={{
              borderRadius: 20, padding: 26,
              background: plan.highlight ? `${plan.accent}10` : "rgba(255,255,255,0.03)",
              border: `${plan.highlight ? "1.5px" : "0.5px"} solid ${plan.highlight ? plan.accent + "44" : "rgba(255,255,255,0.08)"}`,
              position: "relative",
            }}>
              {plan.highlight && (
                <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", fontSize: 11, fontWeight: 700, padding: "4px 14px", borderRadius: 20, background: plan.accent, color: "#fff", whiteSpace: "nowrap" }}>
                  Mais popular
                </div>
              )}
              <div style={{ fontSize: 14, fontWeight: 600, color: plan.accent, marginBottom: 8 }}>{plan.name}</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#f8fafc", lineHeight: 1 }}>{plan.price}</div>
              <div style={{ fontSize: 13, color: "rgba(226,232,240,0.35)", marginBottom: 20 }}>{plan.sub}</div>
              {plan.features.map(f => (
                <div key={f} style={{ display: "flex", gap: 8, fontSize: 13, color: "rgba(226,232,240,0.55)", marginBottom: 8 }}>
                  <span style={{ color: plan.accent }}>✓</span>{f}
                </div>
              ))}
              <button style={{
                width: "100%", marginTop: 20, padding: "12px", borderRadius: 12, border: plan.highlight ? "none" : `0.5px solid ${plan.accent}44`,
                background: plan.highlight ? plan.accent : "none",
                color: plan.highlight ? "#fff" : plan.accent,
                fontSize: 14, fontWeight: 600, cursor: "pointer",
                boxShadow: plan.highlight ? `0 0 24px ${plan.accent}44` : "none",
              }}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      <hr style={S.divider} />

      {/* Final CTA */}
      <section style={{ ...S.section, textAlign: "center" }}>
        <h2 style={{ fontSize: 40, fontWeight: 800, color: "#f8fafc", marginBottom: 16, letterSpacing: "-0.02em" }}>
          Pronto para ser pago por<br />
          <span style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            ser recrutado?
          </span>
        </h2>
        <p style={{ fontSize: 16, color: "rgba(226,232,240,0.45)", marginBottom: 32 }}>
          Crie seu perfil em 5 minutos. Sem cartão de crédito.
        </p>
        <button style={{ ...S.btnPrimary, padding: "16px 40px", fontSize: 16 }}>
          Criar meu jobinlink agora →
        </button>
      </section>

      <footer style={S.footer}>
        © 2025 Jobinlink · Curitiba, Brasil · O primeiro a pagar candidatos por seus CVs
      </footer>
    </div>
  );
}
