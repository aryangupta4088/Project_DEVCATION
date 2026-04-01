import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:3000";

// ─── GLOBAL STYLES ──────────────────────────────────────────────────────────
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
  .d-item { display:flex; align-items:center; gap:10px; padding:10px 14px; border-radius:12px; color:rgba(255,255,255,0.8); font-family:'Plus Jakarta Sans',sans-serif; font-size:0.8rem; font-weight:600; cursor:pointer; transition:background 0.15s; border:none; background:none; width:100%; text-align:left; }
  .d-item:hover { background:rgba(255,255,255,0.08); color:#fff; }
  .d-item.danger { color:#fca5a5; }
  .d-item.danger:hover { background:rgba(220,38,38,0.15); }
  .d-divider { height:1px; background:rgba(255,255,255,0.07); margin:6px 0; }

  /* Animations */
  @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes msgIn  { from{opacity:0;transform:translateY(12px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }
  @keyframes barGrow { from{width:0} }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.35} }
  @keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
  @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
  @keyframes spin { to{transform:rotate(360deg)} }
  @keyframes ping { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(2.2);opacity:0} }

  .fade-up   { animation:fadeUp  0.5s cubic-bezier(.22,1,.36,1) both; }
  .msg-in    { animation:msgIn   0.35s cubic-bezier(.22,1,.36,1) both; }
  .bar-fill  { animation:barGrow 1s cubic-bezier(.22,1,.36,1) 0.35s both; }
  .blink-anim { animation:blink 2s ease-in-out infinite; }
  .typing-dot { animation:bounce 1.2s ease-in-out infinite; }
  .spin-anim { animation:spin 0.8s linear infinite; }
  .ping-anim { animation:ping 1.5s ease-out infinite; }
  .shimmer-btn {
    background: linear-gradient(90deg,#0d631b 25%,#1b8a2a 50%,#0d631b 75%);
    background-size: 200% auto;
    animation: shimmer 2s linear infinite;
  }

  /* Soil card hover */
  .soil-card { transition:transform 0.2s,box-shadow 0.2s; }
  .soil-card:hover { transform:translateY(-4px); box-shadow:0 12px 28px rgba(13,99,27,0.1); }

  /* Timeline hover */
  .timeline-item { transition:background 0.2s,transform 0.15s; }
  .timeline-item:hover { background:#fff; transform:translateX(4px); }

  /* Chat scroll */
  .chat-scroll { max-height:380px; overflow-y:auto; }
  .chat-scroll::-webkit-scrollbar { width:4px; }
  .chat-scroll::-webkit-scrollbar-thumb { background:#bfcaba; border-radius:10px; }

  /* Bottom nav */
  .bottom-nav { display:none; }
  @media (max-width:768px) { .bottom-nav{display:flex;} }
  @media (max-width:1024px) { .desktop-nav{display:none!important;} }

  /* Scrollbar */
  ::-webkit-scrollbar { width:5px; }
  ::-webkit-scrollbar-thumb { background:#bfcaba; border-radius:10px; }
`;

// ─── DEMO REPLIES ────────────────────────────────────────────────────────────
function getDemoReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes("wheat") || m.includes("mustard") || m.includes("barley"))
    return "Great choice! For your selected crop I recommend starting with soil preparation 5 days before sowing. Ensure NPK ratio is balanced — your nitrogen is slightly low, add urea at 2kg/acre before sowing. Want me to generate the full day-by-day roadmap?";
  if (m.includes("seed") || m.includes("source") || m.includes("buy"))
    return "Nearest seed sources in Azamgarh:\n1) IFFCO Outlet, Civil Lines — RD-2552 Barley ₹45/kg\n2) Rajasthan Seeds, Mandi Road — available in 50kg bags\n3) Online via e-NAM portal with home delivery in 3 days.";
  if (m.includes("profit") || m.includes("income") || m.includes("₹"))
    return "For 3 acres of Barley: Input cost ₹28,500 · Expected yield 15 quintals/acre · MSP rate ₹1,735/quintal\n\nGross income: ₹78,075 · Net profit after costs: ₹49,575\n\nThat's ₹11,575 more than wheat this season.";
  if (m.includes("sow") || m.includes("time") || m.includes("when"))
    return "Best sowing window for Barley in January: 10-25 January is ideal for Azamgarh region. Soil temperature should be 10-15°C. Avoid sowing after 28 January as it affects tillering.";
  if (m.includes("ph") || m.includes("lime") || m.includes("acidic"))
    return "Your soil pH is 5.2 — think of it as chai that is too bitter. Apply agricultural lime at 25kg per acre. Mix into top 6 inches before sowing. pH will rise to 6.5 in 3-4 weeks — perfect for Barley and Wheat.";
  return "Based on your farm data and current season conditions, I recommend the following action plan. Would you like me to break this down step by step for your specific field size and crop?";
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fn = (e) => { if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false); };
    document.addEventListener("click", fn);
    return () => document.removeEventListener("click", fn);
  }, []);

  const navLinks = [
    { label: "Home",          path: "/dashboard",        key: "home" },
    { label: "AgriTrend",     path: "/agritrend",        key: "agritrend" },
    { label: "Ask Krishi AI", path: "/ask-krishi-ai",    key: "ask-krishi-ai" },
    { label: "Scheme Radar",  path: "/scheme-radar",     key: "scheme-radar" },
    { label: "Crop Tracker",  path: "/crop-tracker",     key: "crop-tracker" },
    { label: "Diagnose",      path: "/diagnose-protect", key: "diagnose" },
    { label: "Grow Smart",    path: "/grow-smart",       key: "grow-smart" },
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
            {navLinks.map(l => (
              <a key={l.key} className={`nav-link${l.key === "grow-smart" ? " active" : ""}`} onClick={() => navigate(l.path)}>{l.label}</a>
            ))}
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          {/* Notification bell */}
          <button style={{ position:"relative", background:"none", border:"none", cursor:"pointer", padding:6, borderRadius:8 }}>
            <span className="mat-icon mat-icon-filled" style={{ color:"rgba(255,255,255,0.75)", fontSize:22 }}>notifications</span>
            <span style={{ position:"absolute", top:4, right:4, width:8, height:8, background:"#ba1a1a", borderRadius:"50%", animation:"blink 2s ease-in-out infinite" }} />
          </button>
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
                <button className="d-item danger" onClick={() => navigate("/")}><span className="mat-icon" style={{ color:"#fca5a5", fontSize:16 }}>logout</span>Sign Out</button>
              </div>
            )}
          </div>
          <button onClick={() => setMobileOpen(o => !o)} style={{ background:"none", border:"none", cursor:"pointer", color:"#f0fdf4", padding:4, display:"none" }} className="mob-hamburger">
            <span className="mat-icon" style={{ fontSize:26 }}>{mobileOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── AI CHAT BOX ─────────────────────────────────────────────────────────────
function AIChatBox({ dark = false, welcomeMsg, placeholder, apiContext, apiEndpoint = "/api/chat", extraBody = {} }) {
  const [messages, setMessages] = useState([{ role:"ai", text: welcomeMsg }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);
  const lang = localStorage.getItem("cropwise_language") || "Hindi";

  useEffect(() => {
    if (chatRef.current) setTimeout(() => chatRef.current.scrollTop = chatRef.current.scrollHeight, 50);
  }, [messages, loading]);

  async function send(txt) {
    const msg = txt || input.trim();
    if (!msg || loading) return;
    setInput("");
    setMessages(m => [...m, { role:"user", text: msg }]);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}${apiEndpoint}`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ message: (apiContext || "") + msg, language: lang, ...extraBody }),
      });
      const data = await res.json();
      setMessages(m => [...m, { role:"ai", text: data.response || data.reply || getDemoReply(msg) }]);
    } catch {
      setMessages(m => [...m, { role:"ai", text: getDemoReply(msg) }]);
    }
    setLoading(false);
  }

  const userBg  = dark ? "rgba(13,99,27,0.35)" : "rgba(13,99,27,0.08)";
  const aiBg    = dark ? "rgba(255,255,255,0.1)" : "rgba(13,99,27,0.07)";
  const textCol = dark ? "rgba(255,255,255,0.9)" : "#1c1c17";
  const inputBg = dark ? "rgba(255,255,255,0.08)" : "#fff";
  const inputBorder = dark ? "rgba(255,255,255,0.1)" : "#e8ede8";

  return (
    <div>
      <div ref={chatRef} className="chat-scroll" style={{ display:"flex", flexDirection:"column", gap:14, padding:"20px 24px" }}>
        {messages.map((m, i) => (
          <div key={i} className="msg-in" style={{ display:"flex", gap:10, flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
            <div style={{ width:32, height:32, borderRadius:10, background: m.role === "user" ? "#904c27" : "#0d631b", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:16 }}>{m.role === "user" ? "person" : "psychology"}</span>
            </div>
            <div style={{ maxWidth:"72%", padding:"12px 16px", borderRadius: m.role === "user" ? "18px 0 18px 18px" : "0 18px 18px 18px", background: m.role === "user" ? userBg : aiBg, color: textCol, fontFamily:"'Be Vietnam Pro'", fontSize:"0.82rem", lineHeight:1.7, whiteSpace:"pre-line" }}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="msg-in" style={{ display:"flex", gap:10 }}>
            <div style={{ width:32, height:32, borderRadius:10, background:"#0d631b", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:16 }}>psychology</span>
            </div>
            <div style={{ padding:"12px 16px", borderRadius:"0 18px 18px 18px", background:aiBg, display:"flex", gap:5, alignItems:"center" }}>
              {[0,0.2,0.4].map(d => <div key={d} className="typing-dot" style={{ width:7, height:7, borderRadius:"50%", background: dark ? "rgba(255,255,255,0.45)" : "rgba(13,99,27,0.45)", animationDelay:`${d}s` }} />)}
            </div>
          </div>
        )}
      </div>
      {/* Input */}
      <div style={{ padding:"12px 24px 20px", borderTop: dark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #e8ede8" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, background:inputBg, borderRadius:9999, border:`1.5px solid ${inputBorder}`, padding:"6px 6px 6px 18px" }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") send(); }} placeholder={placeholder || "Ask Krishi AI..."}
            style={{ flex:1, background:"transparent", border:"none", outline:"none", fontFamily:"'Be Vietnam Pro'", fontSize:"0.82rem", color: dark ? "#fff" : "#1c1c17" }} />
          <button onClick={() => send()} style={{ width:36, height:36, borderRadius:"50%", background:"#0d631b", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:18 }}>send</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── SECTION 1: SOIL VITALS ──────────────────────────────────────────────────
function SoilVitals() {
  const [soil, setSoil] = useState({ n:68, p:82, k:91, ph:5.2 });
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/api/soil/current`).then(r => r.json()).then(d => {
      setSoil({ n: d.nitrogen || 68, p: d.phosphorus || 82, k: d.potassium || 91, ph: d.pH || 5.2 });
    }).catch(() => {});
  }, []);

  const metrics = [
    { label:"Nitrogen (N)",    val:soil.n,   unit:"%", target:"Target: 90%+", badge:"Low",     badgeColor:"#6e5100", badgeBg:"rgba(248,189,42,0.15)", barColor:"#f8bd2a", barW:`${soil.n}%`,   textColor:"#6e5100" },
    { label:"Phosphorus (P)",  val:soil.p,   unit:"%", target:"Optimal",      badge:"Good",    badgeColor:"#0d631b", badgeBg:"rgba(13,99,27,0.1)",  barColor:"#0d631b", barW:`${soil.p}%`,   textColor:"#0d631b" },
    { label:"Potassium (K)",   val:soil.k,   unit:"%", target:"Optimal",      badge:"Good",    badgeColor:"#0d631b", badgeBg:"rgba(13,99,27,0.1)",  barColor:"#0d631b", barW:`${soil.k}%`,   textColor:"#0d631b" },
    { label:"Soil pH",         val:soil.ph,  unit:"",  target:"Target: 6.5",  badge:"Acidic",  badgeColor:"#ba1a1a", badgeBg:"rgba(186,26,26,0.1)", barColor:"#ba1a1a", barW:`${soil.ph/14*100}%`, textColor:"#ba1a1a" },
  ];

  return (
    <section className="fade-up" style={{ marginBottom:56, animationDelay:"0.1s" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:28 }}>
        <span className="mat-icon mat-icon-filled" style={{ color:"#0d631b", fontSize:28 }}>sensors</span>
        <h2 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1.6rem", color:"#1c1c17" }}>Your Soil Health Right Now</h2>
        <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:6, background:"rgba(13,99,27,0.08)", border:"1px solid rgba(13,99,27,0.15)", borderRadius:9999, padding:"5px 14px" }}>
          <span style={{ width:7, height:7, background:"#0d631b", borderRadius:"50%", display:"inline-block" }} className="blink-anim" />
          <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.68rem", fontWeight:700, color:"#0d631b" }}>Sensor reading — Today 6:14 AM</span>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1.2fr 0.8fr", gap:20 }}>
        {/* 2x2 metrics grid */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          {metrics.map(m => (
            <div key={m.label} className="soil-card" style={{ background:"#fff", border:"1.5px solid #e8ede8", borderRadius:18, padding:"22px 20px", display:"flex", flexDirection:"column", justifyContent:"space-between", boxShadow:"0 2px 12px rgba(13,99,27,0.04)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.65rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em", color:"#707a6c" }}>{m.label}</span>
                <span style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.65rem", fontWeight:800, color:m.badgeColor, background:m.badgeBg, padding:"3px 10px", borderRadius:9999 }}>{m.badge}</span>
              </div>
              <div style={{ marginBottom:12 }}>
                <span style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"2rem", color:m.textColor }}>{m.val}{m.unit}</span>
                <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.72rem", color:"#707a6c", marginLeft:8 }}>{m.target}</span>
              </div>
              <div style={{ height:7, background:"#e8ede8", borderRadius:4, overflow:"hidden" }}>
                <div className="bar-fill" style={{ height:"100%", width:m.barW, background:m.barColor, borderRadius:4 }} />
              </div>
            </div>
          ))}
        </div>

        {/* AI Card */}
        <div style={{ background:"rgba(252,249,241,0.85)", backdropFilter:"blur(20px)", border:"1.5px solid rgba(13,99,27,0.12)", borderRadius:18, padding:28, display:"flex", flexDirection:"column", justifyContent:"space-between", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:0, right:0, opacity:0.04, pointerEvents:"none" }}>
            <span className="mat-icon mat-icon-filled" style={{ fontSize:120, color:"#0d631b" }}>psychology</span>
          </div>
          <div>
            <span style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.62rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.12em", color:"#fff", background:"#0d631b", padding:"4px 12px", borderRadius:9999, display:"inline-block", marginBottom:14 }}>Generated by Krishi AI</span>
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.9rem", lineHeight:1.75, color:"#1c1c17", marginBottom:20 }}>
              Your soil nitrogen is <strong style={{ color:"#6e5100" }}>30% below optimal</strong>. Add <strong>2kg urea per acre</strong> before Thursday.<br /><br />
              Your soil is like chai that is too bitter — add <strong>lime at 25kg per acre</strong> this weekend to bring pH to 6.5.
            </p>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            <button onClick={() => setShowChat(v => !v)} style={{ width:"100%", display:"flex", alignItems:"center", justifyContent:"center", gap:8, background:"#0d631b", color:"#fff", border:"none", borderRadius:9999, padding:"12px 20px", fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.82rem", cursor:"pointer", boxShadow:"0 4px 16px rgba(13,99,27,0.25)", transition:"filter 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.filter = "brightness(1.1)"}
              onMouseLeave={e => e.currentTarget.style.filter = "brightness(1)"}
            >
              <span className="mat-icon mat-icon-filled" style={{ fontSize:18 }}>psychology</span>
              {showChat ? "Close Soil Chat" : "Ask Krishi AI About My Soil"}
            </button>
            <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.68rem", color:"#707a6c", display:"flex", alignItems:"center", gap:5 }}>
              <span className="mat-icon" style={{ fontSize:14 }}>schedule</span>Sensor reading — Today 6:14 AM
            </span>
          </div>
        </div>
      </div>

      {/* Inline soil chat */}
      {showChat && (
        <div className="fade-up" style={{ marginTop:20, background:"#fff", border:"1.5px solid #e8ede8", borderRadius:18, overflow:"hidden", boxShadow:"0 4px 24px rgba(13,99,27,0.08)" }}>
          <div style={{ padding:"14px 24px", borderBottom:"1px solid #e8ede8", display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:34, height:34, borderRadius:10, background:"#0d631b", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:18 }}>psychology</span>
            </div>
            <div>
              <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"0.85rem", color:"#1c1c17" }}>Krishi AI — Soil Advisor</p>
              <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.68rem", color:"#707a6c" }}>Ask anything about your soil health</p>
            </div>
          </div>
          <AIChatBox welcomeMsg={`Namaste! Your soil nitrogen is at ${soil.n}% (low) and pH is ${soil.ph} (acidic). I recommend 2kg urea/acre and 25kg lime/acre. What would you like to know?`} placeholder="e.g. How to fix acidic soil fast?" apiContext="My soil nitrogen is 68% and pH is 5.2. " />
        </div>
      )}
    </section>
  );
}

// ─── SECTION 2: CROP CHRONICLES ──────────────────────────────────────────────
function CropChronicles() {
  const [messages, setMessages] = useState([
    { role:"ai", text:"Namaste! Which crop are you planning to grow? Tell me the crop name, variety and your field size — I'll create your complete day-by-day farming roadmap." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [bookletLoading, setBookletLoading] = useState(false);
  const chatRef = useRef(null);
  const lang = localStorage.getItem("cropwise_language") || "Hindi";

  useEffect(() => {
    if (chatRef.current) setTimeout(() => chatRef.current.scrollTop = chatRef.current.scrollHeight, 50);
  }, [messages, loading]);

  async function sendMsg(txt) {
    const msg = txt || input.trim();
    if (!msg || loading) return;
    setInput("");
    setMessages(m => [...m, { role:"user", text: msg }]);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ message: "I am a farmer asking about crop farming roadmap: " + msg, language: lang }),
      });
      const data = await res.json();
      setMessages(m => [...m, { role:"ai", text: data.response || data.reply || getDemoReply(msg) }]);
    } catch {
      setMessages(m => [...m, { role:"ai", text: getDemoReply(msg) }]);
    }
    setLoading(false);
  }

  async function generateBooklet() {
    const cropText = input.trim() || "Mustard Pusa Bold 2 acres";
    setMessages(m => [...m, { role:"user", text: `Generate my complete crop booklet for: ${cropText}` }]);
    setBookletLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/chronicles/booklet`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ crop: cropText, language: lang }),
      });
      const data = await res.json();
      setMessages(m => [...m, { role:"ai", text: `📗 Your Crop Booklet is Ready!\n\nGenerated a complete farming roadmap for ${cropText} with daily care instructions, fertiliser schedule, pest monitoring calendar and harvest guide.\n\n${data.booklet || "Connect the backend to download the full PDF."}` }]);
    } catch {
      setMessages(m => [...m, { role:"ai", text: `📗 Booklet Generated!\n\nYour complete 110-day farming roadmap for ${cropText} is ready with day-by-day instructions, crop stage images and a harvest guide.\n\nConnect the backend to download the PDF.` }]);
    }
    setBookletLoading(false);
  }

  const DAY_CARDS = [
    { day:"Day 40", title:"Thinning & Weeding",   prompt:"Day 40 Thinning and Weeding" },
    { day:"Day 60", title:"Aphid Monitoring",      prompt:"Day 60 Aphid Monitoring" },
    { day:"Day 75", title:"Second Irrigation",     prompt:"Day 75 Second Irrigation" },
    { day:"Day 110",title:"Harvesting",            prompt:"Day 110 Harvesting tips" },
  ];

  return (
    <section className="fade-up" style={{ marginBottom:56, animationDelay:"0.15s" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:28 }}>
        <span className="mat-icon mat-icon-filled" style={{ color:"#0d631b", fontSize:28 }}>auto_stories</span>
        <h2 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1.6rem", color:"#1c1c17" }}>Your Crop Roadmap</h2>
        <span style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.65rem", fontWeight:800, color:"#0d631b", background:"rgba(13,99,27,0.1)", border:"1px solid rgba(13,99,27,0.15)", padding:"4px 12px", borderRadius:9999, textTransform:"uppercase", letterSpacing:"0.1em" }}>AI Booklet Generator</span>
      </div>

      {/* Chat interface */}
      <div style={{ background:"#fff", border:"1.5px solid #e8ede8", borderRadius:20, overflow:"hidden", marginBottom:20, boxShadow:"0 2px 16px rgba(13,99,27,0.05)" }}>
        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", gap:10, padding:"14px 24px", background:"rgba(13,99,27,0.04)", borderBottom:"1px solid #e8ede8" }}>
          <div style={{ width:36, height:36, borderRadius:12, background:"#0d631b", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:18 }}>psychology</span>
          </div>
          <div>
            <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"0.875rem", color:"#1c1c17" }}>Krishi AI — Crop Chronicles</p>
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.68rem", color:"#707a6c" }}>Tell me your crop — I'll generate your complete farming roadmap</p>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:5 }}>
            <span style={{ width:6, height:6, background:"#0d631b", borderRadius:"50%", display:"inline-block" }} className="blink-anim" />
            <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.68rem", fontWeight:700, color:"#0d631b" }}>Live</span>
          </div>
        </div>

        {/* Messages */}
        <div ref={chatRef} className="chat-scroll" style={{ padding:"20px 24px", display:"flex", flexDirection:"column", gap:14 }}>
          {messages.map((m, i) => (
            <div key={i} className="msg-in" style={{ display:"flex", gap:10, flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
              <div style={{ width:32, height:32, borderRadius:10, background: m.role === "user" ? "#904c27" : "#0d631b", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:16 }}>{m.role === "user" ? "person" : "psychology"}</span>
              </div>
              <div style={{ maxWidth:"70%", padding:"12px 16px", borderRadius: m.role === "user" ? "18px 0 18px 18px" : "0 18px 18px 18px", background: m.role === "user" ? "rgba(13,99,27,0.08)" : "rgba(13,99,27,0.06)", color:"#1c1c17", fontFamily:"'Be Vietnam Pro'", fontSize:"0.82rem", lineHeight:1.7, whiteSpace:"pre-line" }}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="msg-in" style={{ display:"flex", gap:10 }}>
              <div style={{ width:32, height:32, borderRadius:10, background:"#0d631b", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:16 }}>psychology</span>
              </div>
              <div style={{ padding:"12px 16px", borderRadius:"0 18px 18px 18px", background:"rgba(13,99,27,0.06)", display:"flex", gap:5, alignItems:"center" }}>
                {[0,0.2,0.4].map(d => <div key={d} className="typing-dot" style={{ width:7, height:7, borderRadius:"50%", background:"rgba(13,99,27,0.4)", animationDelay:`${d}s` }} />)}
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div style={{ padding:"12px 24px 20px", borderTop:"1px solid #e8ede8" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, background:"#f7f9f7", border:"1.5px solid #e8ede8", borderRadius:9999, padding:"6px 6px 6px 20px" }}>
            <span className="mat-icon" style={{ color:"rgba(13,99,27,0.4)", fontSize:18 }}>chat</span>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") sendMsg(); }} placeholder="e.g. Wheat HD-2967, 3 acres, Field A..." style={{ flex:1, background:"transparent", border:"none", outline:"none", fontFamily:"'Be Vietnam Pro'", fontSize:"0.82rem", color:"#1c1c17" }} />
            <button onClick={() => sendMsg()} style={{ padding:"8px 20px", background:"#0d631b", color:"#fff", border:"none", borderRadius:9999, fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.78rem", cursor:"pointer", flexShrink:0 }}>Send</button>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:20 }}>
        {[
          { day:"Day 1",  title:"Seed Treatment & Sowing",        desc:"Treat Pusa Bold seeds with Thiram. Sow at 4-5cm depth with 30cm row spacing.", done:true },
          { day:"Day 25", title:"Pre-flowering Irrigation",        desc:"Apply first light irrigation at rosette stage for better branching.", done:false },
        ].map((item, i) => (
          <div key={i} className="timeline-item" style={{ display:"flex", gap:18, alignItems:"flex-start", background:"#fff", border:"1.5px solid #e8ede8", borderRadius:18, padding:"20px 22px", boxShadow:"0 2px 8px rgba(13,99,27,0.04)" }}>
            <div style={{ width:34, height:34, borderRadius:"50%", background: item.done ? "#0d631b" : "#e8ede8", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <span className="mat-icon mat-icon-filled" style={{ color: item.done ? "#fff" : "#bfcaba", fontSize:16 }}>{item.done ? "check" : "circle"}</span>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                <span style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.7rem", fontWeight:800, color:"#0d631b", textTransform:"uppercase", letterSpacing:"0.1em" }}>{item.day}</span>
                <input type="checkbox" defaultChecked={item.done} style={{ width:18, height:18, accentColor:"#0d631b", cursor:"pointer" }} />
              </div>
              <h4 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1rem", color:"#1c1c17", marginBottom:4 }}>{item.title}</h4>
              <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.78rem", color:"#707a6c", lineHeight:1.6 }}>{item.desc}</p>
            </div>
          </div>
        ))}

        {/* Mini day cards */}
        <div style={{ marginLeft:52, display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10 }}>
          {DAY_CARDS.map(card => (
            <button key={card.day} onClick={() => sendMsg(`Tell me about ${card.prompt}`)} style={{ background:"rgba(13,99,27,0.05)", border:"1.5px solid rgba(13,99,27,0.1)", borderRadius:14, padding:"14px 12px", cursor:"pointer", textAlign:"left", transition:"all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(13,99,27,0.1)"; e.currentTarget.style.borderColor = "rgba(13,99,27,0.25)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(13,99,27,0.05)"; e.currentTarget.style.borderColor = "rgba(13,99,27,0.1)"; }}
            >
              <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.6rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", color:"#0d631b", display:"block", marginBottom:4 }}>{card.day}</span>
              <span style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.8rem", color:"#1c1c17", display:"block", marginBottom:4 }}>{card.title}</span>
              <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.68rem", color:"#707a6c" }}>Ask AI →</span>
            </button>
          ))}
        </div>
      </div>

      {/* Generate booklet */}
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:10, marginTop:12 }}>
        <button onClick={generateBooklet} disabled={bookletLoading} className={bookletLoading ? "" : "shimmer-btn"} style={{ padding:"16px 40px", color:"#fff", border:"none", borderRadius:9999, fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"1rem", cursor: bookletLoading ? "default" : "pointer", display:"flex", alignItems:"center", gap:12, boxShadow:"0 8px 32px rgba(13,99,27,0.3)", background: bookletLoading ? "#0d631b" : undefined, transition:"transform 0.2s" }}
          onMouseEnter={e => { if (!bookletLoading) e.currentTarget.style.transform = "scale(1.03)"; }}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          {bookletLoading ? <><div className="spin-anim" style={{ width:20, height:20, border:"2px solid rgba(255,255,255,0.3)", borderTopColor:"#fff", borderRadius:"50%" }} />Generating...</> : <><span className="mat-icon mat-icon-filled" style={{ fontSize:22 }}>menu_book</span>Generate My Full Crop Booklet</>}
        </button>
        <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.62rem", fontWeight:700, color:"rgba(112,122,108,0.6)", textTransform:"uppercase", letterSpacing:"0.15em" }}>Powered by Krishi AI + Stable Diffusion</span>
      </div>
    </section>
  );
}

// ─── SECTION 3: CLIMATE CROP SWAP ────────────────────────────────────────────
function ClimateSwap() {
  const [showPanel, setShowPanel] = useState(false);

  return (
    <section className="fade-up" style={{ marginBottom:56, animationDelay:"0.2s" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:28 }}>
        <span className="mat-icon mat-icon-filled" style={{ color:"#904c27", fontSize:28 }}>trending_up</span>
        <h2 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1.6rem", color:"#1c1c17" }}>Is Your Crop Future-Proof?</h2>
      </div>

      <div style={{ background:"#fff", border:"1.5px solid #e8ede8", borderRadius:20, padding:28, boxShadow:"0 2px 16px rgba(13,99,27,0.05)" }}>
        {/* Alert */}
        <div style={{ background:"rgba(255,219,204,0.8)", borderRadius:16, padding:"18px 22px", display:"flex", alignItems:"center", gap:16, marginBottom:24 }}>
          <div style={{ width:52, height:52, background:"rgba(255,255,255,0.5)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <span className="mat-icon mat-icon-filled" style={{ color:"#904c27", fontSize:28 }}>warning</span>
          </div>
          <div>
            <h3 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1.05rem", color:"#1c1c17", marginBottom:4 }}>Drought Warning: Azamgarh District</h3>
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.78rem", color:"#40493d", lineHeight:1.5 }}>Predicted rainfall for Jan-Mar is 22% lower than average. Your current wheat crop requires high water usage.</p>
          </div>
        </div>

        {/* Comparison */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:24 }}>
          {/* Current */}
          <div style={{ background:"#f7f9f7", border:"1.5px solid #e8ede8", borderRadius:16, padding:"22px 20px" }}>
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.62rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em", color:"#707a6c", marginBottom:8 }}>Current Choice</p>
            <h4 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"1.8rem", color:"#1c1c17", marginBottom:16 }}>Wheat</h4>
            {[["Water Needed","High (4-6 irrigations)","#1c1c17"],["Climate Risk","High","#ba1a1a"],["Input Cost","₹12,000/acre","#1c1c17"]].map(([k,v,c]) => (
              <div key={k} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #e8ede8", paddingBottom:8, marginBottom:8 }}>
                <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.78rem", color:"#707a6c" }}>{k}</span>
                <span style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.78rem", color:c }}>{v}</span>
              </div>
            ))}
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.68rem", color:"#707a6c", marginTop:8, marginBottom:4 }}>Estimated Profit</p>
            <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"1.8rem", color:"#1c1c17" }}>₹38,000</p>
          </div>

          {/* Recommended */}
          <div style={{ background:"rgba(13,99,27,0.04)", border:"2px solid rgba(13,99,27,0.2)", borderRadius:16, padding:"22px 20px", position:"relative" }}>
            <div style={{ position:"absolute", top:-12, left:20, background:"#0d631b", color:"#fff", fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"0.62rem", textTransform:"uppercase", letterSpacing:"0.1em", padding:"4px 14px", borderRadius:9999 }}>Recommended Swap</div>
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.62rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em", color:"#0d631b", marginBottom:8 }}>Suggested Alternative</p>
            <h4 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"1.8rem", color:"#0d631b", marginBottom:16 }}>Barley</h4>
            {[["Water Needed","Low (1-2 irrigations)","#0d631b"],["Climate Risk","Low","#0d631b"],["Input Cost","₹9,500/acre","#0d631b"]].map(([k,v,c]) => (
              <div key={k} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid rgba(13,99,27,0.1)", paddingBottom:8, marginBottom:8 }}>
                <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.78rem", color:"rgba(13,99,27,0.6)" }}>{k}</span>
                <span style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.78rem", color:c }}>{v}</span>
              </div>
            ))}
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.68rem", color:"rgba(13,99,27,0.7)", marginTop:8, marginBottom:4 }}>Estimated Profit</p>
            <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"1.8rem", color:"#0d631b" }}>₹44,200</p>
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.72rem", color:"rgba(13,99,27,0.7)", marginTop:6 }}>+18% profit · -40% water · Export demand up</p>
          </div>
        </div>

        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:12 }}>
          <button onClick={() => setShowPanel(v => !v)} style={{ display:"flex", alignItems:"center", gap:10, padding:"14px 32px", background:"#904c27", color:"#fff", border:"none", borderRadius:9999, fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"0.95rem", cursor:"pointer", boxShadow:"0 8px 24px rgba(144,76,39,0.28)", transition:"transform 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <span className="mat-icon mat-icon-filled" style={{ fontSize:20 }}>swap_horiz</span>
            {showPanel ? "Hide Switch Guide" : "Show Me How to Switch to Barley"}
          </button>
          <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.62rem", fontWeight:700, color:"rgba(112,122,108,0.6)", textTransform:"uppercase", letterSpacing:"0.12em" }}>Powered by Krishi AI</span>
        </div>

        {/* AI Switch Panel */}
        {showPanel && (
          <div className="fade-up" style={{ marginTop:20, background:"#062f11", borderRadius:18, overflow:"hidden" }}>
            <div style={{ padding:"14px 24px", borderBottom:"1px solid rgba(255,255,255,0.08)", display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:34, height:34, borderRadius:10, background:"#0d631b", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:18 }}>psychology</span>
              </div>
              <div>
                <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, color:"#fff", fontSize:"0.85rem" }}>Krishi AI — Crop Switch Guide</p>
                <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.68rem", color:"#4ade80" }}>Step-by-step guide to switching from Wheat to Barley</p>
              </div>
            </div>
            <AIChatBox
              dark
              welcomeMsg={"Smart decision! Switching to Barley will save ₹2,500 in input costs and earn ₹6,200 more profit.\n\nStep 1: Stop wheat irrigation now (saves water cost)\nStep 2: Source RD-2552 Barley seeds from nearest IFFCO outlet\nStep 3: Sow within next 8 days for optimal season alignment\n\nWant me to find seed sources near Azamgarh?"}
              placeholder="Ask about Barley farming..."
              apiContext="Farmer asking about switching from Wheat to Barley crop: "
            />
            <div style={{ padding:"0 24px 16px", display:"flex", gap:8, flexWrap:"wrap" }}>
              {["Seed sources near me", "Profit for 3 acres", "Best sowing time"].map(p => (
                <span key={p} style={{ padding:"6px 14px", background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:9999, color:"rgba(255,255,255,0.7)", fontFamily:"'Be Vietnam Pro'", fontSize:"0.72rem", fontWeight:600, cursor:"pointer" }}>{p}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── SECTION 4: RLHF FEEDBACK ────────────────────────────────────────────────
function FeedbackSection() {
  const [state, setState] = useState("idle"); // idle | negative | success
  const [feedbackText, setFeedbackText] = useState("");

  async function submitFeedback(type) {
    if (type === "negative") { setState("negative"); return; }
    try {
      await fetch(`${API_BASE}/api/soil/feedback`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ feedback:"positive", recommendation:"urea_2kg_per_acre" }),
      });
    } catch {}
    setState("success");
  }

  async function submitDetail() {
    if (!feedbackText.trim()) return;
    try {
      await fetch(`${API_BASE}/api/soil/feedback`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ feedback:"negative", detail: feedbackText, recommendation:"urea_2kg_per_acre" }),
      });
    } catch {}
    setState("success");
  }

  return (
    <section className="fade-up" style={{ marginBottom:56, animationDelay:"0.25s" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:28 }}>
        <span className="mat-icon mat-icon-filled" style={{ color:"#0d631b", fontSize:28 }}>diversity_1</span>
        <h2 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1.6rem", color:"#1c1c17" }}>Did Our Advice Work For You?</h2>
      </div>

      <div style={{ maxWidth:680, margin:"0 auto" }}>
        <div style={{ background:"#fff", border:"1.5px solid #e8ede8", borderRadius:20, padding:"32px 28px", textAlign:"center", boxShadow:"0 2px 16px rgba(13,99,27,0.05)" }}>
          <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.65rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.15em", color:"#707a6c", marginBottom:12 }}>Last Recommendation</p>
          <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"1.1rem", color:"#1c1c17", fontStyle:"italic", marginBottom:28, lineHeight:1.5 }}>
            "Apply 2kg urea per acre before Thursday for nitrogen recovery."
          </p>

          {state === "idle" && (
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:20 }}>
              <button onClick={() => submitFeedback("positive")} style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10, padding:"18px", background:"#0d631b", color:"#fff", border:"none", borderRadius:16, fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"0.9rem", cursor:"pointer", boxShadow:"0 4px 20px rgba(13,99,27,0.25)", transition:"transform 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >
                <span className="mat-icon mat-icon-filled" style={{ fontSize:22 }}>thumb_up</span>Yes it worked
              </button>
              <button onClick={() => submitFeedback("negative")} style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10, padding:"18px", background:"#ba1a1a", color:"#fff", border:"none", borderRadius:16, fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"0.9rem", cursor:"pointer", boxShadow:"0 4px 20px rgba(186,26,26,0.2)", transition:"transform 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >
                <span className="mat-icon mat-icon-filled" style={{ fontSize:22 }}>thumb_down</span>No it didn't
              </button>
            </div>
          )}

          {state === "negative" && (
            <div className="fade-up" style={{ background:"#f7f9f7", border:"1.5px solid #e8ede8", borderRadius:14, padding:20, textAlign:"left", marginBottom:16 }}>
              <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.82rem", color:"#1c1c17", marginBottom:10 }}>Tell us what happened — your feedback improves Krishi AI for every farmer:</p>
              <textarea value={feedbackText} onChange={e => setFeedbackText(e.target.value)} rows={3} placeholder="e.g. The soil was already wet, urea caused waterlogging..." style={{ width:"100%", border:"1.5px solid #e8ede8", borderRadius:10, padding:"12px 14px", fontFamily:"'Be Vietnam Pro'", fontSize:"0.82rem", outline:"none", resize:"none", background:"#fff" }} />
              <button onClick={submitDetail} style={{ marginTop:10, padding:"10px 24px", background:"#0d631b", color:"#fff", border:"none", borderRadius:9999, fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.8rem", cursor:"pointer" }}>Submit Feedback</button>
            </div>
          )}

          {state === "success" && (
            <div className="fade-up" style={{ background:"rgba(13,99,27,0.08)", border:"1.5px solid rgba(13,99,27,0.2)", borderRadius:14, padding:"16px 20px", marginBottom:16 }}>
              <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.85rem", color:"#0d631b", display:"flex", alignItems:"center", gap:6, justifyContent:"center" }}>
                <span className="mat-icon mat-icon-filled" style={{ fontSize:20 }}>check_circle</span>
                Thank you! Your feedback is improving Krishi AI for 1,240 farmers in Azamgarh.
              </p>
            </div>
          )}

          {/* Community */}
          <div style={{ display:"inline-flex", alignItems:"center", gap:12, background:"rgba(13,99,27,0.05)", border:"1px solid rgba(13,99,27,0.1)", borderRadius:9999, padding:"10px 20px", marginBottom:16 }}>
            <div style={{ display:"flex" }}>
              {["A","B","C"].map((letter, i) => (
                <div key={letter} style={{ width:28, height:28, borderRadius:"50%", border:"2px solid #fff", background: i === 0 ? "rgba(13,99,27,0.2)" : i === 1 ? "rgba(255,166,122,0.4)" : "rgba(248,189,42,0.3)", display:"flex", alignItems:"center", justifyContent:"center", marginLeft: i > 0 ? -8 : 0, fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.6rem", color:"#1c1c17" }}>
                  {letter}
                </div>
              ))}
            </div>
            <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.78rem", fontWeight:500, color:"#40493d" }}>Your feedback improved Krishi AI for <strong style={{ color:"#0d631b" }}>1,240 farmers</strong></span>
          </div>

          <div style={{ marginTop:8 }}>
            <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.6rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.15em", color:"#707a6c", background:"#f0f4f0", border:"1px solid #e8ede8", padding:"4px 14px", borderRadius:9999 }}>Adaptive Learning — RLHF Powered</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── MAIN ────────────────────────────────────────────────────────────────────
export default function GrowSmart() {
  const navigate = useNavigate();

  return (
    <>
      <style>{GLOBAL_STYLES}</style>

      {/* Background blobs */}
      <div style={{ position:"fixed", top:"-5%", right:"-5%", width:"35vw", height:"35vw", background:"rgba(13,99,27,0.04)", borderRadius:"50%", filter:"blur(100px)", pointerEvents:"none", zIndex:0 }} />
      <div style={{ position:"fixed", bottom:"10%", left:"-8%", width:"30vw", height:"30vw", background:"rgba(144,76,39,0.04)", borderRadius:"50%", filter:"blur(80px)", pointerEvents:"none", zIndex:0 }} />

      <Navbar />

      <main className="grid-bg" style={{ paddingTop:92, paddingBottom:100, paddingLeft:24, paddingRight:24, maxWidth:1200, margin:"0 auto", minHeight:"100vh", position:"relative", zIndex:10 }}>

        {/* Hero */}
        <section className="fade-up" style={{ marginBottom:44 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(13,99,27,0.07)", border:"1px solid rgba(13,99,27,0.15)", borderRadius:9999, padding:"6px 16px", marginBottom:14 }}>
            <span className="mat-icon mat-icon-filled" style={{ color:"#0d631b", fontSize:14 }}>eco</span>
            <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.7rem", fontWeight:700, color:"#0d631b", textTransform:"uppercase", letterSpacing:"0.15em" }}>AI-Powered Farm Intelligence</span>
          </div>
          <h1 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"clamp(2.2rem,5vw,3.5rem)", color:"#1c1c17", lineHeight:1.1, marginBottom:10 }}>
            Grow <span style={{ color:"#0d631b", fontStyle:"italic", fontWeight:500 }}>Smart</span>
          </h1>
          <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"1rem", color:"#40493d", maxWidth:520, lineHeight:1.65 }}>
            Your soil, your crop, your season — all in one place. Real-time IoT sensors, AI roadmaps, climate insights and adaptive learning.
          </p>
        </section>

        <SoilVitals />
        <CropChronicles />
        <ClimateSwap />
        <FeedbackSection />

      </main>

      {/* Mobile Bottom Nav */}
      <nav className="bottom-nav" style={{ position:"fixed", bottom:0, left:0, width:"100%", zIndex:50, justifyContent:"space-around", alignItems:"center", padding:"10px 8px 18px", background:"rgba(247,249,247,0.92)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(13,99,27,0.1)", borderRadius:"24px 24px 0 0", boxShadow:"0 -4px 40px rgba(13,99,27,0.08)" }}>
        {[
          { icon:"home",        label:"Home",    path:"/dashboard" },
          { icon:"trending_up", label:"Trends",  path:"/agritrend" },
          { icon:"psychology",  label:"AI Help", path:"/ask-krishi-ai" },
          { icon:"radar",       label:"Schemes", path:"/scheme-radar" },
          { icon:"eco",         label:"Grow",    path:"/grow-smart", active:true },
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
        <button onClick={() => navigate("/ask-krishi-ai")} style={{ width:56, height:56, borderRadius:"50%", background:"#904c27", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 8px 32px rgba(144,76,39,0.35)", position:"relative", transition:"transform 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:26 }}>mic</span>
        </button>
      </div>
    </>
  );
}