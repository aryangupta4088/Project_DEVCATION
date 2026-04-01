import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// ── SHARED NAVBAR ──────────────────────────────────────────────────────────
export function Navbar({ activePage = "Home" }) {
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
    { label: "Home",          path: "/dashboard",     icon: "home" },
    { label: "AgriTrend",     path: "/agritrend",     icon: "trending_up" },
    { label: "Ask Krishi AI", path: "/ask-krishi-ai", icon: "psychology" },
    { label: "Scheme Radar",  path: "/scheme-radar",  icon: "policy" },
    { label: "Crop Tracker",  path: "/crop-tracker",  icon: "grass" },
  ];

  const profileLinks = [
    { label: "My Profile",         path: "/my-profile",       icon: "person" },
    { label: "Diagnose & Protect", path: "/diagnose-protect", icon: "biotech" },
    { label: "Grow Smart",         path: "/grow-smart",       icon: "eco" },
    { label: "Earn More",          path: "/earn-more",        icon: "storefront" },
  ];

  return (
    <>
      <style>{`
        .nav-lnk { position: relative; font-family: 'Plus Jakarta Sans', sans-serif; font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: rgba(255,255,255,.55); text-decoration: none; padding: 6px 2px; transition: color .2s; cursor: pointer; background: none; border: none; }
        .nav-lnk::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 2px; background: #4ade80; border-radius: 2px; transition: width .25s cubic-bezier(.22,1,.36,1); }
        .nav-lnk:hover { color: rgba(255,255,255,.9); }
        .nav-lnk:hover::after, .nav-lnk.active::after { width: 100%; }
        .nav-lnk.active { color: #4ade80; }
        .dd-menu { position: absolute; top: calc(100% + 14px); right: 0; width: 230px; background: rgba(10,26,14,.97); backdrop-filter: blur(24px); border: 1px solid rgba(255,255,255,.08); border-radius: 18px; padding: 8px; box-shadow: 0 28px 64px rgba(0,0,0,.35); z-index: 200; animation: ddIn .22s cubic-bezier(.22,1,.36,1) both; }
        @keyframes ddIn { from { opacity: 0; transform: translateY(-10px) scale(.97); } to { opacity: 1; transform: none; } }
        .d-item { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 12px; color: rgba(255,255,255,.8); font-family: 'Plus Jakarta Sans', sans-serif; font-size: .8rem; font-weight: 600; cursor: pointer; transition: background .15s; border: none; background: none; width: 100%; text-align: left; }
        .d-item:hover { background: rgba(255,255,255,.08); color: #fff; }
        .d-item.danger { color: #fca5a5; }
        .d-item.danger:hover { background: rgba(220,38,38,.15); }
        .d-divider { height: 1px; background: rgba(255,255,255,.07); margin: 6px 0; }
        @media (max-width: 1024px) { .desk-nav { display: none !important; } }
        @media (min-width: 769px) { .hamburger-btn { display: none !important; } }
        @keyframes mobSlide { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
        .mob-anim { animation: mobSlide .2s ease both; }
      `}</style>

      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 50, background: "rgba(10,26,14,0.82)", backdropFilter: "blur(24px)", borderBottom: "1px solid rgba(255,255,255,0.06)", boxShadow: "0 4px 40px rgba(0,0,0,0.18)" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", height: 68 }}>

          {/* Logo + links */}
          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => navigate("/dashboard")}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(74,222,128,0.15)", border: "1.5px solid rgba(74,222,128,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span className="mi mif" style={{ color: "#4ade80", fontSize: 20 }}>psychiatry</span>
              </div>
              <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 900, fontSize: "1.15rem", color: "#f0fdf4", letterSpacing: "-0.02em" }}>Eco Sentinel</span>
            </div>
            <div className="desk-nav" style={{ display: "flex", alignItems: "center", gap: 28 }}>
              {navLinks.map(l => (
                <button key={l.path} className={`nav-lnk${activePage === l.label ? " active" : ""}`} onClick={() => navigate(l.path)}>{l.label}</button>
              ))}
            </div>
          </div>

          {/* Right */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div ref={dropdownRef} style={{ position: "relative" }}>
              <button onClick={() => setDropdownOpen(o => !o)} style={{ display: "flex", alignItems: "center", gap: 8, background: dropdownOpen ? "rgba(255,255,255,0.08)" : "transparent", border: "1.5px solid rgba(255,255,255,0.1)", borderRadius: 9999, padding: "6px 14px 6px 6px", cursor: "pointer" }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", overflow: "hidden", border: "2px solid rgba(74,222,128,0.5)" }}>
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6bWIrXUWMdoJ1CVIVz5fkN5-KlHPJJCZnWt7yOxiMQToK_OX1vNpv3_8RNQB-g8Df8zZTklJYQHhNUAucmfYDxgpWYaszuWQW1aVKPOM0dilvQD2KuWHcoaknIf66Tr3uG5rzzGksuV1X-VJSfx6NGSZdh5Tigne0axh6L-A5wx3F21hcPiOUiiTLOkifXDtulCJoHRZnq5WfqjW39zyCarNyCTMp8IVnwKxdA_oJYuxBKeEOjvX11JtkNtj0IygJmZMunB-HS8k" alt="Farmer" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <span style={{ fontFamily: "'Plus Jakarta Sans'", fontSize: "0.78rem", fontWeight: 700, color: "rgba(255,255,255,0.85)" }}>Arjun Singh</span>
                <span className="mi" style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, display: "inline-block", transform: dropdownOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }}>expand_more</span>
              </button>
              {dropdownOpen && (
                <div className="dd-menu">
                  <div style={{ padding: "8px 14px 10px" }}>
                    <p style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, color: "#fff", fontSize: ".875rem" }}>Arjun Singh</p>
                    <p style={{ fontFamily: "'Be Vietnam Pro'", color: "#4ade80", fontSize: ".7rem", marginTop: 2 }}>KP-2026-UP-AZM-00847</p>
                  </div>
                  <div className="d-divider" />
                  {profileLinks.map(l => (
                    <button key={l.path} className="d-item" onClick={() => { navigate(l.path); setDropdownOpen(false); }}>
                      <span className="mi mif" style={{ color: "#4ade80", fontSize: 16 }}>{l.icon}</span>{l.label}
                    </button>
                  ))}
                  <div className="d-divider" />
                  <button className="d-item danger" onClick={() => navigate("/")}>
                    <span className="mi" style={{ color: "#fca5a5", fontSize: 16 }}>logout</span>Sign Out
                  </button>
                </div>
              )}
            </div>
            <button className="hamburger-btn" onClick={() => setMobileOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", color: "#f0fdf4", padding: 4 }}>
              <span className="mi" style={{ fontSize: 26 }}>{mobileOpen ? "close" : "menu"}</span>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="mob-anim" style={{ background: "rgba(10,26,14,0.97)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "12px 16px 20px" }}>
            {[...navLinks, ...profileLinks].map(l => (
              <button key={l.path} onClick={() => { navigate(l.path); setMobileOpen(false); }} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", color: "rgba(255,255,255,0.8)", fontFamily: "'Plus Jakarta Sans'", fontSize: ".85rem", fontWeight: 600, borderRadius: 12, background: "none", border: "none", cursor: "pointer", width: "100%", textAlign: "left" }}>
                <span className="mi mif" style={{ color: "#4ade80", fontSize: 18 }}>{l.icon}</span>{l.label}
              </button>
            ))}
            <div className="d-divider" />
            <button onClick={() => navigate("/")} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", color: "#fca5a5", fontFamily: "'Plus Jakarta Sans'", fontSize: ".85rem", fontWeight: 600, borderRadius: 12, background: "none", border: "none", cursor: "pointer", width: "100%", textAlign: "left" }}>
              <span className="mi" style={{ fontSize: 18, color: "#fca5a5" }}>logout</span>Sign Out
            </button>
          </div>
        )}
      </nav>
    </>
  );
}

// ── STATIC TREND DATA ──────────────────────────────────────────────────────
const trendCards = [
  {
    id: 1, tag: "New Tech", tagColor: "#0d631b", date: "March 2026",
    title: "Nano-DAP replaces full DAP bag at 20% lower cost.",
    desc: "ICAR research shows one 500ml bottle of Nano-DAP equals one full 50kg bag. Wheat farmers on 5 acres save ₹2,400 per season. Available at all IFFCO outlets from March 2026.",
    badge: "Saves ₹2,400 on your farm size.", badgeIcon: "trending_up", tech: "Nano-DAP",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDu-wbT7QaRmvge9UsByqsQBCUr1ND4QFYgdEpsfK_gohdB9kiOdYP1ZvwKw2VMqQ49-keo1UhcKEHug_aWH5p-65EDWmavfWXOrbfjdyF9K-j3yDxyjIgbYrI4A-HNETVLqDSgzJrBY5AsoKeO83poKZZJaTfPPOdPrfusfj8NT4Owdk_7Rp8YpK_3VIkU0lJgQRgmyvG3QXkyZ8k5QbE2pbG8h2uwPZ9-3sy06G7sPRSZZiS8RpKlykwOaLREatzdEDH8AjprO8c",
  },
  {
    id: 2, tag: "Government Scheme", tagColor: "#6e5100", date: "Live Now",
    title: "Drone spraying cuts pesticide use by 35%.",
    desc: "New PM-KUSUM approved drones cover 1 acre in 7 minutes. Subsidy covers 60% of drone rental cost for small farmers. Reduces chemical exposure and saves 40 litres of water per spray.",
    badge: "60% subsidy available now.", badgeIcon: "payments", tech: "Drone Spraying",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8BLrICxxE8i36dH5VY8RvO0MhWzDWXEh8CVRt-BctNVO6uGjQMeLZot2g_uiKw2QZWKeZOGPGWdG_RMH5IJKZQEF3qdi2yYSws_iFj1br5CwLsav78Y3-DPQq4AjGIC4er7SPmMSlVlKjforXkVqb_oqXIZ4fM-n1hOWwuO3jB35_VQNWqsN56J9ci2prZNZbibN0HPH69x4q9kze1dFHEUs9dqLgDmixw6sznRYUtPlrlX4TxR7u1sfrwThoY",
  },
  {
    id: 3, tag: "Export Alert", tagColor: "#904c27", date: "Market Pulse",
    title: "Millets declared superfood — export demand up 300%.",
    desc: "Global millet exports from India jumped 3x after UN declared 2023 International Year of Millets. Bajra farmers in Rajasthan earning ₹800 more per quintal. Government guaranteeing MSP plus 15% bonus for 2026 season.",
    badge: "Switch crop — profit up 18%.", badgeIcon: "currency_rupee", tech: "Millets MSP Bonus",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3Z6Y6oGC1Yks1kVnQ-vEfQzGQrIaKIkyAcGTKwxVaEHuGW3QeWfPNMFNlawHnTV9SiiI1Spkidwas99ufO37NMoUXvPx9dyAJM4_gaZS6vgaes2obr7SJzvokMeoXCleP01WTwPvwfsRp9cH1XwazWhEolvuhQ2pC3Oeu16_WvNOnhVWqNgGhR9v_4WHJlMcfMZk_nh_hV0PaBgSrlF2IRe30XqHqA4tzWD6i0-kDifLm4XjpVWGaweMDQR6IfvjdspO7LL0QuFk",
  },
];

// ── TREND CARD COMPONENT ───────────────────────────────────────────────────
function TrendCard({ card, index, onQuickByte }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", gap: 32,
        background: "rgba(255,255,255,0.78)", backdropFilter: "blur(12px)",
        border: "1.5px solid rgba(191,202,186,0.35)", borderRadius: 24, padding: "32px",
        transition: "box-shadow .3s, transform .3s",
        boxShadow: hovered ? "0 24px 60px rgba(13,99,27,0.12)" : "0 4px 20px rgba(13,99,27,0.05)",
        transform: hovered ? "translateY(-4px)" : "none",
        animation: `fadeUp .6s cubic-bezier(.22,1,.36,1) ${index * 0.12}s both`,
      }}
    >
      {/* Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <span style={{ background: `${card.tagColor}18`, color: card.tagColor, fontFamily: "'Be Vietnam Pro'", fontSize: ".68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".14em", padding: "4px 12px", borderRadius: 9999 }}>{card.tag}</span>
            <span style={{ fontFamily: "'Be Vietnam Pro'", fontSize: ".75rem", color: "#707a6c" }}>{card.date}</span>
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: "clamp(1.1rem,2.2vw,1.5rem)", color: hovered ? "#0d631b" : "#1c1c17", lineHeight: 1.25, marginBottom: 12, transition: "color .2s" }}>{card.title}</h2>
          <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: ".9rem", color: "#40493d", lineHeight: 1.75 }}>{card.desc}</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,166,122,0.18)", color: "#783916", fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: ".78rem", padding: "9px 16px", borderRadius: 9999 }}>
            <span className="mi mif" style={{ fontSize: 16 }}>{card.badgeIcon}</span>{card.badge}
          </div>
          <button
            onClick={() => onQuickByte(card)}
            style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(13,99,27,0.07)", color: "#0d631b", fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: ".78rem", padding: "9px 16px", borderRadius: 9999, border: "1.5px solid rgba(13,99,27,0.15)", cursor: "pointer", transition: "background .2s" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(13,99,27,0.14)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(13,99,27,0.07)"}
          >
            <span className="mi mif" style={{ fontSize: 16 }}>bolt</span> Quick Byte
          </button>
        </div>
      </div>

      {/* Image */}
      <div className="card-img" style={{ width: 320, flexShrink: 0, borderRadius: 16, overflow: "hidden", aspectRatio: "16/10", background: "#e8ede8" }}>
        <img src={card.img} alt={card.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .6s", transform: hovered ? "scale(1.06)" : "scale(1)" }} />
      </div>
    </div>
  );
}

// ── MAIN AGRITREND PAGE ────────────────────────────────────────────────────
export default function AgriTrend() {
  const navigate = useNavigate();
  const [crop, setCrop]         = useState("");
  const [state, setState]       = useState("");
  const [acres, setAcres]       = useState("");
  const [feedResult, setFeedResult] = useState(null);
  const [feedLoading, setFeedLoading] = useState(false);
  const [qbResult, setQbResult] = useState(null);
  const [qbLoading, setQbLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const qbRef = useRef(null);
  const recogRef = useRef(null);

  // Demo feed (backend team will replace with real API)
  function handleGetFeed() {
    if (!crop || !state) { alert("Please enter your crop and state"); return; }
    setFeedLoading(true);
    setFeedResult(null);
    setTimeout(() => {
      setFeedResult(
        `🌾 Personalized AgriTrend Feed for ${crop} in ${state} (${acres || "5"} acres)\n\n` +
        `• Wheat prices at Agra mandi: ₹2,240/quintal — up 4% this week\n` +
        `• IMD forecast: 3mm rainfall expected Thursday — delay irrigation\n` +
        `• Nano-DAP available at IFFCO outlet in your district\n` +
        `• PM-KISAN 14th installment releasing April 5, 2026\n` +
        `• Locust alert cleared for your zone\n\n` +
        `✅ AI Recommendation: Hold harvest 5 more days — prices trending upward.`
      );
      setFeedLoading(false);
    }, 1200);
  }

  // Demo quick byte
  function handleQuickByte(card) {
    setQbResult(null);
    setQbLoading(true);
    setTimeout(() => {
      qbRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      setQbResult(
        `⚡ Quick Byte — ${card.tech}\n\n${card.desc}\n\n` +
        `💡 Action: Visit your nearest Krishi Vigyan Kendra or IFFCO outlet. Bring your Kisan ID for instant processing.`
      );
      setQbLoading(false);
    }, 900);
  }

  // Voice input
  function toggleVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Voice not supported. Use Chrome."); return; }
    if (isListening) { recogRef.current?.stop(); setIsListening(false); return; }
    const r = new SR();
    r.lang = "hi-IN";
    recogRef.current = r;
    setIsListening(true);
    r.onresult = (e) => { setCrop(e.results[0][0].transcript); setIsListening(false); };
    r.onerror = () => setIsListening(false);
    r.onend = () => setIsListening(false);
    r.start();
  }

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" rel="stylesheet" />

      <style>{`
        .mi { font-family: 'Material Symbols Outlined'; font-variation-settings: 'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24; font-style: normal; line-height: 1; letter-spacing: normal; text-transform: none; white-space: nowrap; direction: ltr; -webkit-font-smoothing: antialiased; display: inline-block; }
        .mif { font-variation-settings: 'FILL' 1,'wght' 400,'GRAD' 0,'opsz' 24; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Be Vietnam Pro', sans-serif; color: #1c1c17; overflow-x: hidden; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: .4; } }
        .loading-pulse { animation: pulse 1.5s infinite; }
        .dot-bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; background-color: #f7f9f7; background-image: radial-gradient(#bfcaba 0.6px, transparent 0.6px); background-size: 24px 24px; }
        .inp { border: 1.5px solid #bfcaba; border-radius: 9999px; padding: 10px 18px; font-family: 'Be Vietnam Pro', sans-serif; font-size: .875rem; color: #1c1c17; background: #fff; outline: none; transition: border-color .2s, box-shadow .2s; width: 100%; }
        .inp:focus { border-color: #0d631b; box-shadow: 0 0 0 3px rgba(13,99,27,0.1); }
        .inp::placeholder { color: #a0a89d; }
        @media (max-width: 768px) { .card-img { display: none !important; } .bot-nav { display: flex !important; } .feed-grid { grid-template-columns: 1fr 1fr !important; } }
        ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-thumb { background: #bfcaba; border-radius: 10px; }
      `}</style>

      <div className="dot-bg" />
      <Navbar activePage="AgriTrend" />

      <main style={{ paddingTop: 96, paddingBottom: 120, paddingLeft: 24, paddingRight: 24, maxWidth: 1200, margin: "0 auto", minHeight: "100vh", position: "relative", zIndex: 10 }}>

        {/* HEADER */}
        <header style={{ marginBottom: 48, maxWidth: 680, animation: "fadeUp .6s cubic-bezier(.22,1,.36,1) both" }}>
          <div style={{ display: "inline-block", background: "rgba(144,76,39,0.1)", color: "#904c27", fontFamily: "'Be Vietnam Pro'", fontSize: ".68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".18em", padding: "6px 16px", borderRadius: 9999, marginBottom: 20 }}>
            Intelligence Briefing
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 900, fontSize: "clamp(2rem,5vw,3.5rem)", color: "#1c1c17", lineHeight: 1.1, marginBottom: 14 }}>
            AgriTrend: <span style={{ color: "#0d631b", fontStyle: "italic", fontWeight: 500 }}>Latest</span> Agricultural Insights
          </h1>
          <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "1rem", color: "#40493d", lineHeight: 1.7 }}>
            Empowering the Indian soil with precision data and real-time market shifts. Curated for the modern sentinel of the field.
          </p>
        </header>

        {/* PERSONALIZED FEED FORM */}
        <div style={{ background: "rgba(255,255,255,0.82)", backdropFilter: "blur(12px)", border: "1.5px solid rgba(191,202,186,0.4)", borderRadius: 24, padding: "28px 32px", marginBottom: 36, animation: "fadeUp .6s cubic-bezier(.22,1,.36,1) .1s both", boxShadow: "0 4px 24px rgba(13,99,27,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <span className="mi mif" style={{ color: "#0d631b", fontSize: 22 }}>psychology</span>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, color: "#0d631b", fontSize: "1rem" }}>Get Your Personalized AgriTrend Feed</h2>
          </div>
          <div className="feed-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 110px auto", gap: 12, alignItems: "center" }}>
            <input className="inp" placeholder="Your Crop (e.g. Wheat)" value={crop} onChange={e => setCrop(e.target.value)} />
            <input className="inp" placeholder="Your State (e.g. Punjab)" value={state} onChange={e => setState(e.target.value)} />
            <input className="inp" placeholder="Acres" type="number" value={acres} onChange={e => setAcres(e.target.value)} />
            <button
              onClick={handleGetFeed}
              style={{ background: feedLoading ? "#40493d" : "#0d631b", color: "#fff", border: "none", borderRadius: 9999, padding: "10px 22px", fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, fontSize: ".82rem", cursor: feedLoading ? "not-allowed" : "pointer", whiteSpace: "nowrap", boxShadow: "0 4px 16px rgba(13,99,27,0.25)", transition: "transform .2s, background .2s" }}
              onMouseEnter={e => { if (!feedLoading) e.currentTarget.style.transform = "scale(1.04)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
            >
              {feedLoading ? "Loading..." : "Get My Feed ✨"}
            </button>
          </div>

          {/* Feed result */}
          {(feedLoading || feedResult) && (
            <div style={{ marginTop: 22, background: "#f0fdf4", borderLeft: "4px solid #0d631b", borderRadius: 16, padding: "18px 22px", animation: "fadeUp .4s ease" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <span className="mi mif" style={{ color: "#0d631b", fontSize: 18 }}>psychology</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, color: "#0d631b", fontSize: ".72rem", textTransform: "uppercase", letterSpacing: ".12em" }}>Your Personalized Updates</span>
              </div>
              {feedLoading
                ? <p className="loading-pulse" style={{ fontFamily: "'Be Vietnam Pro'", color: "#0d631b", fontSize: ".875rem" }}>⏳ Fetching your personalized AgriTrend feed...</p>
                : <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: ".875rem", color: "#1c1c17", lineHeight: 1.75, whiteSpace: "pre-line" }}>{feedResult}</p>
              }
            </div>
          )}

          {/* Quick Byte result */}
          {(qbLoading || qbResult) && (
            <div ref={qbRef} style={{ marginTop: 14, background: "rgba(248,189,42,0.1)", borderLeft: "4px solid #f8bd2a", borderRadius: 16, padding: "18px 22px", animation: "fadeUp .4s ease" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <span className="mi" style={{ color: "#6e5100", fontSize: 18 }}>bolt</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, color: "#6e5100", fontSize: ".72rem", textTransform: "uppercase", letterSpacing: ".12em" }}>Quick Byte</span>
              </div>
              {qbLoading
                ? <p className="loading-pulse" style={{ fontFamily: "'Be Vietnam Pro'", color: "#6e5100", fontSize: ".875rem" }}>⚡ Loading Quick Byte...</p>
                : <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: ".875rem", color: "#1c1c17", lineHeight: 1.75, whiteSpace: "pre-line" }}>{qbResult}</p>
              }
            </div>
          )}
        </div>

        {/* TREND CARDS */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {trendCards.map((card, i) => (
            <TrendCard key={card.id} card={card} index={i} onQuickByte={handleQuickByte} />
          ))}
        </div>

        {/* Backend notice */}
        <div style={{ marginTop: 32, textAlign: "center", padding: "14px 24px", background: "rgba(13,99,27,0.04)", border: "1px dashed rgba(13,99,27,0.2)", borderRadius: 14 }}>
          <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: ".8rem", color: "#40493d" }}>
            🔄 <strong>Live news & videos</strong> will load here once your backend team connects the API.
          </p>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="bot-nav" style={{ display: "none", position: "fixed", bottom: 0, left: 0, width: "100%", zIndex: 50, justifyContent: "space-around", alignItems: "center", padding: "10px 8px 18px", background: "rgba(10,26,14,0.95)", backdropFilter: "blur(20px)", borderRadius: "24px 24px 0 0" }}>
        {[
          { icon: "home",        label: "Home",    path: "/dashboard" },
          { icon: "trending_up", label: "Trends",  path: "/agritrend",    active: true },
          { icon: "psychology",  label: "AI Help", path: "/ask-krishi-ai" },
          { icon: "policy",      label: "Schemes", path: "/scheme-radar" },
          { icon: "grass",       label: "Crops",   path: "/crop-tracker" },
        ].map(item => (
          <button key={item.path} onClick={() => navigate(item.path)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, background: item.active ? "rgba(74,222,128,0.12)" : "transparent", border: "none", borderRadius: 14, padding: "8px 14px", cursor: "pointer" }}>
            <span className="mi mif" style={{ fontSize: 22, color: item.active ? "#4ade80" : "rgba(255,255,255,0.45)" }}>{item.icon}</span>
            <span style={{ fontFamily: "'Be Vietnam Pro'", fontSize: ".6rem", fontWeight: 700, color: item.active ? "#4ade80" : "rgba(255,255,255,0.45)" }}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Voice FAB */}
      <div style={{ position: "fixed", right: 28, bottom: 32, zIndex: 40 }}>
        {isListening && <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "rgba(220,38,38,0.2)", animation: "pulse 1s infinite" }} />}
        <button
          onClick={toggleVoice}
          title="Speak your crop name"
          style={{ width: 58, height: 58, borderRadius: "50%", background: isListening ? "#dc2626" : "#904c27", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 32px rgba(144,76,39,0.35)", transition: "transform .2s, background .3s", position: "relative" }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          <span className="mi mif" style={{ color: "#fff", fontSize: 26 }}>{isListening ? "mic_off" : "mic"}</span>
        </button>
      </div>
    </>
  );
}