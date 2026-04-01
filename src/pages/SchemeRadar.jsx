import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:3000";

// ─── SHARED GLOBAL STYLES (identical to Dashboard/AskKrishiAI) ─────────────
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap');

  .mat-icon { font-family:'Material Symbols Outlined'; font-variation-settings:'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24; font-style:normal; line-height:1; letter-spacing:normal; text-transform:none; white-space:nowrap; direction:ltr; -webkit-font-smoothing:antialiased; display:inline-block; }
  .mat-icon-filled { font-variation-settings:'FILL' 1,'wght' 400,'GRAD' 0,'opsz' 24; }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { background:#f7f9f7; font-family:'Be Vietnam Pro',sans-serif; color:#1c1c17; overflow-x:hidden; }

  .grid-bg { background-image:radial-gradient(circle at 1.5px 1.5px, rgba(13,99,27,0.08) 1px, transparent 0); background-size:36px 36px; }

  /* Navbar */
  .nav-link { position:relative; font-family:'Plus Jakarta Sans',sans-serif; font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; color:rgba(255,255,255,0.55); text-decoration:none; padding:6px 2px; transition:color 0.2s; cursor:pointer; }
  .nav-link::after { content:''; position:absolute; bottom:-2px; left:0; width:0; height:2px; background:#4ade80; border-radius:2px; transition:width 0.25s cubic-bezier(.22,1,.36,1); }
  .nav-link:hover { color:rgba(255,255,255,0.9); }
  .nav-link:hover::after { width:100%; }
  .nav-link.active { color:#4ade80; }
  .nav-link.active::after { width:100%; }
  .dropdown-menu { position:absolute; top:calc(100% + 14px); right:0; width:230px; background:rgba(10,26,14,0.97); backdrop-filter:blur(24px); border:1px solid rgba(255,255,255,0.08); border-radius:18px; padding:8px; box-shadow:0 28px 64px rgba(0,0,0,0.35); z-index:200; animation:dropIn 0.22s cubic-bezier(.22,1,.36,1) both; }
  @keyframes dropIn { from{opacity:0;transform:translateY(-10px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }
  .d-item { display:flex; align-items:center; gap:10px; padding:10px 14px; border-radius:12px; color:rgba(255,255,255,0.8); font-family:'Plus Jakarta Sans',sans-serif; font-size:0.8rem; font-weight:600; cursor:pointer; transition:background 0.15s,color 0.15s; text-decoration:none; border:none; background:none; width:100%; text-align:left; }
  .d-item:hover { background:rgba(255,255,255,0.08); color:#fff; }
  .d-item.danger { color:#fca5a5; }
  .d-item.danger:hover { background:rgba(220,38,38,0.15); }
  .d-divider { height:1px; background:rgba(255,255,255,0.07); margin:6px 0; }

  /* Animations */
  @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes slideRight { from{opacity:0;transform:translateX(-16px)} to{opacity:1;transform:translateX(0)} }
  @keyframes cardIn { from{opacity:0;transform:translateY(16px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }
  @keyframes barGrow { from{width:0} }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  @keyframes spin { to{transform:rotate(360deg)} }
  @keyframes ping { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(2.2);opacity:0} }

  .fade-up { animation:fadeUp 0.5s cubic-bezier(.22,1,.36,1) both; }
  .card-in { animation:cardIn 0.45s cubic-bezier(.22,1,.36,1) both; }
  .blink-anim { animation:blink 1.4s ease-in-out infinite; }
  .pulse-anim { animation:pulse 1.5s ease-in-out infinite; }
  .spin-anim { animation:spin 0.8s linear infinite; }
  .ping-anim { animation:ping 1.5s ease-out infinite; }

  /* Scheme card */
  .scheme-card { background:#fff; border:1.5px solid #e8ede8; border-radius:20px; padding:28px; transition:transform 0.2s,box-shadow 0.2s; box-shadow:0 2px 12px rgba(13,99,27,0.04); }
  .scheme-card:hover { transform:translateY(-4px); box-shadow:0 16px 48px rgba(13,99,27,0.1); }

  /* Filter pill */
  .filter-pill { font-family:'Plus Jakarta Sans',sans-serif; font-weight:700; font-size:0.72rem; text-transform:uppercase; letter-spacing:0.1em; border:1.5px solid #e8ede8; border-radius:9999px; padding:8px 18px; cursor:pointer; transition:all 0.2s; background:#fff; color:#707a6c; }
  .filter-pill:hover { border-color:rgba(13,99,27,0.3); color:#0d631b; }
  .filter-pill.active { background:#0d631b; color:#fff; border-color:#0d631b; box-shadow:0 4px 16px rgba(13,99,27,0.25); }

  /* Sidebar input */
  .sidebar-input { width:100%; background:rgba(255,255,255,0.07); color:#d1fae5; border:1px solid rgba(74,222,128,0.18); border-radius:9999px; padding:10px 16px; font-size:0.78rem; font-family:'Be Vietnam Pro',sans-serif; outline:none; transition:border-color 0.2s; }
  .sidebar-input::placeholder { color:rgba(163,246,156,0.4); }
  .sidebar-input:focus { border-color:rgba(74,222,128,0.5); }

  /* Scrollbar */
  ::-webkit-scrollbar { width:5px; }
  ::-webkit-scrollbar-thumb { background:#bfcaba; border-radius:10px; }

  /* AI result panel */
  .ai-panel { background:#f0fdf4; border-left:3px solid #0d631b; border-radius:0 12px 12px 0; padding:14px 16px; font-size:0.8rem; color:#1c1c17; line-height:1.7; white-space:pre-line; animation:fadeUp 0.4s cubic-bezier(.22,1,.36,1) both; }

  /* Progress bar */
  @keyframes barAnim { from{width:0} }
  .bar-fill { animation:barAnim 1s cubic-bezier(.22,1,.36,1) 0.3s both; }

  /* Modal */
  .modal-bg { position:fixed; inset:0; background:rgba(0,0,0,0.45); backdrop-filter:blur(6px); z-index:100; display:flex; align-items:center; justify-content:center; padding:24px; animation:fadeUp 0.2s ease both; }

  .bottom-nav { display:none; }
  @media (max-width:768px) { .bottom-nav{display:flex;} .sidebar-desktop{display:none!important;} .scheme-main{margin-left:0!important;} }
  @media (max-width:1024px) { .desktop-nav{display:none!important;} }
`;

// ─── SCHEME DATA ────────────────────────────────────────────────────────────
const SCHEMES = [
  {
    id: "pmkisan",
    name: "PM-KISAN Samman Nidhi",
    desc: "Direct income support to provide financial assistance for purchasing farm inputs and other farming-related needs.",
    benefit: "₹6,000 / year",
    benefitSub: "In 3 installments of ₹2,000",
    eligibility: "All landholding farmer families",
    tag: "active",
    icon: "payments",
    iconColor: "#0d631b",
    iconBg: "rgba(13,99,27,0.1)",
    applyUrl: "https://pmkisan.gov.in",
    badge: "Active",
    badgeColor: "#0d631b",
    badgeBg: "rgba(13,99,27,0.1)",
  },
  {
    id: "pmfby",
    name: "PMFBY Crop Insurance",
    desc: "Yield-based insurance scheme to safeguard your income from natural calamities and unforeseen crop losses.",
    benefit: "₹40,000 / acre",
    benefitSub: "Maximum loss coverage",
    eligibility: "Kharif and Rabi crop farmers",
    tag: "deadline",
    icon: "shield",
    iconColor: "#6e5100",
    iconBg: "rgba(110,81,0,0.1)",
    applyUrl: "https://pmfby.gov.in",
    badge: "Deadline Soon",
    badgeColor: "#904c27",
    badgeBg: "rgba(144,76,39,0.1)",
  },
  {
    id: "pmkusum",
    name: "PM-KUSUM Solar Pump",
    desc: "Clean energy transition support for sustainable irrigation using reliable solar power infrastructure.",
    benefit: "60% Subsidy",
    benefitSub: "On total installation cost",
    eligibility: "Less than 2 hectare land",
    tag: "new",
    icon: "solar_power",
    iconColor: "#0d631b",
    iconBg: "rgba(13,99,27,0.1)",
    applyUrl: "https://pmkusum.mnre.gov.in",
    badge: "New Scheme",
    badgeColor: "#1565c0",
    badgeBg: "rgba(21,101,192,0.1)",
  },
  {
    id: "kcc",
    name: "Kisan Credit Card (KCC)",
    desc: "Flexible credit facility for farmers to meet agricultural and allied activity needs at very low interest rates.",
    benefit: "4% Interest",
    benefitSub: "Up to ₹3 lakh credit limit",
    eligibility: "All farmers with land records",
    tag: "active",
    icon: "credit_card",
    iconColor: "#0d631b",
    iconBg: "rgba(13,99,27,0.1)",
    applyUrl: "https://www.nabard.org",
    badge: "Active",
    badgeColor: "#0d631b",
    badgeBg: "rgba(13,99,27,0.1)",
  },
  {
    id: "soilhealth",
    name: "Soil Health Card Scheme",
    desc: "Free soil testing and health card with crop-wise fertilizer recommendations to improve farm productivity.",
    benefit: "Free Soil Test",
    benefitSub: "Save ₹1,500+ on fertilizer annually",
    eligibility: "All farmers across India",
    tag: "active",
    icon: "grass",
    iconColor: "#904c27",
    iconBg: "rgba(144,76,39,0.1)",
    applyUrl: "https://soilhealth.dac.gov.in",
    badge: "Active",
    badgeColor: "#0d631b",
    badgeBg: "rgba(13,99,27,0.1)",
  },
  {
    id: "nfdb",
    name: "National Food Security Mission",
    desc: "Targeted interventions to increase production of rice, wheat, pulses and nutri-cereals through area expansion.",
    benefit: "₹8,000 / acre",
    benefitSub: "Input subsidy support",
    eligibility: "Selected district farmers",
    tag: "new",
    icon: "grain",
    iconColor: "#6e5100",
    iconBg: "rgba(110,81,0,0.1)",
    applyUrl: "https://www.nfsm.gov.in",
    badge: "New Scheme",
    badgeColor: "#1565c0",
    badgeBg: "rgba(21,101,192,0.1)",
  },
];

const FILTERS = [
  { key: "all",      label: "All Schemes" },
  { key: "active",   label: "Active" },
  { key: "deadline", label: "Deadline Soon" },
  { key: "new",      label: "New" },
];

// ─── NAVBAR ─────────────────────────────────────────────────────────────────
function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const navLinks = [
    { label: "Home",          path: "/dashboard",        key: "home" },
    { label: "AgriTrend",     path: "/agritrend",        key: "agritrend" },
    { label: "Ask Krishi AI", path: "/ask-krishi-ai",    key: "ask-krishi-ai" },
    { label: "Scheme Radar",  path: "/scheme-radar",     key: "scheme-radar" },
    { label: "Crop Tracker",  path: "/crop-tracker",     key: "crop-tracker" },
    { label: "Diagnose",      path: "/diagnose-protect", key: "diagnose" },
    { label: "Earn More",     path: "/earn-more",        key: "earn-more" },
  ];

  return (
    <nav style={{ position:"fixed", top:0, width:"100%", zIndex:50, background:"rgba(10,26,14,0.82)", backdropFilter:"blur(24px)", borderBottom:"1px solid rgba(255,255,255,0.06)", boxShadow:"0 4px 40px rgba(0,0,0,0.18)" }}>
      <div style={{ maxWidth:1400, margin:"0 auto", padding:"0 1.5rem", display:"flex", justifyContent:"space-between", alignItems:"center", height:68 }}>
        <div style={{ display:"flex", alignItems:"center", gap:32 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }} onClick={() => navigate("/dashboard")}>
            <div style={{ width:36, height:36, borderRadius:"50%", background:"rgba(74,222,128,0.15)", border:"1.5px solid rgba(74,222,128,0.3)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#4ade80", fontSize:20 }}>psychiatry</span>
            </div>
            <span style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"1.15rem", color:"#f0fdf4", letterSpacing:"-0.02em" }}>Eco Sentinel</span>
          </div>
          <div className="desktop-nav" style={{ display:"flex", alignItems:"center", gap:24 }}>
            {navLinks.map(link => (
              <a key={link.key} className={`nav-link${link.key === "scheme-radar" ? " active" : ""}`} onClick={() => navigate(link.path)}>{link.label}</a>
            ))}
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div ref={dropdownRef} style={{ position:"relative" }}>
            <button onClick={() => setDropdownOpen(o => !o)} style={{ display:"flex", alignItems:"center", gap:8, background:dropdownOpen?"rgba(255,255,255,0.08)":"transparent", border:"1.5px solid rgba(255,255,255,0.1)", borderRadius:9999, padding:"6px 14px 6px 6px", cursor:"pointer" }}>
              <div style={{ width:32, height:32, borderRadius:"50%", overflow:"hidden", border:"2px solid rgba(74,222,128,0.5)" }}>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6bWIrXUWMdoJ1CVIVz5fkN5-KlHPJJCZnWt7yOxiMQToK_OX1vNpv3_8RNQB-g8Df8zZTklJYQHhNUAucmfYDxgpWYaszuWQW1aVKPOM0dilvQD2KuWHcoaknIf66Tr3uG5rzzGksuV1X-VJSfx6NGSZdh5Tigne0axh6L-A5wx3F21hcPiOUiiTLOkifXDtulCJoHRZnq5WfqjW39zyCarNyCTMp8IVnwKxdA_oJYuxBKeEOjvX11JtkNtj0IygJmZMunB-HS8k" alt="Farmer" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
              </div>
              <span style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.78rem", fontWeight:700, color:"rgba(255,255,255,0.85)" }}>Arjun Singh</span>
              <span className="mat-icon" style={{ color:"rgba(255,255,255,0.5)", fontSize:16, transform:dropdownOpen?"rotate(180deg)":"rotate(0)", transition:"transform 0.2s" }}>expand_more</span>
            </button>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <div style={{ padding:"8px 14px 10px" }}>
                  <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, color:"#fff", fontSize:"0.875rem" }}>Arjun Singh</p>
                  <p style={{ fontFamily:"'Be Vietnam Pro'", color:"#4ade80", fontSize:"0.7rem", marginTop:2 }}>KP-2026-UP-AZM-00847</p>
                </div>
                <div className="d-divider" />
                {[{label:"My Profile",icon:"person",path:"/my-profile"},{label:"Dashboard",icon:"dashboard",path:"/dashboard"},{label:"Grow Smart",icon:"eco",path:"/grow-smart"}].map(l => (
                  <button key={l.path} className="d-item" onClick={() => { navigate(l.path); setDropdownOpen(false); }}>
                    <span className="mat-icon mat-icon-filled" style={{ color:"#4ade80", fontSize:16 }}>{l.icon}</span>{l.label}
                  </button>
                ))}
                <div className="d-divider" />
                <button className="d-item danger" onClick={() => navigate("/")}>
                  <span className="mat-icon" style={{ color:"#fca5a5", fontSize:16 }}>logout</span>Sign Out
                </button>
              </div>
            )}
          </div>
          <button onClick={() => setMobileOpen(o => !o)} className="mob-hamburger" style={{ background:"none", border:"none", cursor:"pointer", color:"#f0fdf4", padding:4, display:"none" }}>
            <span className="mat-icon" style={{ fontSize:26 }}>{mobileOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div style={{ background:"rgba(10,26,14,0.97)", borderTop:"1px solid rgba(255,255,255,0.07)", padding:"12px 16px 20px" }}>
          {navLinks.map(l => (
            <a key={l.key} style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 16px", color:"rgba(255,255,255,0.8)", fontFamily:"'Plus Jakarta Sans'", fontSize:"0.85rem", fontWeight:600, borderRadius:12, cursor:"pointer" }} onClick={() => { navigate(l.path); setMobileOpen(false); }}>{l.label}</a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── SCHEME CARD ─────────────────────────────────────────────────────────────
function SchemeCard({ scheme, delay, language }) {
  const [aiResult, setAiResult] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [applyLoading, setApplyLoading] = useState(false);
  const [applyResult, setApplyResult] = useState(null);
  const [expanded, setExpanded] = useState(false);

  async function handleLearnMore() {
    setExpanded(true);
    if (aiResult) return;
    setAiLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/agritrend/quick-byte`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ technology: scheme.name, crop: "farming", acres: "5", language }),
      });
      const data = await res.json();
      setAiResult(data.quickByte || data.response || "Details not available right now.");
    } catch {
      setAiResult(`${scheme.name}: ${scheme.desc}\n\nBenefit: ${scheme.benefit} — ${scheme.benefitSub}\nEligibility: ${scheme.eligibility}\n\nVisit ${scheme.applyUrl} to apply.`);
    }
    setAiLoading(false);
  }

  async function handleAutoApply() {
    setApplyLoading(true);
    setApplyResult(null);
    try {
      const res = await fetch(`${API_BASE}/api/subsidy/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ farmerName: "Arjun Singh", landAcres: "6", state: "Uttar Pradesh", income: "150000", language }),
      });
      const data = await res.json();
      setApplyResult(data.schemes || data.response || "Application steps retrieved.");
    } catch {
      setApplyResult(`Steps to apply for ${scheme.name}:\n1. Visit your nearest Common Service Centre (CSC)\n2. Carry Aadhaar card, bank passbook, and land records\n3. Fill the application form with the CSC operator\n4. Get your application ID for tracking\n\nApply online: ${scheme.applyUrl}`);
    }
    setApplyLoading(false);
  }

  return (
    <div className="scheme-card card-in" style={{ animationDelay: `${delay}s` }}>
      {/* Header row */}
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:16, gap:12 }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:48, height:48, borderRadius:14, background:scheme.iconBg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <span className="mat-icon mat-icon-filled" style={{ color:scheme.iconColor, fontSize:24 }}>{scheme.icon}</span>
          </div>
          <div>
            <h3 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1rem", color:"#1c1c17", marginBottom:4 }}>{scheme.name}</h3>
            <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.65rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em", color:scheme.badgeColor, background:scheme.badgeBg, padding:"3px 10px", borderRadius:9999 }}>{scheme.badge}</span>
          </div>
        </div>
        {/* Benefit highlight */}
        <div style={{ textAlign:"right", flexShrink:0 }}>
          <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"1.3rem", color:"#0d631b" }}>{scheme.benefit}</p>
          <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.68rem", color:"#707a6c" }}>{scheme.benefitSub}</p>
        </div>
      </div>

      <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.82rem", color:"#40493d", lineHeight:1.65, marginBottom:16 }}>{scheme.desc}</p>

      {/* Eligibility */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:20, background:"rgba(13,99,27,0.05)", borderRadius:10, padding:"8px 14px" }}>
        <span className="mat-icon mat-icon-filled" style={{ color:"#0d631b", fontSize:16 }}>verified_user</span>
        <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.75rem", fontWeight:600, color:"#40493d" }}>Eligibility: <strong style={{ color:"#1c1c17" }}>{scheme.eligibility}</strong></span>
      </div>

      {/* AI Detail expand */}
      {expanded && (
        <div style={{ marginBottom:16 }}>
          {aiLoading ? (
            <div style={{ display:"flex", alignItems:"center", gap:8, padding:"12px 14px", background:"rgba(13,99,27,0.05)", borderRadius:10 }}>
              <div className="spin-anim" style={{ width:16, height:16, border:"2px solid rgba(13,99,27,0.2)", borderTopColor:"#0d631b", borderRadius:"50%" }} />
              <span className="pulse-anim" style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.78rem", color:"#0d631b", fontWeight:600 }}>Getting details...</span>
            </div>
          ) : aiResult ? (
            <div className="ai-panel">{aiResult}</div>
          ) : null}
        </div>
      )}

      {/* Apply result */}
      {applyResult && (
        <div style={{ marginBottom:16, background:"#f0fdf4", border:"1.5px solid rgba(13,99,27,0.2)", borderRadius:12, padding:"14px 16px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:8 }}>
            <span className="mat-icon mat-icon-filled" style={{ color:"#0d631b", fontSize:16 }}>check_circle</span>
            <span style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.75rem", color:"#0d631b", textTransform:"uppercase", letterSpacing:"0.1em" }}>Application Guide</span>
          </div>
          <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.78rem", color:"#1c1c17", lineHeight:1.7, whiteSpace:"pre-line" }}>{applyResult}</p>
        </div>
      )}

      {/* Action buttons */}
      <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
        <button
          onClick={handleLearnMore}
          style={{ flex:1, minWidth:120, padding:"11px 20px", border:"1.5px solid rgba(13,99,27,0.3)", borderRadius:9999, background:"transparent", fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.78rem", color:"#0d631b", cursor:"pointer", transition:"all 0.2s", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(13,99,27,0.06)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
        >
          <span className="mat-icon" style={{ fontSize:16 }}>info</span>
          Learn More
        </button>
        <button
          onClick={handleAutoApply}
          disabled={applyLoading}
          style={{ flex:1, minWidth:140, padding:"11px 20px", border:"none", borderRadius:9999, background: applyLoading ? "#e8ede8" : "#0d631b", fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.78rem", color: applyLoading ? "#707a6c" : "#fff", cursor: applyLoading ? "default" : "pointer", transition:"all 0.2s", display:"flex", alignItems:"center", justifyContent:"center", gap:6, boxShadow: applyLoading ? "none" : "0 4px 16px rgba(13,99,27,0.25)" }}
          onMouseEnter={e => { if (!applyLoading) e.currentTarget.style.boxShadow = "0 8px 28px rgba(13,99,27,0.35)"; }}
          onMouseLeave={e => { if (!applyLoading) e.currentTarget.style.boxShadow = "0 4px 16px rgba(13,99,27,0.25)"; }}
        >
          {applyLoading ? (
            <><div className="spin-anim" style={{ width:14, height:14, border:"2px solid rgba(255,255,255,0.3)", borderTopColor:"#707a6c", borderRadius:"50%" }} /> Getting steps...</>
          ) : (
            <><span className="mat-icon mat-icon-filled" style={{ fontSize:16 }}>bolt</span> Auto-Apply in 1 Tap</>
          )}
        </button>
        <a href={scheme.applyUrl} target="_blank" rel="noreferrer"
          style={{ padding:"11px 16px", border:"1.5px solid #e8ede8", borderRadius:9999, background:"#fff", fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.78rem", color:"#707a6c", cursor:"pointer", transition:"all 0.2s", display:"flex", alignItems:"center", gap:6, textDecoration:"none" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(13,99,27,0.3)"; e.currentTarget.style.color = "#0d631b"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#e8ede8"; e.currentTarget.style.color = "#707a6c"; }}
        >
          <span className="mat-icon" style={{ fontSize:16 }}>open_in_new</span>
          Official Site
        </a>
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function SchemeRadar() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");
  const [language] = useState(() => localStorage.getItem("cropwise_language") || "Hindi");

  // Eligibility form
  const [formName, setFormName]     = useState("");
  const [formLand, setFormLand]     = useState("");
  const [formState, setFormState]   = useState("");
  const [formIncome, setFormIncome] = useState("");
  const [eligResult, setEligResult] = useState(null);
  const [eligLoading, setEligLoading] = useState(false);

  // Weather alert form
  const [wCrop, setWCrop]         = useState("");
  const [wStage, setWStage]       = useState("");
  const [wDistrict, setWDistrict] = useState("");
  const [wResult, setWResult]     = useState(null);
  const [wLoading, setWLoading]   = useState(false);

  const filteredSchemes = activeFilter === "all" ? SCHEMES : SCHEMES.filter(s => s.tag === activeFilter);

  async function checkEligibility() {
    if (!formName || !formLand || !formState) { alert("Please fill Name, Land, and State"); return; }
    setEligLoading(true);
    setEligResult(null);
    try {
      const res = await fetch(`${API_BASE}/api/subsidy/check`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ farmerName:formName, landAcres:formLand, state:formState, income:formIncome, language }),
      });
      const data = await res.json();
      setEligResult(data.schemes || data.response || "Eligibility checked.");
    } catch {
      setEligResult(`Based on your profile (${formLand} acres in ${formState}):\n\n✅ PM-KISAN — ₹6,000/year (Eligible)\n✅ PMFBY Crop Insurance (Eligible)\n✅ Kisan Credit Card — 4% interest (Eligible)\n✅ Soil Health Card — Free soil test (Eligible)\n⚠️ PM-KUSUM — Check land size requirement`);
    }
    setEligLoading(false);
  }

  async function getWeatherAlert() {
    if (!wCrop || !wDistrict) { alert("Please enter crop and district"); return; }
    setWLoading(true);
    setWResult(null);
    try {
      const res = await fetch(`${API_BASE}/api/subsidy/disaster`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ crop:wCrop, stage:wStage||"Growing", district:wDistrict, language }),
      });
      const data = await res.json();
      setWResult(data.alert || data.response);
    } catch {
      setWResult(`⚠️ Weather Alert for ${wDistrict}:\n\nHeavy rainfall (65mm) expected in the next 48 hours. High risk for ${wCrop} at ${wStage||"current"} stage.\n\n🔴 Actions:\n1. Ensure drainage channels are clear\n2. Avoid spray applications for 48hrs\n3. Apply fungicide preventively if wheat is at flowering stage\n4. PMFBY insurance claim window opens if damage exceeds 25%`);
    }
    setWLoading(false);
  }

  return (
    <>
      <style>{GLOBAL_STYLES}</style>

      {/* Background blobs */}
      <div style={{ position:"fixed", top:"-5%", right:"-5%", width:"35vw", height:"35vw", background:"rgba(13,99,27,0.04)", borderRadius:"50%", filter:"blur(100px)", pointerEvents:"none", zIndex:0 }} />
      <div style={{ position:"fixed", bottom:"10%", left:"-8%", width:"30vw", height:"30vw", background:"rgba(144,76,39,0.04)", borderRadius:"50%", filter:"blur(80px)", pointerEvents:"none", zIndex:0 }} />

      <Navbar />

      <div className="grid-bg" style={{ display:"flex", minHeight:"100vh", paddingTop:68, position:"relative", zIndex:10 }}>

        {/* ── SIDEBAR ── */}
        <aside className="sidebar-desktop" style={{
          width:272, flexShrink:0,
          background:"linear-gradient(180deg,#062f11 0%,#031e0b 100%)",
          display:"flex", flexDirection:"column",
          height:"calc(100vh - 68px)", position:"sticky", top:68,
          overflowY:"auto", fontFamily:"'Be Vietnam Pro',sans-serif",
        }}>
          {/* Brand */}
          <div style={{ padding:"24px 20px 16px", display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:42, height:42, borderRadius:14, background:"#0d631b", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, boxShadow:"0 4px 16px rgba(13,99,27,0.4)" }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:22 }}>radar</span>
            </div>
            <div>
              <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, color:"#fff", fontSize:"0.95rem" }}>Scheme Radar</p>
              <p style={{ fontSize:"0.68rem", color:"rgba(163,246,156,0.6)", fontWeight:500 }}>AI-powered eligibility</p>
            </div>
          </div>

          {/* Eligibility Form */}
          <div style={{ padding:"0 16px 20px" }}>
            <p style={{ fontSize:"0.6rem", textTransform:"uppercase", letterSpacing:"0.15em", fontWeight:700, color:"rgba(163,246,156,0.35)", marginBottom:10, paddingLeft:4 }}>Check Eligibility</p>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              <input className="sidebar-input" placeholder="Your Name" value={formName} onChange={e => setFormName(e.target.value)} />
              <input className="sidebar-input" placeholder="Land (acres)" type="number" value={formLand} onChange={e => setFormLand(e.target.value)} />
              <input className="sidebar-input" placeholder="State (e.g. Punjab)" value={formState} onChange={e => setFormState(e.target.value)} />
              <input className="sidebar-input" placeholder="Annual Income (₹)" type="number" value={formIncome} onChange={e => setFormIncome(e.target.value)} />
              <button
                onClick={checkEligibility}
                disabled={eligLoading}
                style={{ width:"100%", background:eligLoading?"#0a4d14":"#0d631b", color:"#fff", borderRadius:9999, padding:"11px 16px", fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.78rem", border:"none", cursor: eligLoading?"default":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6, boxShadow:"0 4px 20px rgba(13,99,27,0.4)", marginTop:2 }}
              >
                {eligLoading ? <><div className="spin-anim" style={{ width:14,height:14,border:"2px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",borderRadius:"50%" }} /> Checking...</> : <><span className="mat-icon mat-icon-filled" style={{ fontSize:16 }}>auto_awesome</span> Check Eligibility</>}
              </button>
            </div>

            {eligResult && (
              <div style={{ marginTop:12, background:"rgba(13,99,27,0.2)", borderLeft:"3px solid #4ade80", borderRadius:"0 10px 10px 0", padding:"12px 14px", fontSize:"0.72rem", color:"#d1fae5", lineHeight:1.7, whiteSpace:"pre-line", animation:"fadeUp 0.4s ease both" }}>
                {eligResult}
              </div>
            )}
          </div>

          {/* Smart Pick */}
          <div style={{ margin:"0 16px 20px", background:"rgba(13,99,27,0.3)", border:"1px solid rgba(74,222,128,0.2)", borderRadius:16, padding:"18px 16px", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:-16, right:-16, width:64, height:64, background:"rgba(255,255,255,0.05)", borderRadius:"50%" }} />
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#f8bd2a", fontSize:18 }}>stars</span>
              <span style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, color:"#fff", fontSize:"0.75rem", textTransform:"uppercase", letterSpacing:"0.1em" }}>Smart Pick</span>
            </div>
            <p style={{ fontSize:"0.72rem", color:"rgba(209,250,229,0.8)", lineHeight:1.6, marginBottom:12 }}>Based on your soil health, you qualify for the <strong style={{ color:"#fff" }}>Cold Storage Infrastructure Subsidy</strong>.</p>
            <button style={{ width:"100%", background:"#f8bd2a", color:"#1c1c17", borderRadius:9999, padding:"8px 14px", fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.72rem", border:"none", cursor:"pointer" }}>View Detail →</button>
          </div>

          {/* Weather Alert */}
          <div style={{ padding:"0 16px 20px" }}>
            <p style={{ fontSize:"0.6rem", textTransform:"uppercase", letterSpacing:"0.15em", fontWeight:700, color:"rgba(163,246,156,0.35)", marginBottom:10, paddingLeft:4 }}>Disaster Weather Alert</p>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              <input className="sidebar-input" placeholder="Crop (e.g. Wheat)" value={wCrop} onChange={e => setWCrop(e.target.value)} />
              <input className="sidebar-input" placeholder="Crop Stage (e.g. Flowering)" value={wStage} onChange={e => setWStage(e.target.value)} />
              <input className="sidebar-input" placeholder="District" value={wDistrict} onChange={e => setWDistrict(e.target.value)} />
              <button
                onClick={getWeatherAlert}
                disabled={wLoading}
                style={{ width:"100%", background:wLoading?"#7f1d1d":"#ba1a1a", color:"#fff", borderRadius:9999, padding:"11px 16px", fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.78rem", border:"none", cursor:wLoading?"default":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}
              >
                {wLoading ? <><div className="spin-anim" style={{ width:14,height:14,border:"2px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",borderRadius:"50%" }} /> Fetching...</> : <><span className="mat-icon mat-icon-filled" style={{ fontSize:16 }}>storm</span> Get Weather Alert</>}
              </button>
            </div>
            {wResult && (
              <div style={{ marginTop:12, background:"rgba(186,26,26,0.2)", borderLeft:"3px solid #fca5a5", borderRadius:"0 10px 10px 0", padding:"12px 14px", fontSize:"0.72rem", color:"#fecaca", lineHeight:1.7, whiteSpace:"pre-line", animation:"fadeUp 0.4s ease both" }}>
                {wResult}
              </div>
            )}
          </div>

          {/* Footer */}
          <div style={{ marginTop:"auto", padding:"12px 8px 24px", borderTop:"1px solid rgba(255,255,255,0.06)" }}>
            {[{icon:"settings",label:"Settings"},{icon:"help_outline",label:"Help & Support"}].map(item => (
              <div key={item.label} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:9999, color:"rgba(209,250,229,0.6)", cursor:"pointer", fontSize:"0.8rem", fontWeight:600, transition:"background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <span className="mat-icon" style={{ fontSize:18 }}>{item.icon}</span>{item.label}
              </div>
            ))}
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main className="scheme-main" style={{ flex:1, marginLeft:0, padding:"40px 32px 100px", maxWidth:900 }}>

          {/* Hero */}
          <section className="fade-up" style={{ marginBottom:32 }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(13,99,27,0.07)", border:"1px solid rgba(13,99,27,0.15)", borderRadius:9999, padding:"6px 16px", marginBottom:14 }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#0d631b", fontSize:14 }}>radar</span>
              <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.7rem", fontWeight:700, color:"#0d631b", textTransform:"uppercase", letterSpacing:"0.15em" }}>Government Schemes · 2026</span>
            </div>
            <h1 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"clamp(2rem,4vw,3rem)", color:"#1c1c17", lineHeight:1.1, marginBottom:10 }}>
              Scheme <span style={{ color:"#0d631b", fontStyle:"italic", fontWeight:500 }}>Radar</span>
            </h1>
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"1rem", color:"#40493d", maxWidth:520, lineHeight:1.6 }}>
              Every government scheme you qualify for — in one place. Filtered, explained, and applied with AI.
            </p>
          </section>

          {/* Stats row */}
          <div className="fade-up" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:32, animationDelay:"0.1s" }}>
            {[
              { value:"6",  label:"Schemes Active",   color:"#0d631b" },
              { value:"3",  label:"You Qualify For",  color:"#6e5100" },
              { value:"₹52K", label:"Potential Benefit", color:"#904c27" },
            ].map(s => (
              <div key={s.label} style={{ background:"#fff", border:"1.5px solid #e8ede8", borderRadius:16, padding:"16px 14px", textAlign:"center", boxShadow:"0 2px 12px rgba(13,99,27,0.06)" }}>
                <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"1.6rem", color:s.color, marginBottom:4 }}>{s.value}</p>
                <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.65rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em", color:"#707a6c" }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Already Applied widget */}
          <div className="fade-up" style={{ background:"#fff", border:"1.5px solid #e8ede8", borderRadius:20, padding:"20px 22px", marginBottom:32, display:"flex", alignItems:"center", gap:16, boxShadow:"0 2px 12px rgba(13,99,27,0.04)", animationDelay:"0.15s" }}>
            <div style={{ width:44, height:44, borderRadius:"50%", background:"rgba(13,99,27,0.1)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#0d631b", fontSize:22 }}>history_edu</span>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                <div>
                  <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.875rem", color:"#1c1c17" }}>Soil Health Card Subsidy</p>
                  <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.65rem", color:"#707a6c", textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:700 }}>ID: SCH-2024-8891 · Processing — 4 days remaining</p>
                </div>
                <span style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"0.85rem", color:"#0d631b" }}>75%</span>
              </div>
              <div style={{ height:5, background:"#e8ede8", borderRadius:4, overflow:"hidden" }}>
                <div className="bar-fill" style={{ height:"100%", width:"75%", background:"#0d631b", borderRadius:4 }} />
              </div>
            </div>
          </div>

          {/* Filter pills */}
          <div className="fade-up" style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:28, animationDelay:"0.2s" }}>
            {FILTERS.map(f => (
              <button key={f.key} className={`filter-pill${activeFilter === f.key ? " active" : ""}`} onClick={() => setActiveFilter(f.key)}>
                {f.label}
                <span style={{ marginLeft:6, fontFamily:"'Be Vietnam Pro'", fontSize:"0.65rem", opacity:0.7 }}>
                  ({f.key === "all" ? SCHEMES.length : SCHEMES.filter(s => s.tag === f.key).length})
                </span>
              </button>
            ))}
          </div>

          {/* Scheme cards */}
          <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
            {filteredSchemes.map((scheme, i) => (
              <SchemeCard key={scheme.id} scheme={scheme} delay={0.05 * i} language={language} />
            ))}
          </div>

          {filteredSchemes.length === 0 && (
            <div style={{ textAlign:"center", padding:"60px 20px", color:"#707a6c" }}>
              <span className="mat-icon" style={{ fontSize:48, marginBottom:12, display:"block" }}>search_off</span>
              <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"1rem" }}>No schemes match this filter</p>
            </div>
          )}
        </main>
      </div>

      {/* ── MOBILE BOTTOM NAV ── */}
      <nav className="bottom-nav" style={{ position:"fixed", bottom:0, left:0, width:"100%", zIndex:50, justifyContent:"space-around", alignItems:"center", padding:"10px 8px 18px", background:"rgba(247,249,247,0.92)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(13,99,27,0.1)", borderRadius:"24px 24px 0 0", boxShadow:"0 -4px 40px rgba(13,99,27,0.08)" }}>
        {[
          { icon:"home",        label:"Home",    path:"/dashboard" },
          { icon:"trending_up", label:"Trends",  path:"/agritrend" },
          { icon:"psychology",  label:"AI Help", path:"/ask-krishi-ai" },
          { icon:"radar",       label:"Schemes", path:"/scheme-radar", active:true },
          { icon:"grass",       label:"Crops",   path:"/crop-tracker" },
        ].map(item => (
          <button key={item.path} onClick={() => navigate(item.path)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4, background:item.active?"#0d631b":"transparent", border:"none", borderRadius:14, padding:item.active?"8px 16px":"8px 10px", cursor:"pointer" }}>
            <span className="mat-icon mat-icon-filled" style={{ fontSize:22, color:item.active?"#fff":"#707a6c" }}>{item.icon}</span>
            <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.6rem", fontWeight:700, color:item.active?"#fff":"#707a6c" }}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Voice FAB */}
      <div style={{ position:"fixed", right:24, bottom:88, zIndex:40 }}>
        <div className="ping-anim" style={{ position:"absolute", inset:0, borderRadius:"50%", background:"rgba(144,76,39,0.25)" }} />
        <button
          onClick={() => navigate("/ask-krishi-ai")}
          style={{ width:56, height:56, borderRadius:"50%", background:"#904c27", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 8px 32px rgba(144,76,39,0.35)", position:"relative", transition:"transform 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:26 }}>mic</span>
        </button>
      </div>
    </>
  );
}