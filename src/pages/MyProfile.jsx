import { useState, useEffect, useRef } from "react";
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
        .nav-lnk{position:relative;font-family:'Plus Jakarta Sans',sans-serif;font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:rgba(255,255,255,.55);text-decoration:none;padding:6px 2px;transition:color .2s;cursor:pointer;background:none;border:none;}
        .nav-lnk::after{content:'';position:absolute;bottom:-2px;left:0;width:0;height:2px;background:#4ade80;border-radius:2px;transition:width .25s cubic-bezier(.22,1,.36,1);}
        .nav-lnk:hover{color:rgba(255,255,255,.9);}
        .nav-lnk:hover::after,.nav-lnk.active::after{width:100%;}
        .nav-lnk.active{color:#4ade80;}
        .dd-menu{position:absolute;top:calc(100% + 14px);right:0;width:230px;background:rgba(10,26,14,.97);backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:8px;box-shadow:0 28px 64px rgba(0,0,0,.35);z-index:200;animation:ddIn .22s cubic-bezier(.22,1,.36,1) both;}
        @keyframes ddIn{from{opacity:0;transform:translateY(-10px) scale(.97)}to{opacity:1;transform:none}}
        .d-item{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:12px;color:rgba(255,255,255,.8);font-family:'Plus Jakarta Sans',sans-serif;font-size:.8rem;font-weight:600;cursor:pointer;transition:background .15s;border:none;background:none;width:100%;text-align:left;}
        .d-item:hover{background:rgba(255,255,255,.08);color:#fff;}
        .d-item.danger{color:#fca5a5;}
        .d-item.danger:hover{background:rgba(220,38,38,.15);}
        .d-divider{height:1px;background:rgba(255,255,255,.07);margin:6px 0;}
        @media(max-width:1024px){.desk-nav{display:none!important;}}
        @media(min-width:769px){.hamburger-btn{display:none!important;}}
        @keyframes mobSlide{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
        .mob-anim{animation:mobSlide .2s ease both;}
      `}</style>
      <nav style={{position:"fixed",top:0,width:"100%",zIndex:50,background:"rgba(10,26,14,0.82)",backdropFilter:"blur(24px)",borderBottom:"1px solid rgba(255,255,255,0.06)",boxShadow:"0 4px 40px rgba(0,0,0,0.18)"}}>
        <div style={{maxWidth:1400,margin:"0 auto",padding:"0 1.5rem",display:"flex",justifyContent:"space-between",alignItems:"center",height:68}}>
          <div style={{display:"flex",alignItems:"center",gap:32}}>
            <div style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}} onClick={()=>navigate("/dashboard")}>
              <div style={{width:36,height:36,borderRadius:"50%",background:"rgba(74,222,128,0.15)",border:"1.5px solid rgba(74,222,128,0.3)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span className="mi mif" style={{color:"#4ade80",fontSize:20}}>psychiatry</span>
              </div>
              <span style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"1.15rem",color:"#f0fdf4",letterSpacing:"-0.02em"}}>Eco Sentinel</span>
            </div>
            <div className="desk-nav" style={{display:"flex",alignItems:"center",gap:28}}>
              {navLinks.map(l=>(
                <button key={l.path} className={`nav-lnk${activePage===l.label?" active":""}`} onClick={()=>navigate(l.path)}>{l.label}</button>
              ))}
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div ref={dropdownRef} style={{position:"relative"}}>
              <button onClick={()=>setDropdownOpen(o=>!o)} style={{display:"flex",alignItems:"center",gap:8,background:dropdownOpen?"rgba(255,255,255,0.08)":"transparent",border:"1.5px solid rgba(255,255,255,0.1)",borderRadius:9999,padding:"6px 14px 6px 6px",cursor:"pointer"}}>
                <div style={{width:32,height:32,borderRadius:"50%",overflow:"hidden",border:"2px solid rgba(74,222,128,0.5)"}}>
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjW7_RaBuCr70VKb-nSP101t_e90tEygLJ2rlSBpK7DMrhQWC0lRceQwKIR8g4IAwOuy8G-42Gw_r6IojlTtFjyHvMO8_zQ1jxC9rHgkTyF5rjT7uhs2BX3GIsXMIwR9eQFQ6KoYXbwcv-OTF-gP0YVH_mUbBGZjKZm5SWDGF-76ic4j_e4Efo8X9G_4CY0E8Wx7Xov-xz08RrV83Cvq19f3NU_vKR5Wke4sOpaRbNUKH2v7gzFED4J-rGKp1J2rusg-xRqOvjKmg" alt="Farmer" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                </div>
                <span style={{fontFamily:"'Plus Jakarta Sans'",fontSize:"0.78rem",fontWeight:700,color:"rgba(255,255,255,0.85)"}}>Ramesh Kumar</span>
                <span className="mi" style={{color:"rgba(255,255,255,0.5)",fontSize:16,display:"inline-block",transform:dropdownOpen?"rotate(180deg)":"none",transition:"transform .2s"}}>expand_more</span>
              </button>
              {dropdownOpen&&(
                <div className="dd-menu">
                  <div style={{padding:"8px 14px 10px"}}>
                    <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,color:"#fff",fontSize:".875rem"}}>Ramesh Kumar Singh</p>
                    <p style={{fontFamily:"'Be Vietnam Pro'",color:"#4ade80",fontSize:".7rem",marginTop:2}}>KP-2026-UP-AZM-00847</p>
                  </div>
                  <div className="d-divider"/>
                  {profileLinks.map(l=>(
                    <button key={l.path} className="d-item" onClick={()=>{navigate(l.path);setDropdownOpen(false);}}>
                      <span className="mi mif" style={{color:"#4ade80",fontSize:16}}>{l.icon}</span>{l.label}
                    </button>
                  ))}
                  <div className="d-divider"/>
                  <button className="d-item danger" onClick={()=>navigate("/")}>
                    <span className="mi" style={{color:"#fca5a5",fontSize:16}}>logout</span>Sign Out
                  </button>
                </div>
              )}
            </div>
            <button className="hamburger-btn" onClick={()=>setMobileOpen(o=>!o)} style={{background:"none",border:"none",cursor:"pointer",color:"#f0fdf4",padding:4}}>
              <span className="mi" style={{fontSize:26}}>{mobileOpen?"close":"menu"}</span>
            </button>
          </div>
        </div>
        {mobileOpen&&(
          <div className="mob-anim" style={{background:"rgba(10,26,14,0.97)",borderTop:"1px solid rgba(255,255,255,0.07)",padding:"12px 16px 20px"}}>
            {[...navLinks,...profileLinks].map(l=>(
              <button key={l.path} onClick={()=>{navigate(l.path);setMobileOpen(false);}} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 16px",color:"rgba(255,255,255,0.8)",fontFamily:"'Plus Jakarta Sans'",fontSize:".85rem",fontWeight:600,borderRadius:12,background:"none",border:"none",cursor:"pointer",width:"100%",textAlign:"left"}}>
                <span className="mi mif" style={{color:"#4ade80",fontSize:18}}>{l.icon}</span>{l.label}
              </button>
            ))}
            <div className="d-divider"/>
            <button onClick={()=>navigate("/")} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 16px",color:"#fca5a5",fontFamily:"'Plus Jakarta Sans'",fontSize:".85rem",fontWeight:600,borderRadius:12,background:"none",border:"none",cursor:"pointer",width:"100%",textAlign:"left"}}>
              <span className="mi" style={{fontSize:18,color:"#fca5a5"}}>logout</span>Sign Out
            </button>
          </div>
        )}
      </nav>
    </>
  );
}

// ── DATA ───────────────────────────────────────────────────────────────────
const SCORE_COMPONENTS = [
  { label:"Advisory Compliance",    value:95,  color:"#0d631b" },
  { label:"Weekly Checkups",        value:88,  color:"#0d631b" },
  { label:"Scheme Compliance",      value:92,  color:"#0d631b" },
  { label:"Sustainable Practices",  value:78,  color:"#f8bd2a" },
  { label:"Repayment History",      value:100, color:"#0d631b", icon:"security" },
];

const BADGES = [
  { name:"Early Adopter",   icon:"rocket_launch",         status:"verified",  delay:0.1 },
  { name:"Disease Fighter", icon:"health_and_safety",     status:"verified",  delay:0.15 },
  { name:"Zero Burn Hero",  icon:"eco",                   status:"verified",  delay:0.2 },
  { name:"Carbon Champion", icon:"compost",               status:"progress",  delay:0.25 },
  { name:"Drone Pioneer",   icon:"precision_manufacturing",status:"locked",   delay:0.3 },
  { name:"Land Lord",       icon:"landscape",             status:"locked",    delay:0.35 },
];

const TIMELINE = [
  { date:"Nov 2025", label:"Current Status", color:"#0d631b", title:"Maximum Trust Achieved",            desc:"Achieved top 2% trust score in Azamgarh district. Eligibility for new carbon credit program unlocked.", income:null },
  { date:"Aug 2025", label:"Governance",     color:"#0d631b", title:"Zero Stubble Burning Verified",     desc:"Satellite validation confirmed 100% soil-mix strategy. Bonus trust points (+45) added to sustainability pillar.", income:"₹840 carbon coins earned" },
  { date:"Jan 2025", label:"Finance",        color:"#0d631b", title:"First Collateral-Free Loan Approved",desc:"Trust Score crossed 800. SBI approved ₹1,20,000 Kisan Credit Card without any land collateral.", income:"₹1,20,000 credit approved" },
  { date:"Feb 2025", label:"Crisis Alert",   color:"#6e5100", title:"Yellow Rust Detection",             desc:"Identified wheat fungus early via AI scan. Compliance with Rescue Advisory saved 92% of yield.", income:"₹28,000 loss avoided" },
  { date:"Mar 2024", label:"Genesis",        color:"#707a6c", title:"Joined Eco Sentinel",               desc:"Initial profile verification and soil mapping completed for 6.2 acres in Khanpur village.", income:null },
];

// ── ANIMATED SCORE RING ────────────────────────────────────────────────────
function ScoreRing({ score = 847, size = 220 }) {
  const [displayScore, setDisplayScore] = useState(0);
  const [offset, setOffset] = useState(628);
  const circumference = 628;

  useEffect(() => {
    const targetOffset = circumference - (score / 1000) * circumference;
    const timer = setTimeout(() => {
      setOffset(targetOffset);
      let current = 0;
      const step = score / 80;
      const interval = setInterval(() => {
        current = Math.min(current + step, score);
        setDisplayScore(Math.round(current));
        if (current >= score) clearInterval(interval);
      }, 18);
      return () => clearInterval(interval);
    }, 400);
    return () => clearTimeout(timer);
  }, [score]);

  const label = score >= 800 ? "Excellent" : score >= 650 ? "Good" : score >= 500 ? "Average" : "Building";

  return (
    <div style={{position:"relative",width:size,height:size,flexShrink:0}}>
      <svg style={{width:"100%",height:"100%",transform:"rotate(-90deg)"}} viewBox="0 0 224 224">
        <circle cx="112" cy="112" fill="transparent" r="100" stroke="#e5e2da" strokeWidth="16"/>
        <circle cx="112" cy="112" fill="transparent" r="100"
          stroke="#0d631b" strokeDasharray="628" strokeDashoffset={offset}
          strokeWidth="16" strokeLinecap="round"
          style={{transition:"stroke-dashoffset 1.8s cubic-bezier(.22,1,.36,1)"}}/>
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
        <span style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"2.8rem",color:"#1c1c17",lineHeight:1}}>{displayScore}</span>
        <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".75rem",fontWeight:600,color:"#707a6c"}}>/ 1000</span>
        <span style={{background:"rgba(13,99,27,.1)",color:"#0d631b",fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".12em",padding:"4px 12px",borderRadius:9999,marginTop:8}}>{label}</span>
      </div>
    </div>
  );
}

// ── SCORE BAR ──────────────────────────────────────────────────────────────
function ScoreBar({ label, value, color, icon }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(()=>setWidth(value), 600); return ()=>clearTimeout(t); }, [value]);
  return (
    <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:14,padding:"12px 16px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          {icon&&<span className="mi mif" style={{color:"#0d631b",fontSize:16}}>{icon}</span>}
          <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".82rem",fontWeight:500,color:"#40493d"}}>{label}</span>
        </div>
        <span style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".85rem",color:value>=90?"#0d631b":value>=75?"#6e5100":"#707a6c"}}>{value}%</span>
      </div>
      <div style={{height:6,background:"#e8ede8",borderRadius:4,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${width}%`,background:color,borderRadius:4,transition:"width 1.2s cubic-bezier(.22,1,.36,1)"}}/>
      </div>
    </div>
  );
}

// ── BADGE CARD ─────────────────────────────────────────────────────────────
function BadgeCard({ badge, delay }) {
  const isLocked   = badge.status === "locked";
  const isProgress = badge.status === "progress";
  const bg         = isLocked ? "#f1eee6" : isProgress ? "rgba(248,189,42,.08)" : "rgba(13,99,27,.06)";
  const border     = isLocked ? "#e8ede8" : isProgress ? "rgba(248,189,42,.3)" : "rgba(13,99,27,.15)";
  const iconBg     = isLocked ? "#bfcaba" : isProgress ? "#f8bd2a" : "#0d631b";
  const statusColor= isLocked ? "#707a6c" : isProgress ? "#6e5100" : "#0d631b";
  const statusText = isLocked ? "Locked" : isProgress ? "In Progress" : "Verified";

  return (
    <div style={{background:bg,border:`1.5px solid ${border}`,borderRadius:20,padding:"20px 14px",display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",gap:12,transition:"transform .2s,box-shadow .2s",opacity:isLocked?.45:1,animation:`badgePop .5s cubic-bezier(.34,1.56,.64,1) ${delay}s both`,cursor:isLocked?"default":"pointer"}}
      onMouseEnter={e=>{if(!isLocked){e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 12px 28px rgba(13,99,27,.15)";}}}
      onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none";}}>
      <div style={{width:56,height:56,background:iconBg,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <span className="mi mif" style={{color:"#fff",fontSize:26}}>{badge.icon}</span>
      </div>
      <div>
        <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".85rem",color:"#1c1c17",marginBottom:4}}>{badge.name}</p>
        <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:statusColor}}>{statusText}</p>
      </div>
    </div>
  );
}

// ── TIMELINE ITEM ──────────────────────────────────────────────────────────
function TimelineItem({ item, index }) {
  return (
    <div style={{display:"grid",gridTemplateColumns:"100px 1fr",gap:20,position:"relative",animation:`slideRight .45s cubic-bezier(.22,1,.36,1) ${index*.08}s both`}}>
      {/* Date */}
      <div style={{textAlign:"right",paddingTop:4}}>
        <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:".78rem",color:item.color,textTransform:"uppercase",letterSpacing:".1em"}}>{item.date}</p>
        <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".72rem",color:"#707a6c"}}>{item.label}</p>
      </div>
      {/* Dot */}
      <div style={{position:"relative"}}>
        <div style={{position:"absolute",left:-28,top:6,width:14,height:14,background:item.color,borderRadius:"50%",border:"3px solid #f7f9f7",boxShadow:`0 0 0 3px ${item.color}30`}}/>
        {/* Card */}
        <div style={{background:"#fff",border:`1.5px solid #e8ede8`,borderBottom:`4px solid ${item.color}40`,borderRadius:18,padding:"20px 24px",transition:"background .2s"}}
          onMouseEnter={e=>e.currentTarget.style.background="#f0fdf4"} onMouseLeave={e=>e.currentTarget.style.background="#fff"}>
          <h4 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1rem",color:"#1c1c17",marginBottom:6}}>{item.title}</h4>
          <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".85rem",color:"#40493d",lineHeight:1.6}}>{item.desc}</p>
          {item.income&&(
            <p style={{marginTop:10,fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".82rem",color:"#0d631b",display:"flex",alignItems:"center",gap:6}}>
              <span className="mi mif" style={{fontSize:16}}>payments</span>{item.income}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ── MAIN PAGE ──────────────────────────────────────────────────────────────
export default function MyProfile() {
  const navigate = useNavigate();
  const [reportOpen, setReportOpen]   = useState(false);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportText, setReportText]   = useState("");
  const [bankSent, setBankSent]       = useState(false);
  const [refNum, setRefNum]           = useState("");
  const [downloaded, setDownloaded]   = useState(false);
  const reportRef = useRef(null);

  const DEMO_REPORT = `CREDIT ASSESSMENT REPORT — Eco Sentinel Platform\n\nFarmer: Ramesh Kumar Singh | ID: KP-2026-UP-AZM-00847\nDate: ${new Date().toLocaleDateString("en-IN")}\n\nThis farmer has demonstrated exceptional compliance (95%) with AI-generated agronomic advisories over 18 months. Soil health metrics show consistent improvement — nitrogen levels restored from 68% to 88% following prescribed interventions.\n\nRisk Assessment: LOW\nRecommended Credit Limit: ₹2,40,000 (Collateral-free KCC)\nRepayment Probability: 96.3%\n\nBased on Eco Sentinel Agri-Credit Scorecard v2.0. Accepted by 14 partner banks.`;

  function generateReport() {
    setReportOpen(true);
    setReportLoading(true);
    setReportText("");
    setBankSent(false);
    setTimeout(() => {
      reportRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
    // Demo — backend team wires real /api/profile/report
    setTimeout(() => {
      setReportText(DEMO_REPORT);
      setReportLoading(false);
    }, 1800);
  }

  function sendToBank() {
    const ref = Math.floor(Math.random() * 900000 + 100000);
    setRefNum(ref);
    setBankSent(true);
  }

  function downloadID() {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
    alert("Kisan Digital ID card downloaded as PDF.\n\nID: KP-2026-UP-AZM-00847\nFarmer: Ramesh Kumar Singh\nVerified by: DigiLocker + Aadhaar");
  }

  const earnedBadges = BADGES.filter(b => b.status === "verified").length;

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" rel="stylesheet"/>

      <style>{`
        .mi{font-family:'Material Symbols Outlined';font-variation-settings:'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24;font-style:normal;line-height:1;letter-spacing:normal;text-transform:none;white-space:nowrap;direction:ltr;-webkit-font-smoothing:antialiased;display:inline-block;}
        .mif{font-variation-settings:'FILL' 1,'wght' 400,'GRAD' 0,'opsz' 24;}
        *{box-sizing:border-box;margin:0;padding:0;}
        body{font-family:'Be Vietnam Pro',sans-serif;color:#1c1c17;background:#f7f9f7;overflow-x:hidden;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
        @keyframes slideRight{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:none}}
        @keyframes badgePop{0%{opacity:0;transform:scale(.85) rotate(-8deg)}60%{transform:scale(1.06) rotate(2deg)}100%{opacity:1;transform:none}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
        @keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-5px)}}
        .id-shimmer{background:linear-gradient(90deg,#0d631b 25%,#1b8a2a 50%,#0d631b 75%);background-size:200% auto;animation:shimmer 3s linear infinite;}
        .typing-dot{animation:bounce 1.2s ease-in-out infinite;}
        .typing-dot:nth-child(2){animation-delay:.15s;}
        .typing-dot:nth-child(3){animation-delay:.3s;}
        @media(max-width:1024px){.prof-grid{grid-template-columns:1fr!important;}}
        @media(max-width:768px){.bot-nav{display:flex!important;}.badge-grid{grid-template-columns:repeat(3,1fr)!important;}.tl-grid{grid-template-columns:80px 1fr!important;}}
        ::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-thumb{background:#bfcaba;border-radius:10px;}
      `}</style>

      <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",background:"#f7f9f7",backgroundImage:"radial-gradient(at 0% 0%,rgba(13,99,27,.04) 0px,transparent 50%),radial-gradient(at 100% 100%,rgba(144,76,39,.04) 0px,transparent 50%)"}}/>

      <Navbar activePage="My Profile"/>

      <main style={{paddingTop:92,paddingBottom:120,paddingLeft:24,paddingRight:24,maxWidth:1200,margin:"0 auto",minHeight:"100vh",position:"relative",zIndex:10,display:"flex",flexDirection:"column",gap:60}}>

        {/* PAGE HEADER */}
        <header style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) both"}}>
          <h1 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"clamp(2.2rem,5vw,3.5rem)",color:"#1c1c17",marginBottom:8}}>My Profile & Trust</h1>
          <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:"1rem",color:"#40493d"}}>Your digital farming identity — visible, verified, bankable.</p>
        </header>

        {/* ── SECTION 1+2: IDENTITY + SCORECARD ── */}
        <div className="prof-grid" style={{display:"grid",gridTemplateColumns:"420px 1fr",gap:24,alignItems:"start"}}>

          {/* Farmer Identity Card */}
          <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:24,overflow:"hidden",boxShadow:"0 4px 24px rgba(13,99,27,.07)",animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .08s both"}}>
            {/* Shimmer header */}
            <div className="id-shimmer" style={{padding:"16px 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".78rem",color:"rgba(255,255,255,.9)",textTransform:"uppercase",letterSpacing:".18em"}}>Kisan Digital Identity</span>
              <span className="mi" style={{color:"rgba(255,255,255,.7)",fontSize:22}}>contactless</span>
            </div>

            <div style={{padding:"28px"}}>
              {/* Photo + name */}
              <div style={{display:"flex",gap:20,alignItems:"center",marginBottom:28}}>
                <div style={{position:"relative",flexShrink:0}}>
                  <div style={{width:96,height:96,borderRadius:"50%",border:"3px solid #0d631b",padding:3,background:"#f7f9f7"}}>
                    <img alt="Ramesh Kumar Singh"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjW7_RaBuCr70VKb-nSP101t_e90tEygLJ2rlSBpK7DMrhQWC0lRceQwKIR8g4IAwOuy8G-42Gw_r6IojlTtFjyHvMO8_zQ1jxC9rHgkTyF5rjT7uhs2BX3GIsXMIwR9eQFQ6KoYXbwcv-OTF-gP0YVH_mUbBGZjKZm5SWDGF-76ic4j_e4Efo8X9G_4CY0E8Wx7Xov-xz08RrV83Cvq19f3NU_vKR5Wke4sOpaRbNUKH2v7gzFED4J-rGKp1J2rusg-xRqOvjKmg"
                      style={{width:"100%",height:"100%",borderRadius:"50%",objectFit:"cover"}}/>
                  </div>
                  <div style={{position:"absolute",bottom:0,right:0,background:"#0d631b",borderRadius:"50%",padding:5,border:"2px solid #fff",display:"flex"}}>
                    <span className="mi mif" style={{color:"#fff",fontSize:13}}>verified</span>
                  </div>
                </div>
                <div>
                  <h3 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.2rem",color:"#1c1c17",marginBottom:4}}>Ramesh Kumar Singh</h3>
                  <p style={{fontFamily:"'Be Vietnam Pro'",fontWeight:700,fontSize:".78rem",color:"#0d631b",letterSpacing:".08em",marginBottom:8}}>KP-2026-UP-AZM-00847</p>
                  <div style={{display:"flex",gap:6}}>
                    {["DigiLocker","Aadhaar"].map(tag=>(
                      <span key={tag} style={{background:"#f1eee6",fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,color:"#40493d",padding:"3px 10px",borderRadius:6,display:"flex",alignItems:"center",gap:4}}>
                        <span className="mi mif" style={{fontSize:12}}>{tag==="DigiLocker"?"lock":"fingerprint"}</span>{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Farm details */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px 20px",borderTop:"1px solid #e8ede8",paddingTop:20,marginBottom:24}}>
                {[["Village","Khanpur, Azamgarh"],["Land Holding","6.2 Acres"],["Member Since","March 2024"],["Carbon Coins","₹1,271"]].map(([k,v])=>(
                  <div key={k}>
                    <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".12em",color:"#707a6c",marginBottom:4}}>{k}</p>
                    <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:600,fontSize:".9rem",color:k==="Carbon Coins"?"#0d631b":"#1c1c17"}}>{v}</p>
                  </div>
                ))}
                <div style={{gridColumn:"1/-1"}}>
                  <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".12em",color:"#707a6c",marginBottom:8}}>Active Crops</p>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                    {[["Wheat","#0d631b"],["Mustard","#904c27"],["Potato","#ba1a1a"]].map(([crop,color])=>(
                      <span key={crop} style={{background:`${color}12`,color,fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".8rem",padding:"4px 14px",borderRadius:9999}}>{crop}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div style={{display:"flex",gap:10}}>
                <button onClick={downloadID} style={{flex:1,background:"#0d631b",color:"#fff",border:"none",borderRadius:9999,padding:"12px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".85rem",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"opacity .2s"}}
                  onMouseEnter={e=>e.currentTarget.style.opacity=".88"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                  <span className="mi mif" style={{fontSize:18}}>{downloaded?"check":"download"}</span>
                  {downloaded?"Downloaded!":"Download ID"}
                </button>
                <button onClick={generateReport} style={{background:"#904c27",color:"#fff",border:"none",borderRadius:9999,padding:"12px 16px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"opacity .2s"}}
                  onMouseEnter={e=>e.currentTarget.style.opacity=".88"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                  <span className="mi mif" style={{color:"#fff",fontSize:22}}>account_balance</span>
                </button>
              </div>
            </div>
          </div>

          {/* Scorecard */}
          <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:24,padding:"28px",display:"flex",gap:28,alignItems:"center",flexWrap:"wrap",boxShadow:"0 4px 24px rgba(13,99,27,.06)",animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .12s both"}}>
            <ScoreRing score={847}/>
            <div style={{flex:1,minWidth:240,display:"flex",flexDirection:"column",gap:12}}>
              <h3 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.1rem",color:"#1c1c17",marginBottom:4}}>Farm Trust Score</h3>
              {SCORE_COMPONENTS.map(c=>(
                <ScoreBar key={c.label} label={c.label} value={c.value} color={c.color} icon={c.icon}/>
              ))}
              <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".7rem",color:"#707a6c",fontStyle:"italic",paddingTop:4}}>Score updated Nov 12, 2025 · Powered by Agri-Data Ledger</p>
              <button onClick={generateReport} style={{width:"100%",marginTop:4,background:"#0d631b",color:"#fff",border:"none",borderRadius:9999,padding:"13px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".85rem",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"opacity .2s"}}
                onMouseEnter={e=>e.currentTarget.style.opacity=".88"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                <span className="mi mif" style={{fontSize:18}}>description</span>Generate Bank Report
              </button>
            </div>
          </div>
        </div>

        {/* ── SECTION 3: BANK REPORT ── */}
        <section style={{background:"#fff",border:"1.5px solid #e8ede8",borderLeft:"6px solid #0d631b",borderRadius:24,padding:"36px",position:"relative",overflow:"hidden",boxShadow:"0 4px 24px rgba(13,99,27,.06)",animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .16s both"}}>
          <div style={{position:"absolute",right:-60,top:-60,width:240,height:240,background:"rgba(13,99,27,.04)",borderRadius:"50%"}}/>
          <div className="prof-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:40,position:"relative",zIndex:1}}>

            {/* Left — report */}
            <div style={{display:"flex",flexDirection:"column",gap:20}}>
              <h2 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.4rem",color:"#1c1c17",display:"flex",alignItems:"center",gap:10}}>
                <span className="mi mif" style={{color:"#0d631b",fontSize:26}}>description</span>Credit Assessment Report
              </h2>

              {/* Static preview */}
              {!reportOpen&&(
                <div style={{background:"#f7f9f7",border:"1.5px solid #e8ede8",borderRadius:16,padding:"24px",fontFamily:"'Be Vietnam Pro'",fontSize:".82rem",lineHeight:1.75,color:"#1c1c17"}}>
                  <p style={{color:"#707a6c",fontWeight:700,fontSize:".65rem",textTransform:"uppercase",letterSpacing:".12em",marginBottom:12}}>[STRICTLY CONFIDENTIAL]</p>
                  <p>Farmer <strong>Ramesh Kumar Singh</strong> has maintained a <span style={{color:"#0d631b",fontWeight:700}}>95% advisory compliance rate</span> over the last 18 months.</p>
                  <p style={{marginTop:12}}>Based on historical harvest data and soil health trends, the subject is <span style={{color:"#0d631b",fontWeight:700,textDecoration:"underline"}}>Recommended for collateral-free Kisan Credit Card up to ₹2,40,000</span> for the upcoming Rabi season.</p>
                  <div style={{marginTop:20,display:"flex",alignItems:"center",gap:8,opacity:.35,fontSize:".72rem"}}>
                    <div style={{height:1,width:48,background:"#1c1c17"}}/>Sentinel Risk Algorithm v4.2
                  </div>
                </div>
              )}

              {/* AI Report */}
              {reportOpen&&(
                <div ref={reportRef} style={{background:"#f0fdf4",border:"2px solid rgba(13,99,27,.2)",borderRadius:16,padding:"24px",fontFamily:"'Be Vietnam Pro'",fontSize:".82rem",lineHeight:1.75,animation:"fadeUp .4s ease"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                    <span style={{background:"#0d631b",color:"#fff",fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",padding:"3px 10px",borderRadius:9999}}>AI Generated</span>
                    <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".72rem",color:"#707a6c"}}>{new Date().toLocaleString("en-IN")}</span>
                  </div>
                  {reportLoading?(
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      {[0,1,2].map(i=><div key={i} className="typing-dot" style={{width:8,height:8,background:"rgba(13,99,27,.4)",borderRadius:"50%"}}/>)}
                      <span style={{fontSize:".75rem",color:"#40493d",marginLeft:4}}>Generating report...</span>
                    </div>
                  ):(
                    <p style={{color:"#1c1c17",whiteSpace:"pre-line"}}>{reportText}</p>
                  )}
                </div>
              )}
            </div>

            {/* Right — bank */}
            <div style={{display:"flex",flexDirection:"column",justifyContent:"center",gap:24}}>
              <div>
                <h3 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.1rem",color:"#1c1c17",marginBottom:8}}>Secure Bank Transmission</h3>
                <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#40493d",lineHeight:1.6}}>Your trust score allows for instant digital application to 14 partner banks including SBI, PNB and Bank of Baroda.</p>
              </div>

              <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                {["SBI","PNB","Bank of Baroda","NABARD"].map(bank=>(
                  <span key={bank} style={{background:"#f1eee6",fontFamily:"'Be Vietnam Pro'",fontSize:".72rem",fontWeight:700,color:"#40493d",padding:"5px 14px",borderRadius:9999}}>{bank}</span>
                ))}
                <span style={{background:"rgba(13,99,27,.1)",fontFamily:"'Be Vietnam Pro'",fontSize:".72rem",fontWeight:700,color:"#0d631b",padding:"5px 14px",borderRadius:9999}}>+10 more</span>
              </div>

              <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                <button onClick={generateReport} style={{background:"#1c1c17",color:"#fff",border:"none",borderRadius:9999,padding:"13px 24px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".82rem",cursor:"pointer",display:"flex",alignItems:"center",gap:8,transition:"opacity .2s"}}
                  onMouseEnter={e=>e.currentTarget.style.opacity=".85"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                  <span className="mi mif" style={{fontSize:18}}>picture_as_pdf</span>Generate Signed PDF
                </button>
                <button onClick={sendToBank} style={{background:"rgba(46,125,50,.12)",color:"#0d631b",border:"1.5px solid rgba(13,99,27,.2)",borderRadius:9999,padding:"13px 24px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".82rem",cursor:"pointer",display:"flex",alignItems:"center",gap:8,transition:"all .2s"}}
                  onMouseEnter={e=>{e.currentTarget.style.background="rgba(13,99,27,.18)";}} onMouseLeave={e=>{e.currentTarget.style.background="rgba(46,125,50,.12)";}}>
                  <span className="mi mif" style={{fontSize:18}}>send</span>Send to Bank Portal
                </button>
              </div>

              {bankSent&&(
                <div style={{background:"rgba(13,99,27,.08)",border:"1px solid rgba(13,99,27,.2)",borderRadius:14,padding:"14px 18px",animation:"fadeUp .3s ease"}}>
                  <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".82rem",color:"#0d631b",display:"flex",alignItems:"center",gap:8}}>
                    <span className="mi mif" style={{fontSize:18}}>check_circle</span>
                    Report sent to SBI Kisan Portal! Reference: KCC-2026-{refNum}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── SECTION 4: TIMELINE ── */}
        <section style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .2s both"}}>
          <h2 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"clamp(1.6rem,3vw,2.2rem)",color:"#1c1c17",marginBottom:36}}>Your Growth Timeline</h2>
          <div style={{position:"relative",paddingLeft:32}}>
            {/* Vertical line */}
            <div style={{position:"absolute",left:0,top:8,bottom:8,width:2,background:"rgba(191,202,186,.4)",borderRadius:2}}/>
            <div style={{display:"flex",flexDirection:"column",gap:28}}>
              {TIMELINE.map((item,i)=>(
                <TimelineItem key={i} item={item} index={i}/>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 5: BADGES ── */}
        <section style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .24s both"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:24,flexWrap:"wrap",gap:12}}>
            <div>
              <h2 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"clamp(1.4rem,3vw,2rem)",color:"#1c1c17",marginBottom:4}}>Achievement Vault</h2>
              <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".85rem",color:"#40493d"}}>Real-world milestones converted to digital assets.</p>
            </div>
            <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".85rem",color:"#40493d"}}>
              <strong style={{color:"#0d631b"}}>{earnedBadges}</strong> / {BADGES.length} badges earned
            </span>
          </div>

          <div className="badge-grid" style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:16,marginBottom:24}}>
            {BADGES.map((badge,i)=>(
              <BadgeCard key={badge.name} badge={badge} delay={badge.delay}/>
            ))}
          </div>

          {/* Progress to Platinum */}
          <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:18,padding:"20px 24px",boxShadow:"0 2px 12px rgba(13,99,27,.04)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".9rem",color:"#1c1c17"}}>Progress to Platinum Kisan Status</p>
              <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".78rem",fontWeight:700,color:"#0d631b"}}>2 badges away</span>
            </div>
            <div style={{height:8,background:"#e8ede8",borderRadius:4,overflow:"hidden",marginBottom:8}}>
              <div style={{height:"100%",width:"66%",background:"linear-gradient(90deg,#0d631b,#4ade80)",borderRadius:4,transition:"width 1.2s ease"}}/>
            </div>
            <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".78rem",color:"#707a6c"}}>Platinum unlocks higher loan limits and priority scheme access.</p>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="bot-nav" style={{display:"none",position:"fixed",bottom:0,left:0,width:"100%",zIndex:50,justifyContent:"space-around",alignItems:"center",padding:"10px 8px 18px",background:"rgba(247,249,247,.93)",backdropFilter:"blur(20px)",borderTop:"1px solid rgba(13,99,27,.1)",borderRadius:"24px 24px 0 0"}}>
        {[{icon:"home",label:"Home",path:"/dashboard"},{icon:"person",label:"Profile",path:"/my-profile",active:true},{icon:"psychology",label:"AI Help",path:"/ask-krishi-ai"},{icon:"policy",label:"Schemes",path:"/scheme-radar"},{icon:"grass",label:"Crops",path:"/crop-tracker"}].map(item=>(
          <button key={item.path} onClick={()=>navigate(item.path)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:item.active?"rgba(13,99,27,.1)":"transparent",border:"none",borderRadius:14,padding:"8px 12px",cursor:"pointer"}}>
            <span className="mi mif" style={{fontSize:22,color:item.active?"#0d631b":"#707a6c"}}>{item.icon}</span>
            <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".6rem",fontWeight:700,color:item.active?"#0d631b":"#707a6c"}}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Voice FAB */}
      <button onClick={()=>navigate("/ask-krishi-ai")} style={{position:"fixed",right:24,bottom:32,zIndex:40,width:58,height:58,borderRadius:"50%",background:"#904c27",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 32px rgba(144,76,39,.35)",transition:"transform .2s"}}
        onMouseEnter={e=>e.currentTarget.style.transform="scale(1.1)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
        <span className="mi mif" style={{color:"#fff",fontSize:26}}>mic</span>
      </button>
    </>
  );
}