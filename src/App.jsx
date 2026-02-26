import { useState, useEffect, useRef } from "react";
import logo from './assets/logo.jpg'
import one from './assets/one.jpg'
import two from './assets/two.jpg'
import three from './assets/three.jpg'
import four from './assets/four.jpg'
import five from './assets/five.jpg'
import six from './assets/six.jpg'
import t1 from './assets/t1.jpg'
import t2 from './assets/t2.jpg'
import t3 from './assets/t3.jpg'
import t4 from './assets/t4.jpg'



// ─── Utility: useInView hook ───────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ─── Reveal wrapper ────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Palette & global styles ───────────────────────────────────────────────
const G = {
  bg: "#0d0d0d",
  card: "#161616",
  cardHover: "#1e1e1e",
  glass: "rgba(255,255,255,0.04)",
  border: "rgba(255,255,255,0.08)",
  gold: "#c9a84c",
  goldLight: "#e8c97a",
  crimson: "#c0392b",
  text: "#f0ece4",
  muted: "#7a7570",
  accent: "#c9a84c",
};

const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: ${G.bg}; color: ${G.text}; font-family: 'DM Sans', sans-serif; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #0d0d0d; }
  ::-webkit-scrollbar-thumb { background: ${G.gold}; border-radius: 2px; }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes pulseGold {
    0%, 100% { box-shadow: 0 0 0 0 rgba(201,168,76,0.4); }
    50% { box-shadow: 0 0 0 12px rgba(201,168,76,0); }
  }
  @keyframes heroReveal {
    from { opacity: 0; transform: translateY(60px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes lineExpand {
    from { width: 0; }
    to { width: 80px; }
  }
`;

// ─── Navigation ────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = ["Classes", "Pricing", "Trainers", "Testimonials", "Contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
      background: scrolled ? "rgba(13,13,13,0.88)" : "transparent",
      borderBottom: scrolled ? `1px solid ${G.border}` : "1px solid transparent",
      transition: "all 0.4s ease",
      padding: "0 5vw",
    }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", height: 70, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <div className="flex mt-20" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 700, letterSpacing: "0.15em" }}>
          <span style={{ color: G.gold }}>AGNI</span>
          <span style={{ color: G.text, marginLeft: 8 }}>FITNESS </span>
          <span style={{marginLeft:8}} ><img className="w-10 h-10 rounded-full" src={logo} alt="" /></span>
       
        </div>

        {/* Desktop Links */}
        <div style={{ display: "flex", gap: 36, alignItems: "center" }} className="desktop-nav">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{
              color: G.muted, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase",
              textDecoration: "none", transition: "color 0.3s",
              fontWeight: 500,
            }}
              onMouseEnter={e => e.target.style.color = G.gold}
              onMouseLeave={e => e.target.style.color = G.muted}
            >{l}</a>
          ))}
          <a href="#contact" style={{
            background: G.gold, color: "#0d0d0d", padding: "8px 22px",
            fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase",
            textDecoration: "none", transition: "all 0.3s",
          }}
            onMouseEnter={e => { e.target.style.background = G.goldLight; e.target.style.transform = "scale(1.04)"; }}
            onMouseLeave={e => { e.target.style.background = G.gold; e.target.style.transform = "scale(1)"; }}
          >Join Now</a>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", cursor: "pointer", color: G.text, display: "none" }} className="hamburger">
          <div style={{ width: 24, height: 2, background: G.gold, marginBottom: 5, transition: "all 0.3s", transform: open ? "rotate(45deg) translateY(7px)" : "none" }} />
          <div style={{ width: 24, height: 2, background: G.gold, marginBottom: 5, opacity: open ? 0 : 1 }} />
          <div style={{ width: 24, height: 2, background: G.gold, transition: "all 0.3s", transform: open ? "rotate(-45deg) translateY(-7px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: "rgba(13,13,13,0.97)", padding: "20px 5vw 30px", borderTop: `1px solid ${G.border}` }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} style={{
              display: "block", color: G.text, textDecoration: "none", padding: "12px 0",
              fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase",
              borderBottom: `1px solid ${G.border}`,
            }}>{l}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden", padding: "0 5vw",
    }}>
      {/* Dramatic background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(201,168,76,0.08) 0%, transparent 70%)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 50% 40% at 20% 80%, rgba(192,57,43,0.06) 0%, transparent 60%)",
        }} />
        {/* Grid lines */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }} />
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1, width: "100%" }}>
        <div style={{ maxWidth: 800 }}>
          {/* Eyebrow */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 32,
            animation: "heroReveal 0.8s ease 0.2s both",
          }}>
            <div style={{ width: 40, height: 1, background: G.gold }} />
            <span style={{ color: G.gold, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 500 }}>
              Gwarko,Lalitpur
            </span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(52px, 8vw, 100px)",
            fontWeight: 300, lineHeight: 1.0,
            letterSpacing: "-0.02em",
            animation: "heroReveal 0.9s ease 0.35s both",
            marginBottom: 8,
          }}>
            <span style={{ display: "block", color: G.text }}>FORGE YOUR</span>
            <span style={{ display: "block", color: "transparent", WebkitTextStroke: `1px ${G.gold}`, fontWeight: 600 }}>
              LEGACY.
            </span>
          </h1>

          {/* Sub */}
          <p style={{
            color: G.muted, fontSize: "clamp(15px, 1.5vw, 18px)", lineHeight: 1.7,
            maxWidth: 520, marginTop: 28, marginBottom: 48,
            animation: "heroReveal 0.9s ease 0.5s both",
            fontWeight: 300,
          }}>
            Where elite athletes and ambitious beginners converge. Precision training, world-class coaches, and an environment designed for one outcome—excellence.
          </p>

          {/* CTAs */}
          <div style={{
            display: "flex", gap: 16, flexWrap: "wrap",
            animation: "heroReveal 0.9s ease 0.65s both",
          }}>
            <a href="#contact" style={{
              display: "inline-block",
              background: G.gold, color: "#0d0d0d",
              padding: "16px 40px", fontSize: 13, fontWeight: 700,
              letterSpacing: "0.15em", textTransform: "uppercase",
              textDecoration: "none", transition: "all 0.3s",
              animation: "pulseGold 2.5s ease 2s infinite",
            }}
              onMouseEnter={e => { e.target.style.background = G.goldLight; e.target.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.target.style.background = G.gold; e.target.style.transform = "translateY(0)"; }}
            >
              Start Today
            </a>
            <a href="#classes" style={{
              display: "inline-block",
              border: `1px solid ${G.border}`, color: G.text,
              padding: "16px 40px", fontSize: 13, fontWeight: 500,
              letterSpacing: "0.15em", textTransform: "uppercase",
              textDecoration: "none", transition: "all 0.3s",
            }}
              onMouseEnter={e => { e.target.style.borderColor = G.gold; e.target.style.color = G.gold; }}
              onMouseLeave={e => { e.target.style.borderColor = G.border; e.target.style.color = G.text; }}
            >
              Explore Classes
            </a>
          </div>

          {/* Stats */}
          <div style={{
            display: "flex", gap: 48, marginTop: 72, flexWrap: "wrap",
            animation: "heroReveal 0.9s ease 0.8s both",
          }}>
            {[["2,400+", "Active Members"], ["18", "Elite Trainers"], ["97%", "Goal Achievement"]].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 600, color: G.gold, lineHeight: 1 }}>{num}</div>
                <div style={{ color: G.muted, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 6 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        animation: "heroReveal 1s ease 1.2s both",
      }}>
        <span style={{ color: G.muted, fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: `linear-gradient(${G.gold}, transparent)` }} />
      </div>
    </section>
  );
}

// ─── Section Header ────────────────────────────────────────────────────────
function SectionHeader({ eyebrow, title, subtitle, align = "left" }) {
  return (
    <Reveal>
      <div style={{ textAlign: align, marginBottom: 64 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 16, justifyContent: align === "center" ? "center" : "flex-start" }}>
          <div style={{ width: 32, height: 1, background: G.gold }} />
          <span style={{ color: G.gold, fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase" }}>{eyebrow}</span>
          <div style={{ width: 32, height: 1, background: G.gold }} />
        </div>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(36px, 5vw, 58px)",
          fontWeight: 400, lineHeight: 1.1,
          color: G.text, marginBottom: 16,
        }}>{title}</h2>
        {subtitle && <p style={{ color: G.muted, fontSize: 16, lineHeight: 1.7, maxWidth: 500, margin: align === "center" ? "0 auto" : "0" }}>{subtitle}</p>}
      </div>
    </Reveal>
  );
}

// ─── Classes ───────────────────────────────────────────────────────────────
const classes = [
  { icon: one , name: "HIIT Ignition", level: "All Levels", duration: "45 min", desc: "High-intensity intervals designed to torch calories and build explosive power. No mercy, all results." },
  { icon: two, name: "Power Strength", level: "Intermediate", duration: "60 min", desc: "Compound barbell movements guided by precision coaching. Build the foundation of a champion." },
  { icon: three, name: "Flow & Restore", level: "All Levels", duration: "50 min", desc: "Mobility, breath, and mindful movement. The secret weapon of all the  elite performers and foundation of champion." },
  { icon: four, name: "Combat Cardio", level: "All Levels", duration: "45 min", desc: "Boxing and kickboxing combinations that build coordination, confidence." },
  { icon: five, name: "Metabolic Burn", level: "Advanced", duration: "40 min", desc: "Circuit-based training that keeps your metabolism elevated for hours post-session." },
  { icon: six , name: "Functional Edge", level: "Intermediate", duration: "55 min", desc: "Real-world athleticism. Mobility, stability, agility—movements that carry into everything." },
];

function ClassCard({ c, delay }) {
  const [hover, setHover] = useState(false);
  return (
    <Reveal delay={delay}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          background: hover ? G.cardHover : G.card,
          border: `1px solid ${hover ? G.gold + "55" : G.border}`,
          padding: "36px 32px",
          cursor: "default",
          transition: "all 0.35s ease",
          transform: hover ? "translateY(-6px)" : "translateY(0)",
          position: "relative", overflow: "hidden",
        }}
      >
        {hover && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${G.gold}, transparent)` }} />}
        <div style={{ fontSize: 32, marginBottom: 20 }}> <img className="w-full h-70" src={c.icon} alt="" /> </div>
        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 600, color: G.text, marginBottom: 8 }}>{c.name}</h3>
        <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
          <span style={{ color: G.gold, fontSize: 12, letterSpacing: "0.1em" }}>{c.level}</span>
          <span style={{ color: G.muted, fontSize: 12 }}>·</span>
          <span style={{ color: G.muted, fontSize: 12 }}>{c.duration}</span>
        </div>
        <p style={{ color: G.muted, fontSize: 14, lineHeight: 1.7 }}>{c.desc}</p>
        <div style={{ marginTop: 24, color: G.gold, fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
          Book Class
          <span style={{ transition: "transform 0.3s", transform: hover ? "translateX(4px)" : "none" }}>→</span>
        </div>
      </div>
    </Reveal>
  );
}

function Classes() {
  return (
    <section id="classes" style={{ padding: "120px 5vw", background: G.bg }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <SectionHeader eyebrow="Training" title="Signature Classes" subtitle="Every session is engineered by elite coaches to push boundaries and produce measurable results." align="center" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 2 }}>
          {classes.map((c, i) => <ClassCard key={c.name} c={c} delay={i * 0.1} />)}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ───────────────────────────────────────────────────────────────
const plans = [
  { name: "Essential", price: 1200, period: "mo", features: ["Gym Access (6AM–10PM)", "2 Group Classes/Week", "Locker Room Access", "App Tracking"], cta: "Get Started" },
  { name: "Pro", price: 1800, period: "mo", popular: true, features: ["24/7 Gym Access", "Unlimited Classes", "1 PT Session/Month", "Nutrition Guidance", "Guest Passes (2/mo)"], cta: "Most Popular" },
  { name: "Elite", price: 2500, period: "mo", features: ["Everything in Pro", "4 PT Sessions/Month", "Recovery Suite Access", "Priority Booking", "Concierge Service", "Annual Assessment"], cta: "Go Elite" },
];

function PricingCard({ plan, delay }) {
  const [hover, setHover] = useState(false);
  return (
    <Reveal delay={delay}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          background: plan.popular ? `linear-gradient(160deg, #1a1608 0%, #161616 100%)` : G.card,
          border: `1px solid ${plan.popular ? G.gold : hover ? G.border + "aa" : G.border}`,
          padding: "48px 36px",
          position: "relative", overflow: "hidden",
          transform: plan.popular ? "scale(1.03)" : hover ? "translateY(-4px)" : "none",
          transition: "all 0.35s ease",
          boxShadow: plan.popular ? `0 0 60px rgba(201,168,76,0.1)` : "none",
        }}
      >
        {plan.popular && (
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 3,
            background: `linear-gradient(90deg, transparent, ${G.gold}, transparent)`,
          }} />
        )}
        {plan.popular && (
          <div style={{
            position: "absolute", top: 20, right: 20,
            background: G.gold, color: "#0d0d0d",
            fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
            padding: "4px 10px", textTransform: "uppercase",
          }}>Recommended</div>
        )}
        <div style={{ color: G.muted, fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>{plan.name}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 32 }}>
          <span style={{ color: G.gold, fontSize: 14, fontWeight: 500 }}>रु</span>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 56, fontWeight: 600, color: G.text, lineHeight: 1 }}>{plan.price}</span>
          <span style={{ color: G.muted, fontSize: 14 }}>/{plan.period}</span>
        </div>
        <div style={{ borderTop: `1px solid ${G.border}`, paddingTop: 28, marginBottom: 32 }}>
          {plan.features.map(f => (
            <div key={f} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
              <span style={{ color: G.gold, fontSize: 14, marginTop: 1, flexShrink: 0 }}>✦</span>
              <span style={{ color: G.text, fontSize: 14, lineHeight: 1.5 }}>{f}</span>
            </div>
          ))}
        </div>
        <button style={{
          width: "100%", padding: "14px",
          background: plan.popular ? G.gold : "transparent",
          color: plan.popular ? "#0d0d0d" : G.gold,
          border: `1px solid ${G.gold}`,
          fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
          cursor: "pointer", transition: "all 0.3s",
        }}
          onMouseEnter={e => { e.target.style.background = G.goldLight; e.target.style.color = "#0d0d0d"; }}
          onMouseLeave={e => { e.target.style.background = plan.popular ? G.gold : "transparent"; e.target.style.color = plan.popular ? "#0d0d0d" : G.gold; }}
        >{plan.cta}</button>
      </div>
    </Reveal>
  );
}

function Pricing() {
  return (
    <section id="pricing" style={{ padding: "120px 5vw", background: "#0a0a0a" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <SectionHeader eyebrow="Membership" title="Choose Your Path" subtitle="No contracts. No complexity. Just results." align="center" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 2, alignItems: "start" }}>
          {plans.map((p, i) => <PricingCard key={p.name} plan={p} delay={i * 0.15} />)}
        </div>
      </div>
    </section>
  );
}

// ─── Trainers ──────────────────────────────────────────────────────────────
const trainers = [
  { name: "Marcus Vance", role: "Strength & Conditioning", bio: "Former Olympic strength coach with 15 years shaping champions across professional sports.", initials: t1 , bg: "linear-gradient(135deg, #1a1208, #2a2010)" },
  { name: "Aria Santos", role: "HIIT & Functional Training", bio: "Triathlete and certified kinesiologist. Transforms athletes at every level .", initials: t2, bg: "linear-gradient(135deg, #12181a, #102020)" },
  { name: "Devon Mercer", role: "Yoga & Mobility", bio: "500-hr certified teacher trained in Mysore. Expert in performance recovery and fascia release.", initials: t3, bg: "linear-gradient(135deg, #18120a, #201808)" },
  { name: "Kayla Brooks", role: "Combat & Cardio", bio: "Professional boxing background. Builds resilience, coordination, and confidence through movement.", initials: t4, bg: "linear-gradient(135deg, #16120a, #201508)" },
];

function TrainerCard({ t, delay }) {
  const [hover, setHover] = useState(false);
  return (
    <Reveal delay={delay}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          border: `1px solid ${hover ? G.gold + "44" : G.border}`,
          overflow: "hidden", transition: "all 0.35s ease",
          transform: hover ? "translateY(-6px)" : "none",
        }}
      >
        {/* Avatar area */}
        <div style={{
          background: t.bg, height: 260,
          display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative", overflow: "hidden",
        }}>
          
            <img src={t.initials} alt="" />
          </div>
          {hover && (
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to top, rgba(201,168,76,0.05), transparent)",
            }} />
          )}
        </div>

        <div style={{ padding: "28px 28px 32px", background: G.card }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, color: G.text, marginBottom: 4 }}>{t.name}</h3>
          <div style={{ color: G.gold, fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>{t.role}</div>
          <p style={{ color: G.muted, fontSize: 14, lineHeight: 1.7 }}>{t.bio}</p>
          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            {["IG", "TW", "LI"].map(s => (
              <button key={s} style={{
                background: "transparent", border: `1px solid ${G.border}`,
                color: G.muted, width: 32, height: 32, fontSize: 10,
                fontWeight: 600, letterSpacing: "0.05em", cursor: "pointer",
                transition: "all 0.3s",
              }}
                onMouseEnter={e => { e.target.style.borderColor = G.gold; e.target.style.color = G.gold; }}
                onMouseLeave={e => { e.target.style.borderColor = G.border; e.target.style.color = G.muted; }}
              >{s}</button>
            ))}
          </div>
        </div>
      
    </Reveal>
  );
}

function Trainers() {
  return (
    <section id="trainers" style={{ padding: "120px 5vw", background: G.bg }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <SectionHeader eyebrow="Coaches" title="Elite Trainers" subtitle="Experts who don't just instruct—they transform." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 2 }}>
          {trainers.map((t, i) => <TrainerCard key={t.name} t={t} delay={i * 0.1} />)}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ──────────────────────────────────────────────────────────
const testimonials = [
  { name: "Jordan T.", role: "Member since 2022", quote: "I've been to gyms across three countries. ONYX ELITE is in a different category entirely.", stars: 5 },
  { name: "Simone R.", role: "Pro plan member", quote: "Lost 28lbs in 4 months. My coach didn't just change my physique—she changed my entire outlook.", stars: 5 },
  { name: "Marcus H.", role: "Elite member", quote: "The recovery suite alone is worth the price. I train harder because I recover smarter.", stars: 5 },
  { name: "Priya K.", role: "Member since 2023", quote: "The energy here is unlike anything else. Everyone is serious, but the community is incredibly supportive.", stars: 5 },
  { name: "Alex W.", role: "Essential member", quote: "I've hit fitness goals I'd given up on years ago. The trainers here are genuinely invested in your progress.", stars: 5 },
  { name: "Nadia P.", role: "Pro plan member", quote: "World-class facilities, world-class coaches. Worth every single penny.", stars: 5 },
];

function TestimonialCard({ t }) {
  return (
    <div style={{
      background: G.card, border: `1px solid ${G.border}`,
      padding: "36px 32px", width: 320, flexShrink: 0,
      margin: "0 12px",
    }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
        {Array(t.stars).fill(0).map((_, i) => <span key={i} style={{ color: G.gold, fontSize: 14 }}>★</span>)}
      </div>
      <p style={{ color: G.text, fontSize: 15, lineHeight: 1.7, marginBottom: 24, fontStyle: "italic" }}>"{t.quote}"</p>
      <div style={{ borderTop: `1px solid ${G.border}`, paddingTop: 20 }}>
        <div style={{ color: G.text, fontWeight: 600, fontSize: 14 }}>{t.name}</div>
        <div style={{ color: G.muted, fontSize: 12, marginTop: 2, letterSpacing: "0.08em" }}>{t.role}</div>
      </div>
    </div>
  );
}

function Testimonials() {
  const doubled = [...testimonials, ...testimonials];
  return (
    <section id="testimonials" style={{ padding: "120px 0", background: "#0a0a0a", overflow: "hidden" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 5vw" }}>
        <SectionHeader eyebrow="Success Stories" title={<>Real Members,<br />Real Results</>} align="center" />
      </div>
      <div style={{ overflow: "hidden" }}>
        <div style={{ display: "flex", animation: "marquee 40s linear infinite" }}>
          {doubled.map((t, i) => <TestimonialCard key={i} t={t} />)}
        </div>
      </div>
    </section>
  );
}

// ─── Contact / Booking ─────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", interest: "", message: "" });
  const [sent, setSent] = useState(false);

  const inputStyle = {
    width: "100%", background: "#111", border: `1px solid ${G.border}`,
    color: G.text, padding: "14px 16px", fontSize: 14,
    outline: "none", transition: "border-color 0.3s",
    fontFamily: "'DM Sans', sans-serif",
  };

  return (
    <section id="contact" style={{ padding: "120px 5vw", background: G.bg }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>

          {/* Left: Book a Tour */}
          <Reveal>
            <div>
              <SectionHeader eyebrow="Visit Us" title={<>Book a<br />Free Tour</>} subtitle="See what elite training looks like up close. No commitment required—just curiosity." />
              <div style={{ marginTop: -20 }}>
                {[
                  ["📍", "Location", "Gwarko, Lalitpur District"],
                  ["🕐", "Hours", "Mon–Fri 5AM–11PM · Sat–Sun 6AM–10PM"],
                  ["📞", "Call Us", "+977 9787236828"],
                  ["📩", "Email", "hello@agni.com"],
                ].map(([icon, label, val]) => (
                  <div key={label} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 28 }}>
                    <div style={{
                      width: 44, height: 44, flexShrink: 0,
                      background: "rgba(201,168,76,0.08)", border: `1px solid ${G.gold}22`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 18,
                    }}>{icon}</div>
                    <div>
                      <div style={{ color: G.muted, fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
                      <div style={{ color: G.text, fontSize: 14 }}>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: Form */}
          <Reveal delay={0.2}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "80px 40px", border: `1px solid ${G.gold}44`, background: "rgba(201,168,76,0.04)" }}>
                <div style={{ fontSize: 40, marginBottom: 20 }}>✦</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: G.gold, marginBottom: 12 }}>Message Received</h3>
                <p style={{ color: G.muted, fontSize: 14, lineHeight: 1.7 }}>We'll be in touch within 24 hours to schedule your visit.</p>
              </div>
            ) : (
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, marginBottom: 2 }}>
                  <input
                    placeholder="Full Name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = G.gold + "88"}
                    onBlur={e => e.target.style.borderColor = G.border}
                  />
                  <input
                    placeholder="Email Address"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = G.gold + "88"}
                    onBlur={e => e.target.style.borderColor = G.border}
                  />
                </div>
                <select
                  value={form.interest}
                  onChange={e => setForm({ ...form, interest: e.target.value })}
                  style={{ ...inputStyle, marginBottom: 2, appearance: "none" }}
                  onFocus={e => e.target.style.borderColor = G.gold + "88"}
                  onBlur={e => e.target.style.borderColor = G.border}
                >
                  <option value="">Area of Interest</option>
                  <option>Book a Tour</option>
                  <option>Membership Inquiry</option>
                  <option>Personal Training</option>
                  <option>Corporate Membership</option>
                </select>
                <textarea
                  placeholder="Tell us about your goals..."
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  style={{ ...inputStyle, resize: "vertical", marginBottom: 2 }}
                  onFocus={e => e.target.style.borderColor = G.gold + "88"}
                  onBlur={e => e.target.style.borderColor = G.border}
                />
                <button
                  onClick={() => { if (form.name && form.email) setSent(true); }}
                  style={{
                    width: "100%", padding: "16px",
                    background: G.gold, color: "#0d0d0d",
                    border: "none", fontSize: 13, fontWeight: 700,
                    letterSpacing: "0.15em", textTransform: "uppercase",
                    cursor: "pointer", transition: "all 0.3s",
                  }}
                  onMouseEnter={e => e.target.style.background = G.goldLight}
                  onMouseLeave={e => e.target.style.background = G.gold}
                >
                  Send Message
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div > div { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#080808", borderTop: `1px solid ${G.border}`, padding: "48px 5vw" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 700, letterSpacing: "0.15em" }}>
          <span style={{ color: G.gold }}>AGNI</span>
          <span style={{ color: G.text, marginLeft: 8 }}>FITNESS</span>
        </div>
        <p style={{ color: G.muted, fontSize: 13 }}>© 2025 AGNI FITNESS CLUB. All rights reserved.</p>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy", "Terms", "Careers"].map(l => (
            <a key={l} href="#" style={{ color: G.muted, fontSize: 12, textDecoration: "none", letterSpacing: "0.1em", transition: "color 0.3s" }}
              onMouseEnter={e => e.target.style.color = G.gold}
              onMouseLeave={e => e.target.style.color = G.muted}
            >{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────
export default function OnyxElite() {
  return (
    <>
      <style>{globalStyle}</style>
      <Nav />
      <Hero />
      <Classes />
      <Pricing />
      <Trainers />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}