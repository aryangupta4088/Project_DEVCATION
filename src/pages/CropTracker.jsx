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
  @keyframes popIn { from{opacity:0;transform:scale(0.92)} to{opacity:1;transform:scale(1)} }
  @keyframes barGrow { from{width:0} }
  @keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
  @keyframes critPulse { 0%,100%{opacity:1} 50%{opacity:0.45} }
  @keyframes micPulse { 0%{box-shadow:0 0 0 0 rgba(144,76,39,0.45)} 70%{box-shadow:0 0 0 14px rgba(144,76,39,0)} 100%{box-shadow:0 0 0 0 rgba(144,76,39,0)} }
  @keyframes ping { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(2.2);opacity:0} }
  @keyframes spin { to{transform:rotate(360deg)} }
  @keyframes msgIn { from{opacity:0;transform:translateY(12px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }

  .fade-up { animation:fadeUp 0.5s cubic-bezier(.22,1,.36,1) both; }
  .pop-in  { animation:popIn  0.4s cubic-bezier(.34,1.56,.64,1) both; }
  .msg-in  { animation:msgIn  0.35s cubic-bezier(.22,1,.36,1) both; }
  .bar-fill { animation:barGrow 1s cubic-bezier(.22,1,.36,1) 0.3s both; }
  .crit-pulse { animation:critPulse 1.5s ease-in-out infinite; }
  .mic-pulse { animation:micPulse 1.8s ease-out infinite; }
  .ping-anim { animation:ping 1.5s ease-out infinite; }
  .spin-anim { animation:spin 0.8s linear infinite; }
  .typing-dot { animation:bounce 1.2s ease-in-out infinite; }

  /* Crop card */
  .crop-card { transition:transform 0.25s, box-shadow 0.25s, border-color 0.2s; cursor:pointer; border:2px solid transparent; }
  .crop-card:hover { transform:translateY(-5px); box-shadow:0 20px 48px rgba(13,99,27,0.1); }
  .crop-card.sel-green  { border-color:#0d631b; box-shadow:0 16px 48px rgba(13,99,27,0.18); transform:scale(1.02); }
  .crop-card.sel-yellow { border-color:#f8bd2a; box-shadow:0 16px 48px rgba(248,189,42,0.18); transform:scale(1.02); }
  .crop-card.sel-red    { border-color:#ba1a1a; box-shadow:0 16px 48px rgba(186,26,26,0.18); transform:scale(1.02); }

  /* Upload zone */
  .upload-zone { border:2px dashed #bfcaba; transition:all 0.2s; }
  .upload-zone:hover { border-color:#0d631b; background:rgba(13,99,27,0.04); }

  /* Scrollbar */
  ::-webkit-scrollbar { width:5px; }
  ::-webkit-scrollbar-thumb { background:#bfcaba; border-radius:10px; }
  .no-scrollbar::-webkit-scrollbar { display:none; }
  .no-scrollbar { -ms-overflow-style:none; scrollbar-width:none; }

  /* Modal overlay */
  .modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.45); backdrop-filter:blur(6px); z-index:100; display:flex; align-items:center; justify-content:center; padding:24px; }

  /* Bottom nav */
  .bottom-nav { display:none; }
  @media (max-width:768px) { .bottom-nav{display:flex;} }
  @media (max-width:1024px) { .desktop-nav{display:none!important;} }
`;

// ─── CROP DATA ───────────────────────────────────────────────────────────────
const DEFAULT_CROPS = [
  {
    id: "wheat",
    name: "Wheat", variety: "HD-2967", field: "Field A", acres: 3,
    status: "Healthy", statusColor: "#0d631b", statusBg: "rgba(13,99,27,0.1)",
    accentColor: "#0d631b", selClass: "sel-green",
    stage: "Flowering", progress: 68, category: "Cereal",
    harvest: "15 Apr 2026", sowed: "15 Nov 2025",
    aiInsight: "Early yellowing spotted on leaf edges — possible nitrogen deficiency.",
    aiInsightBody: "Comparison with last week shows 12% increase in discoloration on Wheat (Field A). Apply urea at 2kg/acre before Thursday.",
    actions: [
      { text: "Apply second dose of urea by Thursday", sub: "Necessary for flowering stage", urgent: false, prompt: "How do I apply urea correctly for wheat in flowering stage?" },
      { text: "Irrigate for 30 minutes on Wednesday", sub: "Based on local humidity forecasts", urgent: false, prompt: "What is the best time to irrigate wheat this week?" },
      { text: "Monitor for rust spots on upper leaves", sub: "Yellow rust season is active in your district", urgent: false, prompt: "How do I identify and treat yellow rust on wheat?" },
    ],
    timelineWeeks: ["Week 8 (Today)", "Week 7", "Week 6", "Week 5"],
    timelineDates: ["12 Jan 2026", "05 Jan 2026", "29 Dec 2025", "22 Dec 2025"],
    insuranceWeeks: 8,
    quickPrompts: ["Why are wheat leaves turning yellow?", "Best fertilizer for flowering stage?", "When should I harvest?"],
    welcomeMsg: "Namaste! I'm analysing your Wheat crop (Field A). Nitrogen levels appear slightly low. What would you like to know?",
    icon: "grain", photos: [],
  },
  {
    id: "mustard",
    name: "Mustard", variety: "Pusa Bold", field: "Field B", acres: 2,
    status: "Watch", statusColor: "#6e5100", statusBg: "rgba(110,81,0,0.1)",
    accentColor: "#f8bd2a", selClass: "sel-yellow",
    stage: "Maturity", progress: 89, category: "Oilseed",
    harvest: "10 Mar 2026", sowed: "20 Oct 2025",
    aiInsight: "Mustard approaching harvest — watch for pod shattering.",
    aiInsightBody: "Your mustard is at 89% maturity. Harvest within 12-15 days when 75% pods turn golden. Delay risks pod shatter and 20-30% yield loss.",
    actions: [
      { text: "Harvest within next 12–15 days", sub: "Pods are turning golden — optimal window approaching", urgent: false, prompt: "How do I know the right time to harvest mustard?" },
      { text: "Stop irrigation immediately", sub: "Water at this stage causes pod shattering", urgent: true, prompt: "Why should I stop watering mustard before harvest?" },
      { text: "Arrange harvesting equipment", sub: "Book harvester 5 days in advance via Kisan-Setu", urgent: false, prompt: "How do I find harvesting workers near me?" },
    ],
    timelineWeeks: ["Week 12 (Today)", "Week 11", "Week 10", "Week 9"],
    timelineDates: ["12 Jan 2026", "05 Jan 2026", "29 Dec 2025", "22 Dec 2025"],
    insuranceWeeks: 12,
    quickPrompts: ["When to harvest mustard?", "How to prevent pod shattering?", "Best storage method for mustard?"],
    welcomeMsg: "Your Mustard crop (Field B) is at 89% maturity — nearly ready! Harvest window opens in about 12 days. What do you need help with?",
    icon: "eco", photos: [],
  },
  {
    id: "potato",
    name: "Potato", variety: "Kufri Jyoti", field: "Field C", acres: 1,
    status: "Critical", statusColor: "#ba1a1a", statusBg: "rgba(186,26,26,0.1)",
    accentColor: "#ba1a1a", selClass: "sel-red",
    stage: "Vegetative", progress: 45, category: "Tuber",
    harvest: "28 Feb 2026", sowed: "1 Dec 2025",
    aiInsight: "⚠️ Late blight confirmed — urgent action required within 24 hours.",
    aiInsightBody: "Humidity levels are optimal for fungal spread. Apply Mancozeb 75% WP at 2.5g/litre immediately. Delay beyond 24 hours risks 60-80% yield loss.",
    actions: [
      { text: "🚨 Spray Mancozeb fungicide TODAY", sub: "Late blight confirmed — do not delay", urgent: true, prompt: "How do I apply Mancozeb fungicide for potato late blight?" },
      { text: "Improve field drainage immediately", sub: "Waterlogging accelerates blight spread", urgent: true, prompt: "How to improve drainage for potato field?" },
      { text: "Remove and destroy infected leaves", sub: "Prevents spread to neighboring plants", urgent: false, prompt: "How do I manage infected potato plants?" },
    ],
    timelineWeeks: ["Week 6 (Today)", "Week 5", "Week 4", "Week 3"],
    timelineDates: ["12 Jan 2026", "05 Jan 2026", "29 Dec 2025", "22 Dec 2025"],
    insuranceWeeks: 6,
    quickPrompts: ["How to treat late blight fast?", "Is my potato crop still saveable?", "Best fungicide for blight?"],
    welcomeMsg: "🚨 URGENT: Late blight detected on your Potato crop (Field C). Immediate action needed. I can guide you through the emergency treatment plan.",
    icon: "potted_plant", photos: [],
  },
];

function getDemoReply(msg, cropName) {
  const m = msg.toLowerCase();
  if (m.includes("urea") || m.includes("fertilizer"))
    return `Apply urea at 2kg per acre in the morning before 9AM. Mix with soil using a weeder. Avoid applying before heavy rain as it causes nitrogen runoff. Your Soil Vitals show nitrogen at 68% — one dose should bring it to optimal level.`;
  if (m.includes("blight") || m.includes("fungicide") || m.includes("mancozeb"))
    return `🚨 For late blight: Mix Mancozeb 75% WP at 2.5g per litre of water. Spray on both sides of leaves. Apply in early morning. Repeat after 7 days. Do NOT wait — every hour of delay increases spread by 8-12%.`;
  if (m.includes("harvest") || m.includes("maturity"))
    return `For ${cropName} — harvest when 75-80% of indicators show peak maturity. Test by hand — seeds/pods should resist gentle pressure. Early morning harvesting prevents losses. Yield loss from delay can be 20-30%.`;
  if (m.includes("irrigat") || m.includes("water"))
    return `For ${cropName} at current stage — irrigate lightly for 25-30 minutes. Avoid over-watering which causes lodging. Best time is early morning or late evening. Skip irrigation if rain is forecast in 24 hours.`;
  return `I understand your concern about ${cropName}. Based on your crop data and current field conditions, I recommend monitoring closely and consulting the treatment guide in Diagnose & Protect. Would you like me to explain any specific aspect?`;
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
    { label: "Home", path: "/dashboard", key: "home" },
    { label: "AgriTrend", path: "/agritrend", key: "agritrend" },
    { label: "Ask Krishi AI", path: "/ask-krishi-ai", key: "ask-krishi-ai" },
    { label: "Scheme Radar", path: "/scheme-radar", key: "scheme-radar" },
    { label: "Crop Tracker", path: "/crop-tracker", key: "crop-tracker" },
    { label: "Diagnose", path: "/diagnose-protect", key: "diagnose" },
    { label: "Earn More", path: "/earn-more", key: "earn-more" },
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
              <a key={l.key} className={`nav-link${l.key === "crop-tracker" ? " active" : ""}`} onClick={() => navigate(l.path)}>{l.label}</a>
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
                <button className="d-item danger" onClick={() => navigate("/")}><span className="mat-icon" style={{ color:"#fca5a5", fontSize:16 }}>logout</span>Sign Out</button>
              </div>
            )}
          </div>
          <button onClick={() => setMobileOpen(o => !o)} className="mob-hamburger" style={{ background:"none", border:"none", cursor:"pointer", color:"#f0fdf4", padding:4, display:"none" }}>
            <span className="mat-icon" style={{ fontSize:26 }}>{mobileOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── NEW CROP MODAL ──────────────────────────────────────────────────────────
function NewCropModal({ onClose, onSave }) {
  const [form, setForm] = useState({ name:"", variety:"", field:"", acres:"", sowed:"", harvest:"", category:"Cereal", status:"Healthy" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const CATEGORIES = ["Cereal","Oilseed","Tuber","Vegetable","Fruit","Pulse","Spice"];
  const STATUSES = [
    { v:"Healthy", color:"#0d631b" },
    { v:"Watch", color:"#6e5100" },
    { v:"Critical", color:"#ba1a1a" },
  ];

  function handleSave() {
    if (!form.name || !form.field || !form.acres) { alert("Please fill Name, Field and Acres"); return; }
    const statusMap = { Healthy:{ color:"#0d631b", bg:"rgba(13,99,27,0.1)", accent:"#0d631b", sel:"sel-green" }, Watch:{ color:"#6e5100", bg:"rgba(110,81,0,0.1)", accent:"#f8bd2a", sel:"sel-yellow" }, Critical:{ color:"#ba1a1a", bg:"rgba(186,26,26,0.1)", accent:"#ba1a1a", sel:"sel-red" } };
    const sm = statusMap[form.status];
    const newCrop = {
      id: "crop_" + Date.now(),
      name: form.name, variety: form.variety || "—", field: form.field,
      acres: parseFloat(form.acres) || 1, status: form.status,
      statusColor: sm.color, statusBg: sm.bg, accentColor: sm.accent, selClass: sm.sel,
      stage: "Germination", progress: 5, category: form.category,
      harvest: form.harvest || "TBD", sowed: form.sowed || new Date().toLocaleDateString("en-IN"),
      aiInsight: `${form.name} crop added. AI will analyse once photos are uploaded.`,
      aiInsightBody: `Start uploading weekly photos to enable AI-powered disease detection and growth tracking for your ${form.name} crop.`,
      actions: [
        { text: `Monitor ${form.name} germination closely`, sub: "Upload first photo this week", urgent: false, prompt: `What should I watch for when ${form.name} is germinating?` },
        { text: "Ensure proper soil moisture", sub: "Critical for early stage growth", urgent: false, prompt: `How often should I water ${form.name} in germination stage?` },
      ],
      timelineWeeks: ["Week 1 (Today)"],
      timelineDates: [new Date().toLocaleDateString("en-IN")],
      insuranceWeeks: 0,
      quickPrompts: [`Best practices for growing ${form.name}?`, `Common diseases in ${form.name}?`, `When to apply first fertilizer?`],
      welcomeMsg: `Namaste! I'm ready to help you with your new ${form.name} crop at ${form.field}. Upload a photo to get started!`,
      icon: "grass", photos: [],
    };
    onSave(newCrop);
  }

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="pop-in" style={{ background:"#fff", borderRadius:24, padding:32, width:"100%", maxWidth:480, boxShadow:"0 32px 80px rgba(0,0,0,0.25)", maxHeight:"90vh", overflowY:"auto" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:24 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:40, height:40, borderRadius:12, background:"rgba(13,99,27,0.1)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#0d631b", fontSize:22 }}>add_circle</span>
            </div>
            <div>
              <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1rem", color:"#1c1c17" }}>New Crop Diary</p>
              <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.7rem", color:"#707a6c" }}>Add a new crop to track</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer" }}>
            <span className="mat-icon" style={{ color:"#707a6c", fontSize:22 }}>close</span>
          </button>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {/* Crop name */}
          <div>
            <label style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.72rem", fontWeight:700, color:"#40493d", textTransform:"uppercase", letterSpacing:"0.1em", display:"block", marginBottom:6 }}>Crop Name *</label>
            <input value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Rice, Tomato, Sugarcane..." style={{ width:"100%", border:"1.5px solid #e8ede8", borderRadius:10, padding:"11px 14px", fontFamily:"'Be Vietnam Pro'", fontSize:"0.875rem", outline:"none", transition:"border-color 0.2s" }} onFocus={e => e.target.style.borderColor = "#0d631b"} onBlur={e => e.target.style.borderColor = "#e8ede8"} />
          </div>

          {/* Variety + Category */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.72rem", fontWeight:700, color:"#40493d", textTransform:"uppercase", letterSpacing:"0.1em", display:"block", marginBottom:6 }}>Variety</label>
              <input value={form.variety} onChange={e => set("variety", e.target.value)} placeholder="e.g. Pusa Basmati" style={{ width:"100%", border:"1.5px solid #e8ede8", borderRadius:10, padding:"11px 14px", fontFamily:"'Be Vietnam Pro'", fontSize:"0.875rem", outline:"none" }} onFocus={e => e.target.style.borderColor = "#0d631b"} onBlur={e => e.target.style.borderColor = "#e8ede8"} />
            </div>
            <div>
              <label style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.72rem", fontWeight:700, color:"#40493d", textTransform:"uppercase", letterSpacing:"0.1em", display:"block", marginBottom:6 }}>Category</label>
              <select value={form.category} onChange={e => set("category", e.target.value)} style={{ width:"100%", border:"1.5px solid #e8ede8", borderRadius:10, padding:"11px 14px", fontFamily:"'Be Vietnam Pro'", fontSize:"0.875rem", outline:"none", background:"#fff", cursor:"pointer" }}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {/* Field + Acres */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.72rem", fontWeight:700, color:"#40493d", textTransform:"uppercase", letterSpacing:"0.1em", display:"block", marginBottom:6 }}>Field Name *</label>
              <input value={form.field} onChange={e => set("field", e.target.value)} placeholder="e.g. Field D" style={{ width:"100%", border:"1.5px solid #e8ede8", borderRadius:10, padding:"11px 14px", fontFamily:"'Be Vietnam Pro'", fontSize:"0.875rem", outline:"none" }} onFocus={e => e.target.style.borderColor = "#0d631b"} onBlur={e => e.target.style.borderColor = "#e8ede8"} />
            </div>
            <div>
              <label style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.72rem", fontWeight:700, color:"#40493d", textTransform:"uppercase", letterSpacing:"0.1em", display:"block", marginBottom:6 }}>Acres *</label>
              <input value={form.acres} onChange={e => set("acres", e.target.value)} type="number" placeholder="e.g. 2.5" style={{ width:"100%", border:"1.5px solid #e8ede8", borderRadius:10, padding:"11px 14px", fontFamily:"'Be Vietnam Pro'", fontSize:"0.875rem", outline:"none" }} onFocus={e => e.target.style.borderColor = "#0d631b"} onBlur={e => e.target.style.borderColor = "#e8ede8"} />
            </div>
          </div>

          {/* Dates */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.72rem", fontWeight:700, color:"#40493d", textTransform:"uppercase", letterSpacing:"0.1em", display:"block", marginBottom:6 }}>Sowing Date</label>
              <input value={form.sowed} onChange={e => set("sowed", e.target.value)} placeholder="e.g. 1 Nov 2025" style={{ width:"100%", border:"1.5px solid #e8ede8", borderRadius:10, padding:"11px 14px", fontFamily:"'Be Vietnam Pro'", fontSize:"0.875rem", outline:"none" }} onFocus={e => e.target.style.borderColor = "#0d631b"} onBlur={e => e.target.style.borderColor = "#e8ede8"} />
            </div>
            <div>
              <label style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.72rem", fontWeight:700, color:"#40493d", textTransform:"uppercase", letterSpacing:"0.1em", display:"block", marginBottom:6 }}>Expected Harvest</label>
              <input value={form.harvest} onChange={e => set("harvest", e.target.value)} placeholder="e.g. 1 Apr 2026" style={{ width:"100%", border:"1.5px solid #e8ede8", borderRadius:10, padding:"11px 14px", fontFamily:"'Be Vietnam Pro'", fontSize:"0.875rem", outline:"none" }} onFocus={e => e.target.style.borderColor = "#0d631b"} onBlur={e => e.target.style.borderColor = "#e8ede8"} />
            </div>
          </div>

          {/* Status */}
          <div>
            <label style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.72rem", fontWeight:700, color:"#40493d", textTransform:"uppercase", letterSpacing:"0.1em", display:"block", marginBottom:8 }}>Current Status</label>
            <div style={{ display:"flex", gap:8 }}>
              {STATUSES.map(s => (
                <button key={s.v} onClick={() => set("status", s.v)} style={{ flex:1, padding:"10px 8px", border:`1.5px solid ${form.status === s.v ? s.color : "#e8ede8"}`, borderRadius:10, background: form.status === s.v ? s.color : "#fff", color: form.status === s.v ? "#fff" : "#40493d", fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.75rem", cursor:"pointer", transition:"all 0.2s" }}>
                  {s.v}
                </button>
              ))}
            </div>
          </div>

          {/* Save */}
          <button onClick={handleSave} style={{ width:"100%", background:"#0d631b", color:"#fff", border:"none", borderRadius:9999, padding:"14px", fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"0.9rem", cursor:"pointer", boxShadow:"0 4px 20px rgba(13,99,27,0.3)", marginTop:4, transition:"transform 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <span className="mat-icon mat-icon-filled" style={{ fontSize:18, verticalAlign:"middle", marginRight:8 }}>add_circle</span>
            Create Crop Diary
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── AI CHAT SECTION ─────────────────────────────────────────────────────────
function AIChatSection({ crop }) {
  const [messages, setMessages] = useState([{ role:"ai", text: crop.welcomeMsg }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    setMessages([{ role:"ai", text: crop.welcomeMsg }]);
  }, [crop.id]);

  useEffect(() => {
    if (chatRef.current) setTimeout(() => chatRef.current.scrollTop = chatRef.current.scrollHeight, 50);
  }, [messages, loading]);

  async function sendMessage(txt) {
    const msg = txt || input.trim();
    if (!msg || loading) return;
    setInput("");
    setMessages(m => [...m, { role:"user", text: msg }]);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ message: `I am asking about my ${crop.name} crop: ${msg}`, language: localStorage.getItem("cropwise_language") || "Hindi" }),
      });
      const data = await res.json();
      setMessages(m => [...m, { role:"ai", text: data.response || data.reply || getDemoReply(msg, crop.name) }]);
    } catch {
      setMessages(m => [...m, { role:"ai", text: getDemoReply(msg, crop.name) }]);
    }
    setLoading(false);
  }

  return (
    <div style={{ background:"#062f11", borderRadius:24, overflow:"hidden", marginTop:8 }}>
      {/* Header */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"16px 24px", borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:38, height:38, borderRadius:12, background:"#0d631b", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:20 }}>psychology</span>
          </div>
          <div>
            <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, color:"#fff", fontSize:"0.9rem" }}>Krishi AI Consultation</p>
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.68rem", color:"#4ade80" }}>Consulting about {crop.name} — {crop.field}</p>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          <span style={{ width:7, height:7, background:"#4ade80", borderRadius:"50%", display:"inline-block", animation:"critPulse 1.5s infinite" }} />
          <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.7rem", fontWeight:700, color:"#4ade80" }}>Live AI</span>
        </div>
      </div>

      {/* Messages */}
      <div ref={chatRef} className="no-scrollbar" style={{ padding:"20px 24px", maxHeight:320, overflowY:"auto", display:"flex", flexDirection:"column", gap:14 }}>
        {messages.map((m, i) => (
          <div key={i} className="msg-in" style={{ display:"flex", gap:10, flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
            <div style={{ width:32, height:32, borderRadius:10, background: m.role === "user" ? "#904c27" : "#0d631b", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:16 }}>{m.role === "user" ? "person" : "psychology"}</span>
            </div>
            <div style={{ maxWidth:"70%", padding:"12px 16px", borderRadius: m.role === "user" ? "18px 0 18px 18px" : "0 18px 18px 18px", background: m.role === "user" ? "rgba(13,99,27,0.35)" : "rgba(255,255,255,0.1)", color:"rgba(255,255,255,0.9)", fontFamily:"'Be Vietnam Pro'", fontSize:"0.82rem", lineHeight:1.65 }}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="msg-in" style={{ display:"flex", gap:10 }}>
            <div style={{ width:32, height:32, borderRadius:10, background:"#0d631b", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:16 }}>psychology</span>
            </div>
            <div style={{ padding:"12px 16px", borderRadius:"0 18px 18px 18px", background:"rgba(255,255,255,0.1)", display:"flex", gap:5, alignItems:"center" }}>
              {[0,0.2,0.4].map(d => <div key={d} className="typing-dot" style={{ width:7, height:7, borderRadius:"50%", background:"rgba(255,255,255,0.5)", animationDelay:`${d}s` }} />)}
            </div>
          </div>
        )}
      </div>

      {/* Quick prompts */}
      <div style={{ padding:"0 24px 12px", display:"flex", gap:8, flexWrap:"wrap", borderTop:"1px solid rgba(255,255,255,0.06)", paddingTop:12 }}>
        {crop.quickPrompts.map(p => (
          <button key={p} onClick={() => sendMessage(p)} style={{ padding:"6px 14px", background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:9999, color:"rgba(255,255,255,0.75)", fontFamily:"'Be Vietnam Pro'", fontSize:"0.72rem", fontWeight:600, cursor:"pointer", transition:"background 0.15s" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.15)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding:"12px 24px 20px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, background:"rgba(255,255,255,0.08)", borderRadius:14, padding:"8px 8px 8px 16px", border:"1px solid rgba(255,255,255,0.1)" }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") sendMessage(); }} placeholder={`Ask about your ${crop.name}...`} style={{ flex:1, background:"transparent", border:"none", outline:"none", color:"#fff", fontFamily:"'Be Vietnam Pro'", fontSize:"0.82rem" }} />
          <button onClick={() => sendMessage()} style={{ width:36, height:36, borderRadius:"50%", background:"#0d631b", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:18 }}>send</span>
          </button>
          <button onClick={() => navigate("/ask-krishi-ai")} style={{ width:36, height:36, borderRadius:"50%", background:"#904c27", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }} className="mic-pulse">
            <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:18 }}>mic</span>
          </button>
        </div>
        <p style={{ textAlign:"center", fontFamily:"'Be Vietnam Pro'", fontSize:"0.62rem", color:"rgba(255,255,255,0.25)", marginTop:8, textTransform:"uppercase", letterSpacing:"0.12em" }}>Powered by Gemini AI · Responds in your language</p>
      </div>
    </div>
  );
}

// ─── CROP DETAIL PANEL ───────────────────────────────────────────────────────
function CropDetailPanel({ crop, onUpdateCrop }) {
  const [photoPreview, setPhotoPreview] = useState(null);
  const [checkedTasks, setCheckedTasks] = useState({});
  const fileRef = useRef(null);
  const navigate = useNavigate();

  function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      setPhotoPreview(ev.target.result);
      const updatedPhotos = [ev.target.result, ...(crop.photos || [])].slice(0, 8);
      onUpdateCrop({ ...crop, photos: updatedPhotos, insuranceWeeks: (crop.insuranceWeeks || 0) + 1 });
    };
    reader.readAsDataURL(file);
  }

  function toggleTask(i) {
    setCheckedTasks(prev => ({ ...prev, [i]: !prev[i] }));
  }

  async function generateClaim() {
    try {
      const res = await fetch(`${API_BASE}/api/chronicles/claim`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ crop:crop.name, weeks:crop.insuranceWeeks, field:crop.field }),
      });
      await res.json();
    } catch {}
    alert(`Insurance claim document generated for ${crop.name}!\n\nClaim ID: PMFBY-2026-${Math.floor(Math.random()*90000+10000)}\n\n${crop.insuranceWeeks} weeks of timestamped photo proof submitted to PMFBY portal.`);
  }

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:28 }}>

      {/* ── Checkup + AI Insights ── */}
      <div className="fade-up" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        {/* Photo upload */}
        <div style={{ background:"#fff", border:"1.5px solid #e8ede8", borderRadius:20, padding:28, display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", gap:16, boxShadow:"0 2px 12px rgba(13,99,27,0.04)" }}>
          <div>
            <h3 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1.1rem", color:"#1c1c17", marginBottom:4 }}>This Week's Checkup</h3>
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.78rem", color:"#707a6c" }}>
              {photoPreview ? "Photo uploaded — AI analysing..." : "Time for your weekly crop photo"}
            </p>
          </div>
          {photoPreview ? (
            <div style={{ width:"100%" }}>
              <img src={photoPreview} alt="crop" style={{ width:"100%", height:160, objectFit:"cover", borderRadius:14, marginBottom:8 }} />
              <button onClick={() => setPhotoPreview(null)} style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.72rem", fontWeight:700, color:"#ba1a1a", background:"none", border:"none", cursor:"pointer" }}>Remove photo</button>
            </div>
          ) : (
            <button onClick={() => fileRef.current?.click()} className="upload-zone" style={{ width:96, height:96, borderRadius:"50%", background:"#0d631b", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", boxShadow:"0 8px 28px rgba(13,99,27,0.3)", border:"none", transition:"transform 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:40 }}>photo_camera</span>
            </button>
          )}
          <input ref={fileRef} type="file" accept="image/*" style={{ display:"none" }} onChange={handlePhotoUpload} />
          <p style={{ fontFamily:"'Plus Jakarta Sans'", fontSize:"0.65rem", fontWeight:700, color:"#0d631b", textTransform:"uppercase", letterSpacing:"0.12em" }}>Tap to Upload Photo</p>
          <div style={{ display:"flex", alignItems:"center", gap:8, background:"rgba(13,99,27,0.07)", borderRadius:9999, padding:"6px 14px" }}>
            <span className="mat-icon mat-icon-filled" style={{ color:"#0d631b", fontSize:16 }}>photo_library</span>
            <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.72rem", fontWeight:700, color:"#0d631b" }}>{crop.insuranceWeeks} weeks of photos stored</span>
          </div>
        </div>

        {/* AI Insights */}
        <div style={{ background:"linear-gradient(135deg,#f8bd2a,#e5a800)", borderRadius:20, padding:28, position:"relative", overflow:"hidden", display:"flex", flexDirection:"column", justifyContent:"space-between" }}>
          <div style={{ position:"absolute", bottom:-20, right:-20, width:100, height:100, background:"rgba(0,0,0,0.08)", borderRadius:"50%" }} />
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
            <div style={{ background:"rgba(0,0,0,0.15)", borderRadius:10, padding:8, display:"flex" }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#fff", fontSize:20 }}>psychology</span>
            </div>
            <span style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, color:"#1c1c17", fontSize:"0.8rem", textTransform:"uppercase", letterSpacing:"0.08em" }}>Krishi AI Insights</span>
          </div>
          <div style={{ position:"relative", zIndex:1 }}>
            <h4 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"0.95rem", color:"#1c1c17", marginBottom:8, lineHeight:1.4 }}>{crop.aiInsight}</h4>
            <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.78rem", color:"rgba(28,28,23,0.75)", lineHeight:1.6, marginBottom:16 }}>{crop.aiInsightBody}</p>
            <button style={{ background:"rgba(0,0,0,0.15)", border:"none", borderRadius:9999, padding:"10px 20px", fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.78rem", color:"#1c1c17", cursor:"pointer", transition:"background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(0,0,0,0.25)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(0,0,0,0.15)"}
            >
              Get Treatment Plan →
            </button>
          </div>
        </div>
      </div>

      {/* ── Growth Timeline ── */}
      <div className="fade-up" style={{ animationDelay:"0.1s" }}>
        <h2 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1.25rem", color:"#1c1c17", marginBottom:16 }}>Growth Timeline: {crop.name}</h2>
        <div className="no-scrollbar" style={{ display:"flex", gap:14, overflowX:"auto", paddingBottom:8 }}>
          {/* Uploaded photos first */}
          {(crop.photos || []).map((photo, i) => (
            <div key={i} style={{ flexShrink:0, width: i === 0 ? 130 : 110, display:"flex", flexDirection:"column", gap:6 }}>
              <div style={{ height:160, borderRadius:14, overflow:"hidden", border: i === 0 ? `2px solid ${crop.accentColor}` : "2px solid #e8ede8", position:"relative" }}>
                <img src={photo} alt={`week ${i}`} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                {i === 0 && <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"8px 10px", background:"linear-gradient(to top,rgba(0,0,0,0.6),transparent)" }}><span style={{ color:"#fff", fontSize:"0.65rem", fontWeight:700 }}>{crop.timelineWeeks[0] || "Latest"}</span></div>}
              </div>
              <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.65rem", fontWeight:700, color:"#707a6c", textAlign:"center" }}>{crop.timelineDates[i] || "—"}</p>
            </div>
          ))}
          {/* Placeholder slots */}
          {crop.timelineWeeks.slice(crop.photos?.length || 0).map((week, i) => (
            <div key={"ph" + i} style={{ flexShrink:0, width: !crop.photos?.length && i === 0 ? 130 : 110, display:"flex", flexDirection:"column", gap:6 }}>
              <div style={{ height:160, borderRadius:14, background:"#f0f4f0", border:`2px solid ${!crop.photos?.length && i === 0 ? crop.accentColor : "#e8ede8"}`, display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:4 }}>
                <span className="mat-icon mat-icon-filled" style={{ color:"#bfcaba", fontSize:28 }}>grass</span>
              </div>
              <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.65rem", fontWeight:700, color:"#707a6c", textAlign:"center" }}>{crop.timelineDates[i] || week}</p>
            </div>
          ))}
          <div style={{ flexShrink:0, width:110, height:160, borderRadius:14, border:"2px dashed #bfcaba", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }} onClick={() => fileRef.current?.click()}>
            <div style={{ textAlign:"center" }}>
              <span className="mat-icon" style={{ color:"#bfcaba", fontSize:24, display:"block" }}>add_photo_alternate</span>
              <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.65rem", color:"#bfcaba", fontWeight:700 }}>Add photo</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── This Week's Actions ── */}
      <div className="fade-up" style={{ animationDelay:"0.15s" }}>
        <h2 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1.25rem", color:"#1c1c17", marginBottom:16 }}>This Week's Actions</h2>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {crop.actions.map((action, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:14, background: action.urgent ? "rgba(186,26,26,0.05)" : "#fff", border: action.urgent ? "1.5px solid rgba(186,26,26,0.2)" : "1.5px solid #e8ede8", borderLeft: action.urgent ? "4px solid #ba1a1a" : "4px solid #e8ede8", borderRadius:14, padding:"14px 18px", opacity: checkedTasks[i] ? 0.45 : 1, transition:"opacity 0.3s" }}>
              <input type="checkbox" checked={!!checkedTasks[i]} onChange={() => toggleTask(i)} style={{ width:20, height:20, accentColor:"#0d631b", flexShrink:0, cursor:"pointer" }} />
              <div style={{ flex:1 }}>
                <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.875rem", color: action.urgent ? "#ba1a1a" : "#1c1c17", textDecoration: checkedTasks[i] ? "line-through" : "none" }}>{action.text}</p>
                <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.75rem", color:"#707a6c", marginTop:2 }}>{action.sub}</p>
              </div>
              <button style={{ padding:"7px 14px", background:"rgba(144,76,39,0.08)", border:"none", borderRadius:9999, fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.72rem", color:"#904c27", cursor:"pointer", display:"flex", alignItems:"center", gap:5, flexShrink:0, transition:"background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(144,76,39,0.16)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(144,76,39,0.08)"}
              >
                <span className="mat-icon mat-icon-filled" style={{ fontSize:14 }}>psychology</span> Ask AI
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ── AI Consultation ── */}
      <div className="fade-up" style={{ animationDelay:"0.2s" }}>
        <AIChatSection crop={crop} />
      </div>

      {/* ── Insurance Banner ── */}
      <div className="fade-up" style={{ background:"linear-gradient(135deg,#0d631b,#1b6d24)", borderRadius:24, padding:"32px 36px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:24, position:"relative", overflow:"hidden", animationDelay:"0.25s" }}>
        <div style={{ position:"absolute", top:-30, right:-30, width:140, height:140, background:"rgba(255,255,255,0.07)", borderRadius:"50%" }} />
        <div style={{ position:"relative", zIndex:1, maxWidth:480 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <span className="mat-icon mat-icon-filled" style={{ color:"#a3f69c", fontSize:20 }}>verified</span>
            <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.65rem", fontWeight:700, color:"#a3f69c", textTransform:"uppercase", letterSpacing:"0.15em" }}>Verified Compliance</span>
          </div>
          <h3 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"1.4rem", color:"#fff", marginBottom:8, lineHeight:1.3 }}>
            Your {crop.name} crop has {crop.insuranceWeeks} weeks of photo proof stored
          </h3>
          <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.82rem", color:"rgba(255,255,255,0.7)", lineHeight:1.6 }}>All data is timestamped and geotagged. Ready for PMFBY insurance claim submission.</p>
        </div>
        <button onClick={generateClaim} style={{ background:"#fff", color:"#0d631b", border:"none", borderRadius:9999, padding:"16px 28px", fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"0.85rem", cursor:"pointer", flexShrink:0, display:"flex", alignItems:"center", gap:8, boxShadow:"0 8px 28px rgba(0,0,0,0.2)", transition:"transform 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          <span className="mat-icon mat-icon-filled" style={{ fontSize:20 }}>description</span>
          Generate Insurance Claim
        </button>
      </div>

      {/* ── Proof of Cultivation ── */}
      <div className="fade-up" style={{ animationDelay:"0.3s" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
          <h2 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1.25rem", color:"#1c1c17" }}>Proof of Cultivation</h2>
          <button style={{ display:"flex", alignItems:"center", gap:6, padding:"9px 18px", background:"#0d631b", border:"none", borderRadius:9999, fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.78rem", color:"#fff", cursor:"pointer", boxShadow:"0 4px 16px rgba(13,99,27,0.25)" }}>
            <span className="mat-icon" style={{ fontSize:16 }}>add_circle</span>Generate New Proof
          </button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          {[
            { title:`${crop.name} Certification 2025`, sub:"Verified by Block Officer, 12 Jan 2026", icon:"verified_user", iconColor:"#0d631b", iconBg:"rgba(13,99,27,0.1)", action:"download" },
            { title:`${crop.field} Geo-Tagged Log`, sub:`${Math.max(crop.photos?.length || 0, 5)} Photos · Verified via Satellite`, icon:"satellite_alt", iconColor:"#904c27", iconBg:"rgba(144,76,39,0.1)", action:"visibility" },
          ].map((item, i) => (
            <div key={i} style={{ background:"#fff", border:"1.5px solid #e8ede8", borderRadius:16, padding:"16px 18px", display:"flex", alignItems:"center", gap:14, transition:"background 0.15s, box-shadow 0.2s", cursor:"pointer" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#f7f9f7"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(13,99,27,0.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ width:48, height:48, borderRadius:14, background:item.iconBg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <span className="mat-icon mat-icon-filled" style={{ color:item.iconColor, fontSize:24 }}>{item.icon}</span>
              </div>
              <div style={{ flex:1 }}>
                <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.85rem", color:"#1c1c17" }}>{item.title}</p>
                <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.7rem", color:"#707a6c", marginTop:2 }}>{item.sub}</p>
              </div>
              <span className="mat-icon" style={{ color:"#bfcaba", fontSize:20, cursor:"pointer" }}>{item.action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function CropTracker() {
  const navigate = useNavigate();
  const [crops, setCrops] = useState(() => {
    try { const saved = localStorage.getItem("croptracker_crops"); if (saved) return JSON.parse(saved); } catch {}
    return DEFAULT_CROPS;
  });
  const [selectedId, setSelectedId] = useState("wheat");
  const [showNewModal, setShowNewModal] = useState(false);

  const selectedCrop = crops.find(c => c.id === selectedId) || crops[0];

  function saveCrops(updated) {
    setCrops(updated);
    try { localStorage.setItem("croptracker_crops", JSON.stringify(updated)); } catch {}
  }

  function selectCrop(id) {
    setSelectedId(id);
    setTimeout(() => document.getElementById("detail-panel")?.scrollIntoView({ behavior:"smooth", block:"start" }), 100);
  }

  function addNewCrop(crop) {
    const updated = [...crops, crop];
    saveCrops(updated);
    setSelectedId(crop.id);
    setShowNewModal(false);
    setTimeout(() => document.getElementById("detail-panel")?.scrollIntoView({ behavior:"smooth", block:"start" }), 150);
  }

  function updateCrop(updated) {
    saveCrops(crops.map(c => c.id === updated.id ? updated : c));
  }

  const statusDot = (c) => {
    if (c.status === "Critical") return { bg:"#ba1a1a", pulse: true };
    if (c.status === "Watch")    return { bg:"#f8bd2a", pulse: false };
    return                              { bg:"#0d631b", pulse: false };
  };

  return (
    <>
      <style>{GLOBAL_STYLES}</style>

      {/* Blobs */}
      <div style={{ position:"fixed", top:"-5%", right:"-5%", width:"35vw", height:"35vw", background:"rgba(13,99,27,0.04)", borderRadius:"50%", filter:"blur(100px)", pointerEvents:"none", zIndex:0 }} />
      <div style={{ position:"fixed", bottom:"10%", left:"-8%", width:"30vw", height:"30vw", background:"rgba(144,76,39,0.04)", borderRadius:"50%", filter:"blur(80px)", pointerEvents:"none", zIndex:0 }} />

      <Navbar />

      <main className="grid-bg" style={{ paddingTop:92, paddingBottom:100, paddingLeft:24, paddingRight:24, maxWidth:1200, margin:"0 auto", minHeight:"100vh", position:"relative", zIndex:10 }}>

        {/* ── Hero ── */}
        <section className="fade-up" style={{ marginBottom:36 }}>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:16, flexWrap:"wrap" }}>
            <div>
              <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(13,99,27,0.07)", border:"1px solid rgba(13,99,27,0.15)", borderRadius:9999, padding:"6px 16px", marginBottom:14 }}>
                <span className="mat-icon mat-icon-filled" style={{ color:"#0d631b", fontSize:14 }}>grass</span>
                <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.7rem", fontWeight:700, color:"#0d631b", textTransform:"uppercase", letterSpacing:"0.15em" }}>{crops.length} Fields Active</span>
              </div>
              <h1 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"clamp(2.2rem,5vw,3.2rem)", color:"#1c1c17", lineHeight:1.1, marginBottom:8 }}>
                Crop <span style={{ color:"#0d631b", fontStyle:"italic", fontWeight:500 }}>Tracker</span>
              </h1>
              <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"1rem", color:"#40493d", lineHeight:1.6 }}>Your crops, your calendar, your proof.</p>
            </div>
            <button
              onClick={() => setShowNewModal(true)}
              style={{ display:"flex", alignItems:"center", gap:8, padding:"13px 24px", background:"#0d631b", border:"none", borderRadius:9999, fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"0.85rem", color:"#fff", cursor:"pointer", boxShadow:"0 8px 28px rgba(13,99,27,0.3)", transition:"transform 0.2s, box-shadow 0.2s", flexShrink:0 }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 14px 36px rgba(13,99,27,0.38)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(13,99,27,0.3)"; }}
            >
              <span className="mat-icon mat-icon-filled" style={{ fontSize:20 }}>add_circle</span>
              New Crop Diary
            </button>
          </div>
        </section>

        {/* ── Crop Cards ── */}
        <section style={{ marginBottom:40 }}>
          <h2 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:800, fontSize:"1.2rem", color:"#1c1c17", marginBottom:18 }}>My Active Crops</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:18 }}>
            {crops.map((crop, idx) => {
              const dot = statusDot(crop);
              const isSelected = crop.id === selectedId;
              return (
                <div
                  key={crop.id}
                  className={`crop-card fade-up${isSelected ? " " + crop.selClass : ""}`}
                  style={{ background:"#fff", borderRadius:20, padding:"24px 22px", position:"relative", overflow:"hidden", animationDelay:`${0.05 * idx}s`, boxShadow:"0 2px 12px rgba(13,99,27,0.04)" }}
                  onClick={() => selectCrop(crop.id)}
                >
                  {/* Accent bar */}
                  <div style={{ position:"absolute", top:0, left:0, width:4, height:"100%", background:crop.accentColor, borderRadius:"0 4px 4px 0" }} />

                  {/* Selected badge */}
                  {isSelected && (
                    <div style={{ position:"absolute", top:0, left:0, background:crop.accentColor, color:"#fff", padding:"4px 10px 4px 8px", borderRadius:"0 0 12px 0", display:"flex", alignItems:"center", gap:4, fontFamily:"'Plus Jakarta Sans'", fontSize:"0.62rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em" }}>
                      <span className="mat-icon mat-icon-filled" style={{ fontSize:12 }}>check_circle</span>Selected
                    </div>
                  )}

                  <div style={{ paddingLeft:8 }}>
                    {/* Header */}
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14, marginTop: isSelected ? 20 : 4 }}>
                      <div>
                        <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.6rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.14em", color:"#707a6c", display:"block", marginBottom:4 }}>{crop.category}</span>
                        <h3 style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"1.6rem", color:"#1c1c17", lineHeight:1.1 }}>{crop.name}</h3>
                        <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.75rem", color:"#707a6c", marginTop:2 }}>{crop.variety} · {crop.acres} acres</p>
                      </div>
                      <span style={{ display:"flex", alignItems:"center", gap:6, padding:"5px 12px", background:crop.statusBg, borderRadius:9999, fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.65rem", color:crop.statusColor }}>
                        <span style={{ width:6, height:6, borderRadius:"50%", background:crop.statusColor, display:"inline-block", ...(dot.pulse ? { animation:"critPulse 1.5s ease-in-out infinite" } : {}) }} />
                        {crop.status}
                      </span>
                    </div>

                    {/* Critical alert */}
                    {crop.status === "Critical" && (
                      <div style={{ background:"rgba(186,26,26,0.08)", borderLeft:"3px solid #ba1a1a", borderRadius:"0 8px 8px 0", padding:"8px 12px", marginBottom:12 }}>
                        <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.72rem", fontWeight:700, color:"#ba1a1a", display:"flex", alignItems:"center", gap:5 }}>
                          <span className="mat-icon mat-icon-filled" style={{ fontSize:14 }}>warning</span>
                          Possible late blight detected
                        </p>
                      </div>
                    )}

                    {/* Dates */}
                    <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:10 }}>
                      <span className="mat-icon" style={{ color:"#bfcaba", fontSize:16 }}>location_on</span>
                      <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.75rem", color:"#40493d", fontWeight:600 }}>{crop.field}</span>
                    </div>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
                      <div>
                        <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.6rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", color:"#707a6c", marginBottom:2 }}>Sowed</p>
                        <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.8rem", color:"#1c1c17" }}>{crop.sowed}</p>
                      </div>
                      <div>
                        <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.6rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", color:"#707a6c", marginBottom:2 }}>Harvest</p>
                        <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.8rem", color:"#1c1c17" }}>{crop.harvest}</p>
                      </div>
                    </div>

                    {/* Progress */}
                    <div>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                        <span style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.75rem", fontWeight:600, color:"#40493d" }}>{crop.stage} Stage</span>
                        <span style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:900, fontSize:"1rem", color:crop.accentColor }}>{crop.progress}%</span>
                      </div>
                      <div style={{ height:8, background:"#e8ede8", borderRadius:4, overflow:"hidden" }}>
                        <div className="bar-fill" style={{ height:"100%", width:`${crop.progress}%`, background:crop.accentColor, borderRadius:4 }} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Add new card */}
            <div
              onClick={() => setShowNewModal(true)}
              className="fade-up"
              style={{ background:"rgba(13,99,27,0.04)", border:"2px dashed rgba(13,99,27,0.2)", borderRadius:20, padding:"24px 22px", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:12, cursor:"pointer", minHeight:200, transition:"all 0.2s", animationDelay:`${0.05 * crops.length}s` }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(13,99,27,0.08)"; e.currentTarget.style.borderColor = "rgba(13,99,27,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(13,99,27,0.04)"; e.currentTarget.style.borderColor = "rgba(13,99,27,0.2)"; }}
            >
              <div style={{ width:52, height:52, borderRadius:"50%", background:"rgba(13,99,27,0.1)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span className="mat-icon" style={{ color:"#0d631b", fontSize:28 }}>add</span>
              </div>
              <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"0.85rem", color:"#0d631b" }}>New Crop Diary</p>
              <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.72rem", color:"#707a6c", textAlign:"center" }}>Track a new crop with AI-powered insights</p>
            </div>
          </div>
        </section>

        {/* ── Detail Panel ── */}
        <section id="detail-panel">
          {selectedCrop ? (
            <CropDetailPanel key={selectedCrop.id} crop={selectedCrop} onUpdateCrop={updateCrop} />
          ) : (
            <div style={{ background:"#fff", border:"1.5px solid #e8ede8", borderRadius:24, padding:"48px 32px", textAlign:"center" }}>
              <span className="mat-icon mat-icon-filled" style={{ color:"#bfcaba", fontSize:56, display:"block", marginBottom:16 }}>grass</span>
              <p style={{ fontFamily:"'Plus Jakarta Sans'", fontWeight:700, fontSize:"1.1rem", color:"#1c1c17", marginBottom:6 }}>Select a Crop to Begin</p>
              <p style={{ fontFamily:"'Be Vietnam Pro'", fontSize:"0.85rem", color:"#707a6c" }}>Click on any crop card above to see detailed AI insights, growth timeline and consultations.</p>
            </div>
          )}
        </section>
      </main>

      {/* New Crop Modal */}
      {showNewModal && <NewCropModal onClose={() => setShowNewModal(false)} onSave={addNewCrop} />}

      {/* Mobile Bottom Nav */}
      <nav className="bottom-nav" style={{ position:"fixed", bottom:0, left:0, width:"100%", zIndex:50, justifyContent:"space-around", alignItems:"center", padding:"10px 8px 18px", background:"rgba(247,249,247,0.92)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(13,99,27,0.1)", borderRadius:"24px 24px 0 0", boxShadow:"0 -4px 40px rgba(13,99,27,0.08)" }}>
        {[
          { icon:"home",        label:"Home",    path:"/dashboard" },
          { icon:"trending_up", label:"Trends",  path:"/agritrend" },
          { icon:"psychology",  label:"AI Help", path:"/ask-krishi-ai" },
          { icon:"radar",       label:"Schemes", path:"/scheme-radar" },
          { icon:"grass",       label:"Crops",   path:"/crop-tracker", active:true },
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