import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

// ─── SHARED STYLES (matching Dashboard exactly) ────────────────────────────
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap');

  .mat-icon {
    font-family: 'Material Symbols Outlined';
    font-variation-settings: 'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24;
    font-style: normal; line-height: 1; letter-spacing: normal;
    text-transform: none; white-space: nowrap; direction: ltr;
    -webkit-font-smoothing: antialiased; display: inline-block;
  }
  .mat-icon-filled { font-variation-settings: 'FILL' 1,'wght' 400,'GRAD' 0,'opsz' 24; }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #f7f9f7; font-family: 'Be Vietnam Pro', sans-serif; color: #1c1c17; overflow-x: hidden; }

  /* Grid bg same as dashboard */
  .grid-bg {
    background-image: radial-gradient(circle at 1.5px 1.5px, rgba(13,99,27,0.08) 1px, transparent 0);
    background-size: 36px 36px;
  }

  /* Navbar */
  .nav-link { position: relative; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: rgba(255,255,255,0.55); text-decoration: none; padding: 6px 2px; transition: color 0.2s; cursor: pointer; }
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

  /* Animations */
  @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes msgIn { from{opacity:0;transform:translateY(14px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }
  @keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
  @keyframes micPulse { 0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,0.4)} 50%{box-shadow:0 0 0 16px rgba(220,38,38,0)} }
  @keyframes waveBar { 0%,100%{height:4px} 50%{height:18px} }
  @keyframes ping { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(2.2);opacity:0} }
  @keyframes slideIn { from{opacity:0;transform:translateX(-16px)} to{opacity:1;transform:translateX(0)} }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

  .msg-in { animation: msgIn 0.35s cubic-bezier(.22,1,.36,1) both; }
  .fade-up { animation: fadeUp 0.5s cubic-bezier(.22,1,.36,1) both; }
  .ping-anim { animation: ping 1.5s ease-out infinite; }
  .blink-anim { animation: blink 1.4s ease-in-out infinite; }

  .typing-dot { width: 7px; height: 7px; border-radius: 50%; background: #0d631b; opacity: 0.7; animation: bounce 1.2s ease-in-out infinite; }
  .wave-bar { width: 3px; border-radius: 3px; background: #0d631b; animation: waveBar 0.7s ease-in-out infinite; }

  /* Sidebar history item */
  .history-item { transition: background 0.15s, transform 0.15s; cursor: pointer; }
  .history-item:hover { background: rgba(255,255,255,0.1); transform: translateX(3px); }
  .history-item.active { background: rgba(255,255,255,0.15); }

  /* Quick topic */
  .quick-topic { transition: color 0.15s; cursor: pointer; }
  .quick-topic:hover { color: #f0fdf4; }

  /* Chip */
  .chip { transition: transform 0.15s, box-shadow 0.15s; cursor: pointer; }
  .chip:hover { transform: scale(1.05); box-shadow: 0 4px 12px rgba(13,99,27,0.15); }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-thumb { background: #bfcaba; border-radius: 10px; }

  /* Image preview */
  .img-preview { max-width: 200px; border-radius: 12px; border: 2px solid rgba(13,99,27,0.2); }

  /* Mic listening */
  .mic-listening { animation: micPulse 1s ease-out infinite !important; background: #dc2626 !important; }

  /* Mobile nav */
  .bottom-nav { display: none; }
  @media (max-width: 768px) { .bottom-nav { display: flex; } }
  @media (max-width: 1024px) { .desktop-nav { display: none !important; } }
  @media (max-width: 768px) { .mob-hamburger { display: block !important; } .sidebar-desktop { display: none !important; } .chat-main { margin-left: 0 !important; } }
`;

// ─── NAVBAR ────────────────────────────────────────────────────────────────
function Navbar({ activePage = "ask-krishi-ai" }) {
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
    { label: "Home",          path: "/dashboard",       key: "home" },
    { label: "AgriTrend",     path: "/agritrend",       key: "agritrend" },
    { label: "Ask Krishi AI", path: "/ask-krishi-ai",   key: "ask-krishi-ai" },
    { label: "Scheme Radar",  path: "/scheme-radar",    key: "scheme-radar" },
    { label: "Crop Tracker",  path: "/crop-tracker",    key: "crop-tracker" },
    { label: "Diagnose",      path: "/diagnose-protect",key: "diagnose" },
    { label: "Earn More",     path: "/earn-more",       key: "earn-more" },
  ];

  const profileLinks = [
    { label: "My Profile",         path: "/my-profile",        icon: "person" },
    { label: "Dashboard",          path: "/dashboard",         icon: "dashboard" },
    { label: "Grow Smart",         path: "/grow-smart",        icon: "eco" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, width: "100%", zIndex: 50,
      background: "rgba(10,26,14,0.82)",
      backdropFilter: "blur(24px)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      boxShadow: "0 4px 40px rgba(0,0,0,0.18)",
    }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", height: 68 }}>
        {/* Logo + desktop nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => navigate("/dashboard")}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(74,222,128,0.15)", border: "1.5px solid rgba(74,222,128,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span className="mat-icon mat-icon-filled" style={{ color: "#4ade80", fontSize: 20 }}>psychiatry</span>
            </div>
            <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 900, fontSize: "1.15rem", color: "#f0fdf4", letterSpacing: "-0.02em" }}>Eco Sentinel</span>
          </div>
          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {navLinks.map(link => (
              <a key={link.key} className={`nav-link${activePage === link.key ? " active" : ""}`} onClick={() => navigate(link.path)}>{link.label}</a>
            ))}
          </div>
        </div>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div ref={dropdownRef} style={{ position: "relative" }}>
            <button
              onClick={() => setDropdownOpen(o => !o)}
              style={{ display: "flex", alignItems: "center", gap: 8, background: dropdownOpen ? "rgba(255,255,255,0.08)" : "transparent", border: "1.5px solid rgba(255,255,255,0.1)", borderRadius: 9999, padding: "6px 14px 6px 6px", cursor: "pointer", transition: "background 0.2s" }}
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
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="mob-hamburger"
            style={{ background: "none", border: "none", cursor: "pointer", color: "#f0fdf4", padding: 4, display: "none" }}
          >
            <span className="mat-icon" style={{ fontSize: 26 }}>{mobileOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div style={{ background: "rgba(10,26,14,0.97)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "12px 16px 20px" }}>
          {navLinks.map(link => (
            <a key={link.key} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", color: "rgba(255,255,255,0.8)", fontFamily: "'Plus Jakarta Sans'", fontSize: "0.85rem", fontWeight: 600, borderRadius: 12, cursor: "pointer" }}
              onClick={() => { navigate(link.path); setMobileOpen(false); }}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── FALLBACK RESPONSES ────────────────────────────────────────────────────
function getFallback(q) {
  const ql = q.toLowerCase();
  if (ql.includes("wheat") || ql.includes("rust"))
    return { reply: "🌾 **Wheat Rust Treatment**\n\nApply **Propiconazole 25% EC** at 200ml/acre. Spray between 6–9 AM for best results. Repeat after 10 days if symptoms persist.\n\n*Note: Check wind direction before spraying.*", suggestions: ["Cost of Propiconazole?", "Prevent rust next season", "Other wheat diseases"] };
  if (ql.includes("soil") || ql.includes("nitrogen"))
    return { reply: "🌱 **Soil Health Update**\n\nNitrogen is low — add **2kg urea/acre** before Thursday. pH 5.2 is too acidic — apply **lime at 25kg/acre** this weekend for best correction.\n\n*Organic option: Use vermicompost at 500kg/acre.*", suggestions: ["Test soil at home", "Organic nitrogen fix", "When to apply lime?"] };
  if (ql.includes("scheme") || ql.includes("kisan"))
    return { reply: "📋 **Your Eligible Schemes**\n\n- **PM-KISAN** — ₹6,000/year (next installment in 22 days)\n- **PMFBY** — Crop insurance coverage active\n- **PM-KUSUM** — Solar pump at 60% subsidy\n\n*Apply via Scheme Radar for instant processing.*", suggestions: ["Apply PM-KISAN now", "PMFBY insurance amount", "PM-KUSUM deadline"] };
  if (ql.includes("mandi") || ql.includes("price"))
    return { reply: "📊 **Mandi Prices — Today**\n\nWheat at **Azamgarh Mandi**: ₹2,180/quintal\nNet after transport: ₹2,060\n\n📈 Signal: **SELL NOW** — prices up 6% this week. Consider holding mustard for 3 more days.", suggestions: ["Compare all mandis", "Mustard prices today", "Best time to sell potatoes"] };
  return { reply: "🤝 I'm here to help with all your farming decisions. Could you tell me more about your crop, location, or specific problem?\n\nI can help with pests, soil health, mandi prices, government schemes, and much more.", suggestions: ["Tell me about my soil", "Check mandi prices", "My scheme eligibility"] };
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
const API_BASE = "http://localhost:3000";
const STORAGE_KEY = "krishiAI_sessions";

const LANGUAGES = [
  { value: "Hindi",    label: "हिन्दी — Hindi" },
  { value: "English",  label: "English" },
  { value: "Marathi",  label: "मराठी — Marathi" },
  { value: "Punjabi",  label: "ਪੰਜਾਬੀ — Punjabi" },
  { value: "Tamil",    label: "தமிழ் — Tamil" },
  { value: "Telugu",   label: "తెలుగు — Telugu" },
  { value: "Bengali",  label: "বাংলা — Bengali" },
  { value: "Gujarati", label: "ગુજરાતી — Gujarati" },
  { value: "Kannada",  label: "ಕನ್ನಡ — Kannada" },
];

const LANG_MAP = { Hindi:"hi-IN", Marathi:"mr-IN", Punjabi:"pa-IN", Tamil:"ta-IN", Telugu:"te-IN", Bengali:"bn-IN", Gujarati:"gu-IN", Kannada:"kn-IN", English:"en-IN" };

const QUICK_TOPICS = [
  { label: "Wheat Pest Control",  query: "How to control wheat rust disease?" },
  { label: "Soil Health Report",  query: "What is my soil health showing?" },
  { label: "Monsoon Urea Dosage", query: "Correct urea dosage during monsoon?" },
  { label: "Government Schemes",  query: "Which government schemes am I eligible for?" },
  { label: "Next Season Crop",    query: "Best crop for next season based on my soil?" },
];

export default function AskKrishiAI() {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [currentId, setCurrentId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState(() => localStorage.getItem("cropwise_language") || "Hindi");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [image, setImage] = useState(null);      // base64 string
  const [imagePreview, setImagePreview] = useState(null);
  const [sessionTitle, setSessionTitle] = useState("New Consultation");
  const chatRef = useRef(null);
  const recogRef = useRef(null);
  const fileInputRef = useRef(null);

  // Load sessions on mount
  useEffect(() => {
    let loaded = [];
    try { const d = localStorage.getItem(STORAGE_KEY); if (d) loaded = JSON.parse(d); } catch {}
    setSessions(loaded);
    startNewSession(loaded);
    // eslint-disable-next-line
  }, []);

  function saveSessions(sArr) {
    setSessions(sArr);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(sArr.slice(0, 20))); } catch {}
  }

  function startNewSession(existingSessions) {
    const id = "s_" + Date.now();
    const newSession = { id, title: "New Consultation", messages: [], createdAt: new Date().toISOString() };
    const updated = [newSession, ...(existingSessions || sessions)];
    saveSessions(updated);
    setCurrentId(id);
    setMessages([]);
    setSessionTitle("New Consultation");
  }

  function loadSession(id) {
    const s = sessions.find(x => x.id === id);
    if (!s) return;
    setCurrentId(id);
    setMessages(s.messages || []);
    setSessionTitle(s.title || "Consultation");
  }

  function updateSessionMessages(id, msgs, title) {
    setSessions(prev => {
      const updated = prev.map(s => s.id === id ? { ...s, messages: msgs, title: title || s.title, updatedAt: new Date().toISOString() } : s);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated.slice(0, 20))); } catch {}
      return updated;
    });
  }

  function clearHistory() {
    if (!confirm("Clear all chat history?")) return;
    localStorage.removeItem(STORAGE_KEY);
    setSessions([]);
    startNewSession([]);
  }

  function changeLanguage(lang) {
    setLanguage(lang);
    localStorage.setItem("krishiAI_language", lang);
    localStorage.setItem("cropwise_language", lang);
  }

  // Scroll to bottom
  useEffect(() => {
    if (chatRef.current) setTimeout(() => chatRef.current.scrollTop = chatRef.current.scrollHeight, 50);
  }, [messages, isLoading]);

  async function sendMessage(textOverride) {
    const txt = textOverride || input.trim();
    if (!txt && !image) return;
    if (isLoading) return;

    const finalText = txt || "Please analyze this crop image";
    setInput("");
    const imgData = image;
    setImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";

    const userMsg = { role: "user", content: finalText, image: imgData, ts: new Date().toISOString() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);

    // Set title from first message
    let title = sessionTitle;
    if (messages.filter(m => m.role === "user").length === 0) {
      title = finalText.length > 35 ? finalText.substring(0, 35) + "..." : finalText;
      setSessionTitle(title);
    }

    setIsLoading(true);
    let aiReply = "";
    let suggestions = [];

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: finalText, language }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      aiReply = data.response || data.reply || data.message || "Sorry, please try again.";
    } catch {
      const fb = getFallback(finalText);
      aiReply = fb.reply;
      suggestions = fb.suggestions;
    }

    const aiMsg = { role: "assistant", content: aiReply, suggestions, ts: new Date().toISOString() };
    const finalMessages = [...newMessages, aiMsg];
    setMessages(finalMessages);
    setIsLoading(false);
    updateSessionMessages(currentId, finalMessages, title);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  function handleImageSelect(e) {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = ev => {
      const b64 = ev.target.result.split(",")[1];
      setImage(b64);
      setImagePreview(ev.target.result);
    };
    r.readAsDataURL(f);
  }

  function toggleVoice() {
    isListening ? stopVoice() : startVoice();
  }

  function startVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Speech Recognition not supported. Use Chrome or Edge."); return; }
    setIsListening(true);
    const r = new SR();
    r.lang = LANG_MAP[language] || "en-IN";
    r.continuous = false;
    r.interimResults = false;
    r.onresult = e => { const t = e.results[0][0].transcript; setInput(t); stopVoice(); sendMessage(t); };
    r.onerror = e => { if (e.error === "not-allowed") alert("Microphone permission denied."); stopVoice(); };
    r.onend = () => stopVoice();
    try { r.start(); recogRef.current = r; } catch { stopVoice(); }
  }

  function stopVoice() {
    setIsListening(false);
    if (recogRef.current) { try { recogRef.current.stop(); } catch {} }
  }

  const userCount = messages.filter(m => m.role === "user").length;

  return (
    <>
      <style>{GLOBAL_STYLES}</style>

      {/* Background blobs — same as dashboard */}
      <div style={{ position: "fixed", top: "-5%", right: "-5%", width: "35vw", height: "35vw", background: "rgba(13,99,27,0.04)", borderRadius: "50%", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "10%", left: "-8%", width: "30vw", height: "30vw", background: "rgba(144,76,39,0.04)", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }} />

      <Navbar activePage="ask-krishi-ai" />

      <div className="grid-bg" style={{ display: "flex", height: "100vh", paddingTop: 68, position: "relative", zIndex: 10 }}>

        {/* ── SIDEBAR ── */}
        <aside
          className="sidebar-desktop"
          style={{
            width: 272,
            flexShrink: 0,
            background: "linear-gradient(180deg, #062f11 0%, #031e0b 100%)",
            display: "flex",
            flexDirection: "column",
            height: "calc(100vh - 68px)",
            position: "sticky",
            top: 68,
            overflowY: "auto",
            fontFamily: "'Be Vietnam Pro', sans-serif",
            fontSize: "0.875rem",
            color: "#d1fae5",
          }}
        >
          {/* Brand */}
          <div style={{ padding: "24px 20px 16px", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: 14, background: "#0d631b", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 16px rgba(13,99,27,0.4)" }}>
              <span className="mat-icon mat-icon-filled" style={{ color: "#fff", fontSize: 22 }}>psychology</span>
            </div>
            <div>
              <p style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, color: "#fff", fontSize: "0.95rem" }}>Krishi Assistant</p>
              <p style={{ fontSize: "0.68rem", color: "rgba(163,246,156,0.6)", fontWeight: 500 }}>Powered by AI</p>
            </div>
          </div>

          {/* New Consultation */}
          <div style={{ padding: "0 16px 16px" }}>
            <button
              onClick={() => startNewSession()}
              style={{
                width: "100%", background: "#0d631b", color: "#fff", borderRadius: 9999,
                padding: "11px 20px", fontFamily: "'Plus Jakarta Sans'", fontWeight: 700,
                fontSize: "0.8rem", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                boxShadow: "0 4px 20px rgba(13,99,27,0.4)", transition: "filter 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.filter = "brightness(1.15)"}
              onMouseLeave={e => e.currentTarget.style.filter = "brightness(1)"}
            >
              <span className="mat-icon" style={{ fontSize: 18 }}>add</span>
              New Consultation
            </button>
          </div>

          {/* Language Select */}
          <div style={{ padding: "0 16px 16px" }}>
            <select
              value={language}
              onChange={e => changeLanguage(e.target.value)}
              style={{
                width: "100%", background: "rgba(255,255,255,0.07)", color: "#d1fae5",
                border: "1px solid rgba(74,222,128,0.2)", borderRadius: 9999,
                padding: "10px 16px", fontSize: "0.75rem", fontWeight: 700,
                fontFamily: "'Plus Jakarta Sans'", outline: "none", cursor: "pointer",
              }}
            >
              {LANGUAGES.map(l => <option key={l.value} value={l.value} style={{ background: "#062f11" }}>{l.label}</option>)}
            </select>
          </div>

          {/* Sessions */}
          <div style={{ flex: 1, overflowY: "auto", padding: "0 8px" }}>
            <p style={{ padding: "0 12px", fontSize: "0.6rem", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700, color: "rgba(163,246,156,0.35)", marginBottom: 8 }}>Sessions</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {sessions.slice(0, 12).map(s => (
                <div
                  key={s.id}
                  className={`history-item${s.id === currentId ? " active" : ""}`}
                  onClick={() => loadSession(s.id)}
                  style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 12 }}
                >
                  <span className="mat-icon mat-icon-filled" style={{ color: "rgba(74,222,128,0.6)", fontSize: 16, flexShrink: 0 }}>chat</span>
                  <span style={{ fontSize: "0.75rem", color: "rgba(209,250,229,0.8)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.title || "New Consultation"}</span>
                  {s.id === currentId && <span style={{ width: 6, height: 6, background: "#4ade80", borderRadius: "50%", flexShrink: 0 }} />}
                </div>
              ))}
            </div>

            {/* Quick Topics */}
            <p style={{ padding: "16px 12px 8px", fontSize: "0.6rem", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700, color: "rgba(163,246,156,0.25)" }}>Quick Topics</p>
            <div style={{ padding: "0 8px", display: "flex", flexDirection: "column", gap: 10 }}>
              {QUICK_TOPICS.map((t, i) => (
                <div
                  key={i}
                  className="quick-topic"
                  onClick={() => sendMessage(t.query)}
                  style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.75rem", color: "rgba(209,250,229,0.65)", fontWeight: 500 }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: i % 3 === 0 ? "#0d631b" : i % 3 === 1 ? "#f8bd2a" : "#904c27", flexShrink: 0 }} />
                  {t.label}
                </div>
              ))}
            </div>
          </div>

          {/* Footer actions */}
          <div style={{ padding: "12px 8px 24px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 9999, color: "rgba(209,250,229,0.65)", cursor: "pointer", transition: "background 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <span className="mat-icon" style={{ fontSize: 18 }}>settings</span>
              <span style={{ fontSize: "0.8rem", fontWeight: 600 }}>Settings</span>
            </div>
            <div
              onClick={clearHistory}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 9999, color: "rgba(252,165,165,0.7)", cursor: "pointer", transition: "background 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(220,38,38,0.1)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <span className="mat-icon" style={{ fontSize: 18 }}>delete_sweep</span>
              <span style={{ fontSize: "0.8rem", fontWeight: 600 }}>Clear History</span>
            </div>
          </div>
        </aside>

        {/* ── CHAT MAIN ── */}
        <main
          className="chat-main"
          style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, height: "calc(100vh - 68px)", overflow: "hidden" }}
        >
          {/* Chat header */}
          <div style={{
            padding: "12px 24px", borderBottom: "1px solid rgba(13,99,27,0.1)",
            background: "rgba(247,249,247,0.85)", backdropFilter: "blur(20px)",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexShrink: 0,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 8, height: 8, background: "#0d631b", borderRadius: "50%", display: "inline-block", animation: "blink 1.4s ease-in-out infinite" }} />
              <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: "0.95rem", color: "#1c1c17" }}>{sessionTitle}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {/* Voice wave indicator */}
              {isListening && (
                <div style={{ display: "flex", alignItems: "center", gap: 2, height: 20 }}>
                  {[0, 0.1, 0.2, 0.15, 0.05].map((delay, i) => (
                    <div key={i} className="wave-bar" style={{ animationDelay: `${delay}s` }} />
                  ))}
                </div>
              )}
              <span style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.75rem", color: "#707a6c", fontWeight: 600 }}>
                {userCount} message{userCount !== 1 ? "s" : ""}
              </span>
            </div>
          </div>

          {/* Messages area */}
          <div ref={chatRef} style={{ flex: 1, overflowY: "auto", padding: "24px 24px 0" }}>

            {/* Welcome message */}
            {messages.length === 0 && (
              <div className="fade-up" style={{ display: "flex", gap: 12, maxWidth: 720, marginBottom: 24 }}>
                <div style={{ width: 38, height: 38, borderRadius: 12, background: "#0d631b", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 16px rgba(13,99,27,0.3)", marginTop: 4 }}>
                  <span className="mat-icon mat-icon-filled" style={{ color: "#fff", fontSize: 20 }}>psychology</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ background: "#fff", border: "1.5px solid #e8ede8", padding: "20px 22px", borderRadius: "0 18px 18px 18px", boxShadow: "0 2px 12px rgba(13,99,27,0.06)", marginBottom: 12 }}>
                    <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.875rem", color: "#1c1c17", lineHeight: 1.7, fontWeight: 500 }}>
                      🌱 <strong>Namaste!</strong> I am Krishi AI — your personal agricultural assistant.<br /><br />
                      Ask me anything about crops, soil, pests, government schemes, or mandi prices — in any language!
                    </p>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {[
                      { label: "Wheat pests",    query: "What pests should I watch for in wheat this season?" },
                      { label: "Soil health",    query: "Check my soil health" },
                      { label: "My schemes",     query: "Which government schemes am I eligible for?" },
                      { label: "Mandi prices",   query: "What is the mandi price for wheat today?" },
                    ].map(chip => (
                      <span
                        key={chip.label}
                        className="chip"
                        onClick={() => sendMessage(chip.query)}
                        style={{
                          padding: "7px 14px", background: "rgba(13,99,27,0.07)",
                          border: "1.5px solid rgba(13,99,27,0.15)", borderRadius: 9999,
                          fontSize: "0.75rem", fontWeight: 700,
                          fontFamily: "'Plus Jakarta Sans'", color: "#0d631b",
                        }}
                      >
                        {chip.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Render messages */}
            {messages.map((msg, idx) => (
              msg.role === "user" ? (
                <div key={idx} className="msg-in" style={{ display: "flex", gap: 12, maxWidth: 720, marginLeft: "auto", flexDirection: "row-reverse", marginBottom: 20 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 12, background: "#904c27", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 4 }}>
                    <span className="mat-icon" style={{ color: "#fff", fontSize: 20 }}>person</span>
                  </div>
                  <div>
                    {msg.image && (
                      <img src={`data:image/jpeg;base64,${msg.image}`} className="img-preview" alt="crop" style={{ marginBottom: 8, display: "block", marginLeft: "auto" }} />
                    )}
                    <div style={{ background: "rgba(13,99,27,0.08)", border: "1.5px solid rgba(13,99,27,0.15)", padding: "14px 18px", borderRadius: "18px 0 18px 18px", boxShadow: "0 2px 12px rgba(13,99,27,0.06)" }}>
                      <p style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.875rem", color: "#1c1c17", fontWeight: 600, lineHeight: 1.6 }}>{msg.content}</p>
                    </div>
                    <p style={{ fontSize: "0.65rem", color: "#707a6c", textAlign: "right", marginTop: 4, fontFamily: "'Be Vietnam Pro'" }}>
                      {new Date(msg.ts).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </div>
              ) : (
                <div key={idx} className="msg-in" style={{ display: "flex", gap: 12, maxWidth: 720, marginBottom: 24 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 12, background: "#0d631b", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 16px rgba(13,99,27,0.3)", marginTop: 4 }}>
                    <span className="mat-icon mat-icon-filled" style={{ color: "#fff", fontSize: 20 }}>psychology</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ background: "#fff", border: "1.5px solid #e8ede8", padding: "18px 20px", borderRadius: "0 18px 18px 18px", boxShadow: "0 2px 12px rgba(13,99,27,0.06)", marginBottom: 8 }}>
                      <p
                        style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.875rem", color: "#1c1c17", lineHeight: 1.75, fontWeight: 400 }}
                        dangerouslySetInnerHTML={{
                          __html: msg.content
                            .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
                            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                            .replace(/\*(.*?)\*/g, "<em>$1</em>")
                            .replace(/\n/g, "<br>")
                        }}
                      />
                    </div>
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                        {msg.suggestions.map(s => (
                          <span
                            key={s}
                            className="chip"
                            onClick={() => sendMessage(s)}
                            style={{
                              padding: "6px 14px", background: "#fff",
                              border: "1.5px solid #e8ede8", borderRadius: 9999,
                              fontSize: "0.72rem", fontWeight: 700,
                              fontFamily: "'Plus Jakarta Sans'", color: "#40493d",
                              cursor: "pointer",
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                    <p style={{ fontSize: "0.65rem", color: "#707a6c", fontFamily: "'Be Vietnam Pro'" }}>
                      {new Date(msg.ts).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })} · Krishi AI
                    </p>
                  </div>
                </div>
              )
            ))}

            {/* Typing indicator */}
            {isLoading && (
              <div className="msg-in" style={{ display: "flex", gap: 12, maxWidth: 720, marginBottom: 24 }}>
                <div style={{ width: 38, height: 38, borderRadius: 12, background: "#0d631b", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 16px rgba(13,99,27,0.3)" }}>
                  <span className="mat-icon mat-icon-filled" style={{ color: "#fff", fontSize: 20 }}>psychology</span>
                </div>
                <div style={{ background: "#fff", border: "1.5px solid #e8ede8", padding: "16px 20px", borderRadius: "0 18px 18px 18px", boxShadow: "0 2px 12px rgba(13,99,27,0.06)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    {[0, 0.2, 0.4].map(d => (
                      <div key={d} className="typing-dot" style={{ animationDelay: `${d}s` }} />
                    ))}
                    <span style={{ fontSize: "0.75rem", color: "#707a6c", marginLeft: 6, fontFamily: "'Be Vietnam Pro'" }}>Krishi AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}

            <div style={{ height: 16 }} />
          </div>

          {/* ── INPUT AREA ── */}
          <div style={{
            padding: "16px 24px 24px",
            background: "linear-gradient(to top, #f7f9f7 85%, transparent)",
            flexShrink: 0,
          }}>
            {/* Image preview */}
            {imagePreview && (
              <div style={{ marginBottom: 12, paddingLeft: 4 }}>
                <div style={{ position: "relative", display: "inline-block" }}>
                  <img src={imagePreview} className="img-preview" alt="Crop photo" />
                  <button
                    onClick={() => { setImage(null); setImagePreview(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                    style={{ position: "absolute", top: -8, right: -8, width: 24, height: 24, background: "#ba1a1a", border: "none", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#fff" }}
                  >
                    <span className="mat-icon" style={{ fontSize: 14 }}>close</span>
                  </button>
                </div>
                <p style={{ fontSize: "0.7rem", color: "#707a6c", marginTop: 4, marginLeft: 4, fontFamily: "'Be Vietnam Pro'" }}>Photo attached — Krishi AI will diagnose it</p>
              </div>
            )}

            <div style={{ maxWidth: 760, margin: "0 auto", position: "relative" }}>
              <div style={{
                background: "rgba(252,249,241,0.85)",
                backdropFilter: "blur(20px)",
                borderRadius: 9999,
                padding: "6px 6px 6px 20px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                boxShadow: "0 8px 32px rgba(28,28,23,0.08)",
                border: "1.5px solid rgba(255,255,255,0.8)",
              }}>
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about crops, pests, soil, schemes..."
                  disabled={isLoading}
                  style={{
                    flex: 1, background: "transparent", border: "none", outline: "none",
                    fontFamily: "'Be Vietnam Pro'", fontSize: "0.875rem", fontWeight: 500,
                    color: "#1c1c17", padding: "10px 0",
                  }}
                />

                {/* Camera */}
                <label style={{ width: 42, height: 42, display: "flex", alignItems: "center", justifyContent: "center", background: "#ebe8e0", borderRadius: "50%", cursor: "pointer", flexShrink: 0, transition: "background 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#e5e2da"}
                  onMouseLeave={e => e.currentTarget.style.background = "#ebe8e0"}
                >
                  <span className="mat-icon" style={{ color: "#0d631b", fontSize: 20 }}>photo_camera</span>
                  <input ref={fileInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleImageSelect} />
                </label>

                {/* Send */}
                <button
                  onClick={() => sendMessage()}
                  disabled={isLoading}
                  style={{
                    width: 42, height: 42, background: isLoading ? "#e8ede8" : "#ebe8e0",
                    border: "none", borderRadius: "50%", cursor: isLoading ? "default" : "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                    transition: "all 0.2s", color: "#0d631b",
                  }}
                  onMouseEnter={e => { if (!isLoading) { e.currentTarget.style.background = "#0d631b"; e.currentTarget.style.color = "#fff"; e.currentTarget.querySelector(".mat-icon").style.color = "#fff"; } }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#ebe8e0"; e.currentTarget.style.color = "#0d631b"; const ic = e.currentTarget.querySelector(".mat-icon"); if (ic) ic.style.color = "#0d631b"; }}
                >
                  <span className="mat-icon" style={{ fontSize: 20 }}>send</span>
                </button>

                {/* Mic */}
                <button
                  onClick={toggleVoice}
                  className={isListening ? "mic-listening" : ""}
                  style={{
                    width: 48, height: 48, borderRadius: "50%", border: "none",
                    background: isListening ? "#dc2626" : "linear-gradient(135deg, #0d631b, #1b6d24)",
                    color: "#fff", cursor: "pointer", flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 0 20px rgba(13,99,27,0.3)",
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={e => { if (!isListening) e.currentTarget.style.transform = "scale(1.08)"; }}
                  onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                >
                  <span className="mat-icon mat-icon-filled" style={{ fontSize: 20 }}>{isListening ? "mic_off" : "mic"}</span>
                </button>
              </div>

              {/* Hint */}
              <p style={{ textAlign: "center", fontSize: "0.65rem", color: "rgba(112,122,108,0.6)", marginTop: 10, fontFamily: "'Be Vietnam Pro'", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>
                Krishi AI · Speak in Hindi, Marathi, Punjabi or English · Advice is for guidance only
              </p>
            </div>
          </div>
        </main>
      </div>

      {/* ── MOBILE BOTTOM NAV ── */}
      <nav className="bottom-nav" style={{
        position: "fixed", bottom: 0, left: 0, width: "100%", zIndex: 50,
        justifyContent: "space-around", alignItems: "center",
        padding: "10px 8px 18px",
        background: "rgba(247,249,247,0.92)", backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(13,99,27,0.1)", borderRadius: "24px 24px 0 0",
        boxShadow: "0 -4px 40px rgba(13,99,27,0.08)",
      }}>
        {[
          { icon: "home",        label: "Home",    path: "/dashboard" },
          { icon: "trending_up", label: "Trends",  path: "/agritrend" },
          { icon: "psychology",  label: "AI Help", path: "/ask-krishi-ai", active: true },
          { icon: "policy",      label: "Schemes", path: "/scheme-radar" },
          { icon: "grass",       label: "Crops",   path: "/crop-tracker" },
        ].map(item => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
              background: item.active ? "#0d631b" : "transparent",
              border: "none", borderRadius: 14, padding: item.active ? "8px 16px" : "8px 10px",
              cursor: "pointer",
            }}
          >
            <span className="mat-icon mat-icon-filled" style={{ fontSize: 22, color: item.active ? "#fff" : "#707a6c" }}>{item.icon}</span>
            <span style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.6rem", fontWeight: 700, color: item.active ? "#fff" : "#707a6c" }}>{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}