import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

// ─── NAVBAR (shared component — will be extracted later) ───────────────────
function Navbar({ activePage = "home" }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setDropdownOpen(false);
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const navLinks = [
    { label: "Home",         path: "/dashboard",      icon: "home" },
    { label: "AgriTrend",    path: "/agritrend",      icon: "trending_up" },
    { label: "Ask Krishi AI",path: "/ask-krishi-ai",  icon: "psychology" },
    { label: "Scheme Radar", path: "/scheme-radar",   icon: "policy" },
    { label: "Crop Tracker", path: "/crop-tracker",   icon: "grass" },
  ];

  const profileLinks = [
    { label: "My Profile",        path: "/my-profile",         icon: "person" },
    { label: "Diagnose & Protect",path: "/diagnose-protect",   icon: "biotech" },
    { label: "Grow Smart",        path: "/grow-smart",         icon: "eco" },
    { label: "Earn More",         path: "/earn-more",          icon: "storefront" },
  ];

  return (
    <>
      <style>{`
        .nav-link { position: relative; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: rgba(255,255,255,0.55); text-decoration: none; padding: 6px 2px; transition: color 0.2s; }
        .nav-link::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 2px; background: #4ade80; border-radius: 2px; transition: width 0.25s cubic-bezier(.22,1,.36,1); }
        .nav-link:hover { color: rgba(255,255,255,0.9); }
        .nav-link:hover::after { width: 100%; }
        .nav-link.active { color: #4ade80; }
        .nav-link.active::after { width: 100%; }
        .dropdown-menu { position: absolute; top: calc(100% + 14px); right: 0; width: 230px; background: rgba(10,26,14,0.97); backdrop-filter: blur(24px); border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; padding: 8px; box-shadow: 0 28px 64px rgba(0,0,0,0.35); z-index: 200; animation: dropIn 0.22s cubic-bezier(.22,1,.36,1) both; }
        @keyframes dropIn { from { opacity: 0; transform: translateY(-10px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .d-item { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 12px; color: rgba(255,255,255,0.8); font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.8rem; font-weight: 600; cursor: pointer; transition: background 0.15s, color 0.15s; text-decoration: none; border: none; background: none; width: 100%; text-align: left; }
        .d-item:hover { background: rgba(255,255,255,0.08); color: #fff; }
        .d-item.danger { color: #fca5a5; }
        .d-item.danger:hover { background: rgba(220,38,38,0.15); }
        .d-divider { height: 1px; background: rgba(255,255,255,0.07); margin: 6px 0; }
        .mob-item { display: flex; align-items: center; gap-10px; padding: 12px 16px; color: rgba(255,255,255,0.8); font-family: 'Plus Jakarta Sans',sans-serif; font-size:0.85rem; font-weight:600; border-radius:12px; text-decoration:none; cursor:pointer; transition: background 0.15s; }
        .mob-item:hover { background: rgba(255,255,255,0.08); color:#fff; }
        @keyframes mobSlide { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
        .mob-menu { animation: mobSlide 0.2s ease both; }
      `}</style>

      {/* Top Navbar */}
      <nav style={{
        position: "fixed", top: 0, width: "100%", zIndex: 50,
        background: "rgba(10,26,14,0.82)",
        backdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        boxShadow: "0 4px 40px rgba(0,0,0,0.18)",
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", height: 68 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => navigate("/dashboard")}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(74,222,128,0.15)", border: "1.5px solid rgba(74,222,128,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span className="mat-icon mat-icon-filled" style={{ color: "#4ade80", fontSize: 20 }}>psychiatry</span>
              </div>
              <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 900, fontSize: "1.15rem", color: "#f0fdf4", letterSpacing: "-0.02em" }}>Eco Sentinel</span>
            </div>

            {/* Desktop nav links */}
            <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 28 }}>
              {navLinks.map(link => (
                <a
                  key={link.path}
                  className={`nav-link${activePage === link.label.toLowerCase().replace(/ /g,"-") || (activePage==="home" && link.label==="Home") ? " active" : ""}`}
                  onClick={() => navigate(link.path)}
                  style={{ cursor: "pointer" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Profile */}
            <div ref={dropdownRef} style={{ position: "relative" }}>
              <button
                onClick={() => setDropdownOpen(o => !o)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: dropdownOpen ? "rgba(255,255,255,0.08)" : "transparent",
                  border: "1.5px solid rgba(255,255,255,0.1)",
                  borderRadius: 9999, padding: "6px 14px 6px 6px",
                  cursor: "pointer", transition: "background 0.2s",
                }}
              >
                <div style={{ width: 32, height: 32, borderRadius: "50%", overflow: "hidden", border: "2px solid rgba(74,222,128,0.5)" }}>
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6bWIrXUWMdoJ1CVIVz5fkN5-KlHPJJCZnWt7yOxiMQToK_OX1vNpv3_8RNQB-g8Df8zZTklJYQHhNUAucmfYDxgpWYaszuWQW1aVKPOM0dilvQD2KuWHcoaknIf66Tr3uG5rzzGksuV1X-VJSfx6NGSZdh5Tigne0axh6L-A5wx3F21hcPiOUiiTLOkifXDtulCJoHRZnq5WfqjW39zyCarNyCTMp8IVnwKxdA_oJYuxBKeEOjvX11JtkNtj0IygJmZMunB-HS8k" alt="Farmer" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <span style={{ fontFamily: "'Plus Jakarta Sans'", fontSize: "0.78rem", fontWeight: 700, color: "rgba(255,255,255,0.85)" }}>Arjun Singh</span>
                <span className="mat-icon" style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, transform: dropdownOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>expand_more</span>
              </button>

              {dropdownOpen && (
                <div className="dropdown-menu">
                  <div style={{ padding: "8px 14px 10px" }}>
                    <p style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, color: "#fff", fontSize: "0.875rem" }}>Arjun Singh</p>
                    <p style={{ fontFamily: "'Be Vietnam Pro'", color: "#4ade80", fontSize: "0.7rem", marginTop: 2 }}>KP-2026-UP-AZM-00847</p>
                  </div>
                  <div className="d-divider" />
                  {profileLinks.map(link => (
                    <button key={link.path} className="d-item" onClick={() => { navigate(link.path); setDropdownOpen(false); }}>
                      <span className="mat-icon mat-icon-filled" style={{ color: "#4ade80", fontSize: 16 }}>{link.icon}</span>
                      {link.label}
                    </button>
                  ))}
                  <div className="d-divider" />
                  <button className="d-item danger" onClick={() => navigate("/")}>
                    <span className="mat-icon" style={{ color: "#fca5a5", fontSize: 16 }}>logout</span>
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="mob-hamburger"
              style={{ background: "none", border: "none", cursor: "pointer", color: "#f0fdf4", padding: 4, display: "none" }}
            >
              <span className="mat-icon" style={{ fontSize: 26 }}>{mobileOpen ? "close" : "menu"}</span>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="mob-menu" style={{ background: "rgba(10,26,14,0.97)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "12px 16px 20px" }}>
            {[...navLinks, ...profileLinks].map(link => (
              <a key={link.path} className="mob-item" style={{ display: "flex", alignItems: "center", gap: 10 }} onClick={() => { navigate(link.path); setMobileOpen(false); }}>
                <span className="mat-icon" style={{ color: "#4ade80", fontSize: 18 }}>{link.icon}</span>
                {link.label}
              </a>
            ))}
            <div className="d-divider" />
            <a className="mob-item" style={{ display: "flex", alignItems: "center", gap: 10, color: "#fca5a5" }} onClick={() => navigate("/")}>
              <span className="mat-icon" style={{ fontSize: 18, color: "#fca5a5" }}>logout</span>
              Sign Out
            </a>
          </div>
        )}
      </nav>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 1024px) { .desktop-nav { display: none !important; } }
        @media (max-width: 768px) { .mob-hamburger { display: block !important; } }
      `}</style>
    </>
  );
}

// ─── STAT CARD ─────────────────────────────────────────────────────────────
function StatCard({ value, label, color, delay }) {
  return (
    <div style={{
      background: "#fff",
      border: "1.5px solid #e8ede8",
      borderRadius: 16,
      padding: "18px 16px",
      textAlign: "center",
      animation: `countUp 0.5s cubic-bezier(.34,1.56,.64,1) ${delay}s both`,
      boxShadow: "0 2px 12px rgba(13,99,27,0.06)",
    }}>
      <p style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 900, fontSize: "1.5rem", color, marginBottom: 4 }}>{value}</p>
      <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.65rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#707a6c" }}>{label}</p>
    </div>
  );
}

// ─── ALERT CARD ────────────────────────────────────────────────────────────
function AlertCard({ icon, iconBg, iconColor, title, time, desc, actionLabel, actionColor, onAction, delay }) {
  const [aiResult, setAiResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleAction() {
    if (onAction) { onAction(); return; }
    setLoading(true);
    setAiResult(null);
    try {
      const res = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: "Heavy rain expected in 2 hours. Give 3 urgent actions to protect crops.", language: localStorage.getItem("cropwise_language") || "Hindi" }),
      });
      const data = await res.json();
      setAiResult(data.response);
    } catch {
      setAiResult("❌ Backend not running. Start with: node index.js in backend folder.");
    }
    setLoading(false);
  }

  return (
    <div style={{
      background: "#fff",
      border: "1.5px solid #e8ede8",
      borderRadius: 18,
      padding: "20px",
      display: "flex", gap: 16,
      animation: `slideRight 0.5s cubic-bezier(.22,1,.36,1) ${delay}s both`,
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "pointer",
      boxShadow: "0 2px 12px rgba(13,99,27,0.04)",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateX(6px)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(13,99,27,0.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(13,99,27,0.04)"; }}
    >
      <div style={{ width: 44, height: 44, background: iconBg, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <span className="mat-icon mat-icon-filled" style={{ color: iconColor, fontSize: 20 }}>{icon}</span>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
          <p style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: "0.9rem", color: "#1c1c17" }}>{title}</p>
          <span style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.7rem", color: "#707a6c", whiteSpace: "nowrap", marginLeft: 8 }}>{time}</span>
        </div>
        <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.8rem", color: "#40493d", lineHeight: 1.5, marginBottom: 10 }}>{desc}</p>
        <button
          onClick={handleAction}
          style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: "0.8rem", color: actionColor, display: "flex", alignItems: "center", gap: 4, padding: 0 }}
        >
          {loading ? "Getting advice..." : actionLabel}
          <span className="mat-icon" style={{ fontSize: 16 }}>arrow_forward</span>
        </button>
        {aiResult && (
          <div style={{ marginTop: 10, background: "#f0fdf4", borderLeft: "3px solid #0d631b", borderRadius: 10, padding: "10px 14px", fontSize: "0.78rem", color: "#1c1c17", lineHeight: 1.6, whiteSpace: "pre-line" }}>
            {aiResult}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── FIELD METER ───────────────────────────────────────────────────────────
function FieldMeter({ icon, iconBg, iconColor, label, value, unit, percent, barColor, badge, badgeColor, dark }) {
  return (
    <div style={{
      background: dark ? "#0d631b" : "#fff",
      border: dark ? "none" : "1.5px solid #e8ede8",
      borderRadius: 16, padding: "16px 18px",
      boxShadow: dark ? "0 8px 32px rgba(13,99,27,0.25)" : "none",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, background: dark ? "rgba(255,255,255,0.15)" : iconBg, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span className="mat-icon mat-icon-filled" style={{ color: dark ? "#fff" : iconColor, fontSize: 18 }}>{icon}</span>
          </div>
          <div>
            <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.68rem", fontWeight: 600, color: dark ? "rgba(255,255,255,0.6)" : "#707a6c", textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</p>
            <p style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: "1.1rem", color: dark ? "#fff" : "#1c1c17" }}>{value}{unit}</p>
          </div>
        </div>
        <span style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.65rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: dark ? "#fff" : badgeColor, background: dark ? "rgba(255,255,255,0.18)" : "rgba(13,99,27,0.08)", padding: "4px 10px", borderRadius: 9999 }}>{badge}</span>
      </div>
      <div style={{ height: 5, background: dark ? "rgba(255,255,255,0.2)" : "#e8ede8", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${percent}%`, background: dark ? "#fff" : barColor, borderRadius: 4, animation: "barGrow 1s cubic-bezier(.22,1,.36,1) 0.8s both" }} />
      </div>
    </div>
  );
}

// ─── QUICK ACTION ──────────────────────────────────────────────────────────
function QuickAction({ icon, label, primary, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: primary ? "#0d631b" : "#fff",
        border: primary ? "none" : "1.5px solid #e8ede8",
        borderRadius: 18, padding: "18px 14px",
        display: "flex", alignItems: "center", gap: 12,
        fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: "0.85rem",
        color: primary ? "#fff" : "#1c1c17",
        cursor: "pointer", width: "100%",
        transition: "transform 0.2s, box-shadow 0.2s",
        boxShadow: primary ? "0 8px 28px rgba(13,99,27,0.25)" : "0 2px 12px rgba(13,99,27,0.04)",
        textAlign: "left",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = primary ? "0 16px 40px rgba(13,99,27,0.35)" : "0 12px 28px rgba(13,99,27,0.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = primary ? "0 8px 28px rgba(13,99,27,0.25)" : "0 2px 12px rgba(13,99,27,0.04)"; }}
    >
      <div style={{ width: 40, height: 40, borderRadius: 12, background: primary ? "rgba(255,255,255,0.2)" : "rgba(13,99,27,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <span className="mat-icon mat-icon-filled" style={{ color: primary ? "#fff" : "#0d631b", fontSize: 20 }}>{icon}</span>
      </div>
      {label}
    </button>
  );
}

// ─── MAIN DASHBOARD ────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate();
  const [temp, setTemp] = useState("28°C");
  const [moisture, setMoisture] = useState("42%");

  useEffect(() => {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=26.8&longitude=80.9&current=temperature_2m,relative_humidity_2m&timezone=Asia/Kolkata")
      .then(r => r.json())
      .then(d => {
        if (d.current) {
          setTemp(d.current.temperature_2m + "°C");
          setMoisture(d.current.relative_humidity_2m + "%");
        }
      }).catch(() => {});
  }, []);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" rel="stylesheet" />

      <style>{`
        .mat-icon { font-family: 'Material Symbols Outlined'; font-variation-settings: 'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24; font-style:normal; line-height:1; letter-spacing:normal; text-transform:none; white-space:nowrap; word-wrap:normal; direction:ltr; -webkit-font-smoothing:antialiased; display:inline-block; }
        .mat-icon-filled { font-variation-settings:'FILL' 1,'wght' 400,'GRAD' 0,'opsz' 24; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f7f9f7; font-family: 'Be Vietnam Pro', sans-serif; color: #1c1c17; overflow-x: hidden; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideRight { from{opacity:0;transform:translateX(-20px)} to{opacity:1;transform:translateX(0)} }
        @keyframes countUp { from{opacity:0;transform:scale(0.7)} to{opacity:1;transform:scale(1)} }
        @keyframes barGrow { from{width:0} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes ringPulse { 0%,100%{box-shadow:0 0 0 0 rgba(13,99,27,0.25)} 50%{box-shadow:0 0 0 14px rgba(13,99,27,0)} }
        @keyframes ping { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(2.2);opacity:0} }
        .ping { animation: ping 1.5s ease-out infinite; }
        .blink { animation: blink 1.4s ease-in-out infinite; }
        .ring-pulse { animation: ringPulse 3s ease-in-out infinite; }
        section, .fade-up { animation: fadeUp 0.6s cubic-bezier(.22,1,.36,1) both; }

        /* grid background */
        .grid-bg { background-image: radial-gradient(circle at 1.5px 1.5px, rgba(13,99,27,0.08) 1px, transparent 0); background-size: 36px 36px; }

        /* bottom mobile nav */
        .bottom-nav { display: none; }
        @media (max-width: 768px) {
          .bottom-nav { display: flex; }
        }

        /* scrollbar */
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #bfcaba; border-radius: 10px; }
      `}</style>

      {/* Background */}
      <div style={{ position: "fixed", top: "-5%", right: "-5%", width: "35vw", height: "35vw", background: "rgba(13,99,27,0.04)", borderRadius: "50%", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "10%", left: "-8%", width: "30vw", height: "30vw", background: "rgba(144,76,39,0.04)", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />

      <Navbar activePage="home" />

      <main className="grid-bg" style={{ paddingTop: 92, paddingBottom: 100, paddingLeft: 24, paddingRight: 24, maxWidth: 1400, margin: "0 auto", minHeight: "100vh", position: "relative", zIndex: 10 }}>

        {/* ── HERO ── */}
        <section style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 32, alignItems: "center", marginBottom: 40, animation: "fadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.05s both" }}>
          <div>
            {/* Badge */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(13,99,27,0.07)", border: "1px solid rgba(13,99,27,0.15)", borderRadius: 9999, padding: "6px 16px", marginBottom: 16 }}>
              <span className="mat-icon mat-icon-filled" style={{ color: "#0d631b", fontSize: 14 }}>verified</span>
              <span style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.7rem", fontWeight: 700, color: "#0d631b", textTransform: "uppercase", letterSpacing: "0.15em" }}>Kisan ID · KP-2026-UP-AZM-00847</span>
            </div>

            <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 900, fontSize: "clamp(2rem,5vw,3.5rem)", color: "#1c1c17", lineHeight: 1.1, marginBottom: 12 }}>
              Namaste,{" "}
              <span style={{ color: "#0d631b", fontStyle: "italic", fontWeight: 500 }}>Arjun Singh</span>
            </h1>
            <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "1rem", color: "#40493d", maxWidth: 480, lineHeight: 1.6, marginBottom: 24 }}>
              Your fields are flourishing. Soil moisture is optimal for your current rabi crop cycle.
            </p>

            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 120px)", gap: 12 }}>
              <StatCard value="6"      label="Acres"        color="#0d631b" delay={0.1} />
              <StatCard value="847"    label="Trust Score"  color="#6e5100" delay={0.2} />
              <StatCard value="₹1,271" label="Carbon Coins" color="#904c27" delay={0.3} />
            </div>
          </div>

          {/* Profile image */}
          <div className="ring-pulse" style={{ width: 200, height: 200, borderRadius: "50%", overflow: "hidden", border: "3px solid rgba(13,99,27,0.25)", flexShrink: 0, display: "none" }} id="hero-img">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6bWIrXUWMdoJ1CVIVz5fkN5-KlHPJJCZnWt7yOxiMQToK_OX1vNpv3_8RNQB-g8Df8zZTklJYQHhNUAucmfYDxgpWYaszuWQW1aVKPOM0dilvQD2KuWHcoaknIf66Tr3uG5rzzGksuV1X-VJSfx6NGSZdh5Tigne0axh6L-A5wx3F21hcPiOUiiTLOkifXDtulCJoHRZnq5WfqjW39zyCarNyCTMp8IVnwKxdA_oJYuxBKeEOjvX11JtkNtj0IygJmZMunB-HS8k" alt="Farmer" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div className="blink" style={{ position: "absolute", bottom: 12, right: 12, width: 14, height: 14, background: "#0d631b", borderRadius: "50%", border: "2px solid #fff" }} />
          </div>
        </section>
        <style>{` @media(min-width:768px){#hero-img{display:block!important;}} `}</style>

        {/* ── QUICK ACTIONS ── */}
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px,1fr))", gap: 14, marginBottom: 40, animation: "fadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.15s both" }}>
          <QuickAction icon="biotech"    label="Scan Crop"     primary onClick={() => navigate("/diagnose-protect")} />
          <QuickAction icon="storefront" label="Check Mandi"            onClick={() => navigate("/earn-more")} />
          <QuickAction icon="psychology" label="Ask Krishi AI"          onClick={() => navigate("/ask-krishi-ai")} />
          <QuickAction icon="policy"     label="My Schemes"             onClick={() => navigate("/scheme-radar")} />
        </section>

        {/* ── MAIN GRID ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 28, alignItems: "start" }}>
          <style>{`@media(max-width:1024px){.main-grid{grid-template-columns:1fr!important;}}`}</style>

          {/* LEFT — Alerts */}
          <div className="main-grid" style={{ display: "contents" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: "1.25rem", color: "#1c1c17" }}>Priority Alerts</h2>
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(144,76,39,0.1)", borderRadius: 9999, padding: "4px 14px" }}>
                <span className="blink" style={{ width: 7, height: 7, background: "#904c27", borderRadius: "50%", display: "inline-block" }} />
                <span style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.75rem", fontWeight: 700, color: "#904c27" }}>3 New</span>
              </div>
            </div>

            <AlertCard
              icon="rainy" iconBg="rgba(186,26,26,0.1)" iconColor="#ba1a1a"
              title="Weather Alert: Rain in 2 hours"
              time="Just now"
              desc="Heavy precipitation expected. Ensure open drains are clear before 6 PM."
              actionLabel="Get AI Advice" actionColor="#0d631b"
              delay={0.25}
            />
            <AlertCard
              icon="payments" iconBg="rgba(110,81,0,0.1)" iconColor="#6e5100"
              title="New Subsidy Available"
              time="2h ago"
              desc="PM-Kisan 14th installment updated. Auto-apply now via Scheme Radar."
              actionLabel="Auto Apply" actionColor="#6e5100"
              onAction={() => navigate("/scheme-radar")}
              delay={0.35}
            />
            <AlertCard
              icon="warning" iconBg="rgba(144,76,39,0.1)" iconColor="#904c27"
              title="Locust Swarm Warning — 5km"
              time="5h ago"
              desc="Migratory swarms detected nearby. Community Pulse triggered zone alert."
              actionLabel="See Zone Alert" actionColor="#904c27"
              onAction={() => navigate("/diagnose-protect")}
              delay={0.45}
            />
          </div>

          {/* RIGHT — Field Conditions */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ background: "#fff", border: "1.5px solid #e8ede8", borderRadius: 24, padding: "24px", boxShadow: "0 4px 24px rgba(13,99,27,0.06)" }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: "1.1rem", color: "#1c1c17", marginBottom: 20 }}>Live Field Conditions</h2>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <FieldMeter
                  icon="device_thermostat" iconBg="rgba(144,76,39,0.1)" iconColor="#904c27"
                  label="Temperature" value={temp} unit="" percent={56}
                  barColor="#904c27" badge="Normal" badgeColor="#0d631b"
                />
                <FieldMeter
                  icon="water_drop" iconBg="rgba(13,99,27,0.1)" iconColor="#0d631b"
                  label="Soil Moisture" value={moisture} unit="" percent={42}
                  barColor="#0d631b" badge="Optimum" badgeColor="#0d631b"
                />
                <FieldMeter
                  icon="potted_plant" iconBg="" iconColor=""
                  label="Crop Health Index" value="Good" unit="" percent={80}
                  barColor="" badge="Level 8/10" badgeColor=""
                  dark
                />
              </div>

              <button
                onClick={() => navigate("/ask-krishi-ai")}
                style={{
                  marginTop: 20, width: "100%",
                  background: "rgba(13,99,27,0.05)",
                  border: "1.5px solid rgba(13,99,27,0.2)",
                  borderRadius: 14, padding: "14px",
                  fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: "0.85rem",
                  color: "#0d631b", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                  transition: "background 0.2s, border-color 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(13,99,27,0.1)"; e.currentTarget.style.borderColor = "#0d631b"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(13,99,27,0.05)"; e.currentTarget.style.borderColor = "rgba(13,99,27,0.2)"; }}
              >
                <span className="mat-icon mat-icon-filled" style={{ color: "#0d631b", fontSize: 18 }}>psychology</span>
                Ask Krishi AI about your soil
              </button>
            </div>

            {/* Carbon coin widget */}
            <div style={{ background: "linear-gradient(135deg,#0d631b,#1b6d24)", borderRadius: 24, padding: "24px", color: "#fff", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, background: "rgba(255,255,255,0.06)", borderRadius: "50%" }} />
              <div style={{ position: "absolute", bottom: -30, right: 20, width: 80, height: 80, background: "rgba(255,255,255,0.04)", borderRadius: "50%" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span className="mat-icon mat-icon-filled" style={{ color: "#a3f69c", fontSize: 22 }}>eco</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: "0.8rem", color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Carbon Coins</span>
              </div>
              <p style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 900, fontSize: "2rem", marginBottom: 4 }}>₹1,271</p>
              <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.78rem", color: "rgba(255,255,255,0.65)", marginBottom: 16 }}>Earned from stubble-free farming this season</p>
              <button
                onClick={() => navigate("/earn-more")}
                style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 9999, padding: "8px 18px", color: "#fff", fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: "0.75rem", cursor: "pointer", transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.25)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.15)"}
              >
                Convert to Cash →
              </button>
            </div>
          </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="bottom-nav" style={{
        position: "fixed", bottom: 0, left: 0, width: "100%", zIndex: 50,
        justifyContent: "space-around", alignItems: "center",
        padding: "10px 8px 18px",
        background: "rgba(247,249,247,0.92)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(13,99,27,0.1)",
        borderRadius: "24px 24px 0 0",
        boxShadow: "0 -4px 40px rgba(13,99,27,0.08)",
      }}>
        {[
          { icon: "home",       label: "Home",    path: "/dashboard",     active: true },
          { icon: "trending_up",label: "Trends",  path: "/agritrend" },
          { icon: "psychology", label: "AI Help", path: "/ask-krishi-ai" },
          { icon: "policy",     label: "Schemes", path: "/scheme-radar" },
          { icon: "grass",      label: "Crops",   path: "/crop-tracker" },
        ].map(item => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
              background: item.active ? "#0d631b" : "transparent",
              border: "none", borderRadius: 14, padding: item.active ? "8px 16px" : "8px 10px",
              cursor: "pointer", transition: "all 0.2s",
            }}
          >
            <span className="mat-icon mat-icon-filled" style={{ fontSize: 22, color: item.active ? "#fff" : "#707a6c" }}>{item.icon}</span>
            <span style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.6rem", fontWeight: 700, color: item.active ? "#fff" : "#707a6c" }}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Voice FAB */}
      <div style={{ position: "fixed", right: 24, bottom: 88, zIndex: 40 }}>
        <div className="ping" style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "rgba(144,76,39,0.25)" }} />
        <button
          onClick={() => navigate("/ask-krishi-ai")}
          style={{
            width: 58, height: 58, borderRadius: "50%",
            background: "#904c27", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 8px 32px rgba(144,76,39,0.35)",
            transition: "transform 0.2s",
            position: "relative",
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          <span className="mat-icon mat-icon-filled" style={{ color: "#fff", fontSize: 28 }}>mic</span>
        </button>
      </div>
    </>
  );
}