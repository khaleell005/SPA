import { useState, useEffect, useContext, createContext, useRef } from "react";

// ── Google Fonts injected once ──
const FontLink = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);
  return null;
};

// ── Global styles ──
const GlobalStyles = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      :root {
        --bg: #07090d;
        --surface: #0c1018;
        --surface2: #101620;
        --border: rgba(99,220,255,0.10);
        --border-h: rgba(99,220,255,0.28);
        --cyan: #63dcff;
        --amber: #f5a623;
        --green: #3dffa0;
        --text: #ddeef8;
        --muted: #526070;
        --nav-h: 68px;
      }
      html { scroll-behavior: smooth; }
      body {
        background: var(--bg);
        color: var(--text);
        font-family: 'DM Sans', sans-serif;
        font-weight: 300;
        overflow-x: hidden;
        min-height: 100vh;
      }
      @keyframes fadeUp {
        from { opacity:0; transform:translateY(22px); }
        to   { opacity:1; transform:translateY(0); }
      }
      @keyframes fadeIn {
        from { opacity:0; }
        to   { opacity:1; }
      }
      @keyframes slideRight {
        from { opacity:0; transform:translateX(-18px); }
        to   { opacity:1; transform:translateX(0); }
      }
      @keyframes pulse {
        0%,100% { opacity:1; transform:scale(1); }
        50%      { opacity:.4; transform:scale(.7); }
      }
      .anim-fadeUp   { animation: fadeUp   .65s ease both; }
      .anim-fadeIn   { animation: fadeIn   .5s ease both; }
      .anim-slideR   { animation: slideRight .6s ease both; }
      [data-delay="1"] { animation-delay:.1s; }
      [data-delay="2"] { animation-delay:.2s; }
      [data-delay="3"] { animation-delay:.35s; }
      [data-delay="4"] { animation-delay:.5s; }
      [data-delay="5"] { animation-delay:.65s; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);
  return null;
};

// ── App Context (state shared across pages) ──
const AppContext = createContext(null);
const useApp = () => useContext(AppContext);

// ── Router (hash-based, no external deps) ──
function useRouter() {
  const [page, setPage] = useState(() => window.location.hash.replace("#", "") || "home");
  useEffect(() => {
    const handler = () => setPage(window.location.hash.replace("#", "") || "home");
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);
  const navigate = (p) => { window.location.hash = p; };
  return { page, navigate };
}

// ── Small UI atoms ──
const Tag = ({ children, color = "cyan" }) => (
  <span style={{
    display: "inline-block",
    padding: "2px 10px",
    fontSize: ".72rem",
    letterSpacing: ".12em",
    textTransform: "uppercase",
    border: `1px solid var(--border-h)`,
    background: "rgba(99,220,255,.06)",
    color: `var(--${color})`,
    marginBottom: "1.2rem",
  }}>{children}</span>
);

const Heading = ({ children, size = "2.6rem", style: s }) => (
  <h2 style={{
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: `clamp(1.8rem, 5vw, ${size})`,
    letterSpacing: "-.03em",
    lineHeight: 1.05,
    ...s
  }}>{children}</h2>
);

const Outline = ({ children }) => (
  <span style={{ color: "transparent", WebkitTextStroke: "1.5px var(--cyan)" }}>{children}</span>
);

const Accent = ({ children, color = "amber" }) => (
  <span style={{ color: `var(--${color})` }}>{children}</span>
);

const Divider = () => (
  <div style={{ height: 1, background: "var(--border)", margin: "3.5rem 0" }} />
);

// ── Nav ──
function Nav({ page, navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useApp();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => setMenuOpen(false), [page]);

  const links = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "contact", label: "Contact" },
  ];

  const navStyle = {
    position: "fixed", top: 0, left: 0, right: 0,
    height: "var(--nav-h)",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 5%",
    background: scrolled ? "rgba(7,9,13,.96)" : "rgba(7,9,13,.6)",
    backdropFilter: "blur(20px)",
    borderBottom: "1px solid var(--border)",
    zIndex: 1000,
    transition: "background .3s",
  };

  return (
    <>
      <nav style={navStyle}>
        {/* Logo */}
        <button onClick={() => navigate("home")} style={{
          background: "none", border: "none", cursor: "pointer",
          fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.3rem",
          color: "var(--cyan)", letterSpacing: "-.02em",
        }}>
          Nexa<span style={{ color: "var(--amber)" }}>Flow</span>
        </button>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
          {links.map(l => (
            <button key={l.id} onClick={() => navigate(l.id)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: ".82rem", letterSpacing: ".08em", textTransform: "uppercase",
              color: page === l.id ? "var(--cyan)" : "var(--muted)",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: page === l.id ? 500 : 300,
              transition: "color .2s",
              padding: "4px 0",
              borderBottom: page === l.id ? "1px solid var(--cyan)" : "1px solid transparent",
            }}>{l.label}</button>
          ))}
        </div>

        {/* CTA */}
        <button onClick={() => navigate("contact")} style={{
          padding: ".5rem 1.4rem",
          border: "1px solid var(--cyan)",
          background: "none",
          color: "var(--cyan)",
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: ".8rem",
          letterSpacing: ".07em",
          textTransform: "uppercase",
          cursor: "pointer",
          clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)",
          transition: "all .25s",
        }}
          onMouseEnter={e => { e.target.style.background = "var(--cyan)"; e.target.style.color = "var(--bg)"; }}
          onMouseLeave={e => { e.target.style.background = "none"; e.target.style.color = "var(--cyan)"; }}
        >
          Get in Touch
        </button>
      </nav>
    </>
  );
}

// ── HOME PAGE ──
function HomePage({ navigate }) {
  const stats = [
    { num: "40K+", label: "Active Teams" },
    { num: "99.9%", label: "Uptime SLA" },
    { num: "3×", label: "Faster Delivery" },
    { num: "200+", label: "Integrations" },
  ];

  const features = [
    { icon: "⚡", title: "Real-Time Collab", desc: "Edit, comment, review together — no version conflicts, ever." },
    { icon: "🛡️", title: "Enterprise Security", desc: "SOC 2 Type II, end-to-end encryption, granular audit logs." },
    { icon: "🤖", title: "AI Automation", desc: "Let AI handle status updates, summaries, and sprint planning." },
    { icon: "📊", title: "Smart Analytics", desc: "Dashboards that surface velocity, blockers, and delivery health." },
    { icon: "🔗", title: "Deep Integrations", desc: "GitHub, Figma, Slack, Jira — connected in seconds." },
    { icon: "🌐", title: "Global Infra", desc: "20+ regions. Sub-50ms latency wherever your team works." },
  ];

  return (
    <div style={{ paddingTop: "var(--nav-h)" }}>
      {/* Hero */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        padding: "5rem 5% 5rem",
        position: "relative", overflow: "hidden",
      }}>
        {/* Grid bg */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(99,220,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(99,220,255,.06) 1px,transparent 1px)",
          backgroundSize: "55px 55px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%,black,transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%,black,transparent)",
        }} />
        {/* Glow */}
        <div style={{
          position: "absolute", width: 700, height: 700, borderRadius: "50%",
          background: "radial-gradient(circle,rgba(99,220,255,.07) 0%,transparent 70%)",
          top: "50%", left: "50%", transform: "translate(-50%,-50%)",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative", maxWidth: 860 }}>
          <div className="anim-fadeUp" style={{
            display: "inline-flex", alignItems: "center", gap: ".5rem",
            padding: "3px 12px", border: "1px solid var(--border)", fontSize: ".72rem",
            background: "rgba(99,220,255,.06)", color: "var(--cyan)",
            letterSpacing: ".12em", textTransform: "uppercase", marginBottom: "2rem",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--cyan)", animation: "pulse 2s infinite", display: "inline-block" }} />
            Now in public beta · v2.0
          </div>

          <Heading size="5.5rem" style={{ marginBottom: "1.5rem" }}>
            <div className="anim-fadeUp" data-delay="1">Build faster.</div>
            <div className="anim-fadeUp" data-delay="2"><Outline>Ship</Outline> <Accent>smarter.</Accent></div>
            <div className="anim-fadeUp" data-delay="3">Scale infinitely.</div>
          </Heading>

          <p className="anim-fadeUp" data-delay="3" style={{ fontSize: "1.05rem", color: "var(--muted)", maxWidth: 520, marginBottom: "2.5rem" }}>
            NexaFlow is the all-in-one platform that transforms how modern teams collaborate, build, and deliver products at scale.
          </p>

          <div className="anim-fadeUp" data-delay="4" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "4rem" }}>
            <Btn onClick={() => navigate("contact")}>Start for Free →</Btn>
            <BtnGhost onClick={() => navigate("work")}>See Our Work</BtnGhost>
          </div>

          {/* Stats */}
          <div className="anim-fadeUp" data-delay="5" style={{
            display: "flex", gap: "3rem", flexWrap: "wrap",
            paddingTop: "2rem", borderTop: "1px solid var(--border)",
          }}>
            {stats.map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.9rem", color: "var(--cyan)" }}>{s.num}</div>
                <div style={{ fontSize: ".75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".08em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "6rem 5%", borderTop: "1px solid var(--border)" }}>
        <Tag>// Core Features</Tag>
        <Heading style={{ marginBottom: ".75rem" }}>Everything your team needs.</Heading>
        <p style={{ color: "var(--muted)", maxWidth: 480, marginBottom: "3.5rem" }}>
          Purpose-built tools that cut through complexity and keep your team in flow.
        </p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: "1.5px", background: "var(--border)",
        }}>
          {features.map(f => (
            <FeatureCard key={f.title} icon={f.icon} title={f.title} desc={f.desc} />
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section style={{
        padding: "6rem 5%", textAlign: "center",
        background: "var(--surface)", borderTop: "1px solid var(--border)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle,rgba(99,220,255,.05) 0%,transparent 70%)",
          top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none",
        }} />
        <div style={{ position: "relative" }}>
          <Tag>// Get Started</Tag>
          <Heading style={{ marginBottom: "1rem" }}>Ready to enter the flow state?</Heading>
          <p style={{ color: "var(--muted)", marginBottom: "2.5rem" }}>Start free, no credit card required.</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Btn onClick={() => navigate("contact")}>Create Free Account</Btn>
            <BtnGhost onClick={() => navigate("about")}>Learn More</BtnGhost>
          </div>
        </div>
      </section>
    </div>
  );
}

// ── ABOUT PAGE ──
function AboutPage({ navigate }) {
  const team = [
    { initials: "AK", name: "Amara Khalid", role: "Co-founder & CEO", bio: "Former engineering lead at Stripe. Passionate about developer experience and team culture." },
    { initials: "DO", name: "David Osei", role: "CTO", bio: "Built distributed systems at scale for 10+ years. Obsessed with reliability and sub-millisecond performance." },
    { initials: "SM", name: "Sofia Martins", role: "Head of Product", bio: "Previously PM at Notion. Believes the best products feel invisible while solving real problems." },
    { initials: "RN", name: "Riku Nakamura", role: "Head of Design", bio: "Interaction designer turned product thinker. Advocates for radical simplicity in complex systems." },
  ];

  const values = [
    { icon: "🔭", title: "Clarity first", desc: "We make complex things simple. Every feature ships only when it's genuinely easier to use than the alternative." },
    { icon: "🤝", title: "Trust as default", desc: "We assume good intent — from teammates, from customers, from the work itself." },
    { icon: "🚀", title: "Bias to action", desc: "Decisions made with 70% of the information are almost always better than waiting for 100%." },
    { icon: "📐", title: "Craft matters", desc: "We care about the pixels, the words, the API response time. Details are the product." },
  ];

  return (
    <div style={{ paddingTop: "var(--nav-h)" }} className="anim-fadeIn">
      {/* Hero */}
      <section style={{ padding: "6rem 5% 4rem", borderBottom: "1px solid var(--border)" }}>
        <Tag>// About NexaFlow</Tag>
        <Heading size="4rem" style={{ maxWidth: 720, marginBottom: "1.5rem" }}>
          We're building the OS for <Accent color="cyan">high-performing teams.</Accent>
        </Heading>
        <p style={{ color: "var(--muted)", maxWidth: 580, fontSize: "1.05rem", lineHeight: 1.8 }}>
          Founded in 2022, NexaFlow started as an internal tool at a hypergrowth startup. We open-sourced the core in 2023 and have been building in public ever since. Today, over 40,000 teams across 80+ countries use NexaFlow to ship faster, with less chaos.
        </p>
      </section>

      {/* Values */}
      <section style={{ padding: "5rem 5%", borderBottom: "1px solid var(--border)" }}>
        <Tag color="amber">// Our Values</Tag>
        <Heading style={{ marginBottom: "3rem" }}>What we believe.</Heading>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "2rem" }}>
          {values.map(v => (
            <div key={v.title} style={{ padding: "2rem", background: "var(--surface)", border: "1px solid var(--border)", transition: "border-color .3s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border-h)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
            >
              <div style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>{v.icon}</div>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, marginBottom: ".5rem" }}>{v.title}</h3>
              <p style={{ fontSize: ".9rem", color: "var(--muted)", lineHeight: 1.7 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: "5rem 5%" }}>
        <Tag>// The Team</Tag>
        <Heading style={{ marginBottom: "3rem" }}>The people behind the product.</Heading>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1.5rem" }}>
          {team.map(m => (
            <div key={m.name} style={{
              padding: "2rem", background: "var(--surface)", border: "1px solid var(--border)",
              transition: "all .3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-h)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{
                width: 52, height: 52, marginBottom: "1.2rem",
                background: "linear-gradient(135deg,var(--cyan),var(--amber))",
                clipPath: "polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: ".9rem", color: "var(--bg)",
              }}>{m.initials}</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, marginBottom: ".2rem" }}>{m.name}</div>
              <div style={{ fontSize: ".78rem", color: "var(--amber)", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: ".75rem" }}>{m.role}</div>
              <p style={{ fontSize: ".88rem", color: "var(--muted)", lineHeight: 1.7 }}>{m.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ── WORK PAGE ──
function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Web App", "Dashboard", "Mobile", "API"];

  const projects = [
    { title: "Atlas — Fleet Management", category: "Dashboard", tag: "Dashboard", year: "2024", desc: "Real-time tracking and analytics dashboard for a logistics company managing 3,000+ vehicles.", color: "var(--cyan)" },
    { title: "Helio Pay", category: "Web App", tag: "Web App", year: "2024", desc: "B2B payment infrastructure with multi-currency support, custom webhooks, and fraud detection.", color: "var(--amber)" },
    { title: "Forma Health", category: "Mobile", tag: "Mobile", year: "2023", desc: "Telehealth platform enabling async consultations and AI-powered symptom triage for rural clinics.", color: "var(--green)" },
    { title: "Conduit API Gateway", category: "API", tag: "API", year: "2023", desc: "High-throughput API gateway handling 4M+ requests/day with rate limiting and observability built-in.", color: "var(--cyan)" },
    { title: "Ember CMS", category: "Web App", tag: "Web App", year: "2023", desc: "Headless CMS with live preview, visual block editor, and native Figma plugin integration.", color: "var(--amber)" },
    { title: "Lux Analytics", category: "Dashboard", tag: "Dashboard", year: "2022", desc: "Custom analytics suite for a luxury e-commerce brand — cohort analysis, LTV prediction, retention.", color: "var(--green)" },
  ];

  const filtered = activeFilter === "All" ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <div style={{ paddingTop: "var(--nav-h)" }} className="anim-fadeIn">
      <section style={{ padding: "6rem 5% 4rem", borderBottom: "1px solid var(--border)" }}>
        <Tag>// Our Work</Tag>
        <Heading size="4rem" style={{ marginBottom: "1rem" }}>
          Projects we're <Outline>proud of.</Outline>
        </Heading>
        <p style={{ color: "var(--muted)", maxWidth: 500 }}>
          A selection of client work and internal projects shipped over the last two years.
        </p>
      </section>

      <section style={{ padding: "4rem 5%" }}>
        {/* Filters */}
        <div style={{ display: "flex", gap: ".75rem", flexWrap: "wrap", marginBottom: "3rem" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{
              padding: ".4rem 1.1rem",
              border: `1px solid ${activeFilter === f ? "var(--cyan)" : "var(--border)"}`,
              background: activeFilter === f ? "rgba(99,220,255,.08)" : "none",
              color: activeFilter === f ? "var(--cyan)" : "var(--muted)",
              fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".78rem",
              letterSpacing: ".08em", textTransform: "uppercase",
              cursor: "pointer",
              clipPath: "polygon(5px 0%,100% 0%,calc(100% - 5px) 100%,0% 100%)",
              transition: "all .2s",
            }}>{f}</button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "1.5rem" }}>
          {filtered.map((p, i) => (
            <div key={p.title} style={{
              background: "var(--surface)", border: "1px solid var(--border)",
              padding: "2rem", position: "relative", overflow: "hidden",
              transition: "all .3s", cursor: "pointer",
              animation: `fadeUp .5s ${i * 0.08}s ease both`,
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = p.color.replace("var(--","rgba(").replace(")",", .3)").replace("rgba(--","var(--"); e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${p.color},transparent)` }} />
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem", alignItems: "flex-start" }}>
                <span style={{ fontSize: ".7rem", color: p.color, letterSpacing: ".1em", textTransform: "uppercase", border: "1px solid", padding: "2px 8px" }}>{p.tag}</span>
                <span style={{ fontSize: ".75rem", color: "var(--muted)" }}>{p.year}</span>
              </div>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "1.05rem", marginBottom: ".75rem" }}>{p.title}</h3>
              <p style={{ fontSize: ".87rem", color: "var(--muted)", lineHeight: 1.7 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ── CONTACT PAGE ──
function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (form.message.trim().length < 20) e.message = "Message must be at least 20 characters";
    return e;
  };

  const handleChange = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    if (errors[field]) setErrors(e => { const n = { ...e }; delete n[field]; return n; });
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSent(true);
  };

  const contacts = [
    { icon: "📧", label: "Email", value: "support@nexaflow.io" },
    { icon: "🐦", label: "Twitter", value: "@nexaflow" },
    { icon: "💼", label: "LinkedIn", value: "linkedin.com/company/nexaflow" },
    { icon: "📍", label: "HQ", value: "San Francisco, CA" },
  ];

  return (
    <div style={{ paddingTop: "var(--nav-h)" }} className="anim-fadeIn">
      <section style={{ padding: "6rem 5% 4rem", borderBottom: "1px solid var(--border)" }}>
        <Tag>// Get In Touch</Tag>
        <Heading size="4rem">Let's <Accent color="cyan">talk.</Accent></Heading>
        <p style={{ color: "var(--muted)", maxWidth: 480, marginTop: "1rem" }}>
          Whether it's a sales question, a bug report, or just an idea — we read every message.
        </p>
      </section>

      <section style={{ padding: "5rem 5%", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "5rem", alignItems: "start" }}>
        {/* Left */}
        <div>
          <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, marginBottom: "2rem" }}>Contact details</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {contacts.map(c => (
              <div key={c.label} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{
                  width: 40, height: 40, background: "var(--surface)", border: "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0,
                }}>{c.icon}</div>
                <div>
                  <div style={{ fontSize: ".72rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: ".2rem" }}>{c.label}</div>
                  <div style={{ fontSize: ".9rem" }}>{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        {sent ? (
          <div style={{ textAlign: "center", padding: "4rem 2rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem", animation: "fadeUp .6s ease both" }}>
            <div style={{
              width: 72, height: 72, border: "2px solid var(--green)",
              background: "rgba(61,255,160,.06)", display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: "1.8rem",
              clipPath: "polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)",
            }}>✓</div>
            <Heading size="1.8rem">Message sent!</Heading>
            <p style={{ color: "var(--muted)" }}>We'll be back in touch within 24 hours.</p>
            <Btn onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}>Send Another</Btn>
          </div>
        ) : (
          <div>
            <FormField label="Full Name" value={form.name} onChange={v => handleChange("name", v)} placeholder="Khaleel Ahmad" error={errors.name} />
            <FormField label="Email Address" value={form.email} onChange={v => handleChange("email", v)} placeholder="you@example.com" error={errors.email} type="email" />
            <FormField label="Subject" value={form.subject} onChange={v => handleChange("subject", v)} placeholder="What's this about?" error={errors.subject} />
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", fontSize: ".75rem", color: errors.message ? "var(--red,#ff4d6a)" : "var(--muted)", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: ".5rem" }}>Message</label>
              <textarea
                value={form.message}
                onChange={e => handleChange("message", e.target.value)}
                placeholder="Tell us more..."
                rows={5}
                style={{
                  width: "100%", background: "var(--surface)", border: `1px solid ${errors.message ? "rgba(255,77,106,.45)" : "var(--border)"}`,
                  color: "var(--text)", fontFamily: "'DM Sans',sans-serif", fontSize: ".9rem", fontWeight: 300,
                  padding: ".85rem 1rem", outline: "none", resize: "vertical",
                  transition: "border-color .2s",
                }}
                onFocus={e => e.target.style.borderColor = "var(--border-h)"}
                onBlur={e => e.target.style.borderColor = errors.message ? "rgba(255,77,106,.45)" : "var(--border)"}
              />
              {errors.message && <p style={{ fontSize: ".75rem", color: "#ff4d6a", marginTop: ".3rem" }}>{errors.message}</p>}
            </div>
            <Btn onClick={handleSubmit} style={{ width: "100%" }}>Send Message →</Btn>
          </div>
        )}
      </section>
    </div>
  );
}

// ── Shared sub-components ──
function FeatureCard({ icon, title, desc }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      style={{ background: hov ? "var(--surface2)" : "var(--surface)", padding: "2.5rem", position: "relative", overflow: "hidden", transition: "background .3s", cursor: "default" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,var(--cyan),transparent)", transform: hov ? "scaleX(1)" : "scaleX(0)", transformOrigin: "left", transition: "transform .4s ease" }} />
      <div style={{
        width: 46, height: 46, border: "1px solid var(--border)", display: "flex", alignItems: "center",
        justifyContent: "center", fontSize: "1.3rem", marginBottom: "1.5rem",
        clipPath: "polygon(5px 0%,100% 0%,calc(100% - 5px) 100%,0% 100%)",
        background: "rgba(99,220,255,.05)",
      }}>{icon}</div>
      <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, marginBottom: ".6rem" }}>{title}</h3>
      <p style={{ fontSize: ".87rem", color: "var(--muted)", lineHeight: 1.7 }}>{desc}</p>
    </div>
  );
}

function Btn({ children, onClick, style: s }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        padding: ".85rem 2rem", background: hov ? "var(--amber)" : "var(--cyan)",
        color: "var(--bg)", border: "none", fontFamily: "'Syne',sans-serif", fontWeight: 700,
        fontSize: ".88rem", letterSpacing: ".06em", textTransform: "uppercase",
        clipPath: "polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)",
        cursor: "pointer", transform: hov ? "translateY(-2px)" : "none",
        transition: "all .25s", ...s,
      }}
    >{children}</button>
  );
}

function BtnGhost({ children, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        padding: ".85rem 2rem", background: "none",
        border: `1px solid ${hov ? "var(--cyan)" : "var(--border)"}`,
        color: hov ? "var(--cyan)" : "var(--text)",
        fontFamily: "'Syne',sans-serif", fontWeight: 700,
        fontSize: ".88rem", letterSpacing: ".06em", textTransform: "uppercase",
        clipPath: "polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)",
        cursor: "pointer", transform: hov ? "translateY(-2px)" : "none",
        transition: "all .25s",
      }}
    >{children}</button>
  );
}

function FormField({ label, value, onChange, placeholder, error, type = "text" }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: "1.4rem" }}>
      <label style={{ display: "block", fontSize: ".75rem", color: focused ? "var(--cyan)" : error ? "#ff4d6a" : "var(--muted)", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: ".5rem", transition: "color .2s" }}>{label}</label>
      <input
        type={type} value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%", background: "var(--surface)", border: `1px solid ${error ? "rgba(255,77,106,.45)" : focused ? "var(--border-h)" : "var(--border)"}`,
          color: "var(--text)", fontFamily: "'DM Sans',sans-serif", fontSize: ".92rem", fontWeight: 300,
          padding: ".85rem 1rem", outline: "none", transition: "border-color .2s",
        }}
      />
      {error && <p style={{ fontSize: ".74rem", color: "#ff4d6a", marginTop: ".3rem" }}>✕ {error}</p>}
    </div>
  );
}

// ── ROOT APP ──
export default function App() {
  const { page, navigate } = useRouter();
  const [theme] = useState("dark");
  const toggleTheme = () => {};

  const pageMap = {
    home: <HomePage navigate={navigate} />,
    about: <AboutPage navigate={navigate} />,
    work: <WorkPage />,
    contact: <ContactPage />,
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme }}>
      <FontLink />
      <GlobalStyles />
      <Nav page={page} navigate={navigate} />
      <main key={page} style={{ animation: "fadeIn .4s ease both" }}>
        {pageMap[page] || pageMap.home}
      </main>
    </AppContext.Provider>
  );
}
