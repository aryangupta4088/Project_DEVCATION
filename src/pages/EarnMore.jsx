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
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6bWIrXUWMdoJ1CVIVz5fkN5-KlHPJJCZnWt7yOxiMQToK_OX1vNpv3_8RNQB-g8Df8zZTklJYQHhNUAucmfYDxgpWYaszuWQW1aVKPOM0dilvQD2KuWHcoaknIf66Tr3uG5rzzGksuV1X-VJSfx6NGSZdh5Tigne0axh6L-A5wx3F21hcPiOUiiTLOkifXDtulCJoHRZnq5WfqjW39zyCarNyCTMp8IVnwKxdA_oJYuxBKeEOjvX11JtkNtj0IygJmZMunB-HS8k" alt="Farmer" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                </div>
                <span style={{fontFamily:"'Plus Jakarta Sans'",fontSize:"0.78rem",fontWeight:700,color:"rgba(255,255,255,0.85)"}}>Arjun Singh</span>
                <span className="mi" style={{color:"rgba(255,255,255,0.5)",fontSize:16,display:"inline-block",transform:dropdownOpen?"rotate(180deg)":"none",transition:"transform .2s"}}>expand_more</span>
              </button>
              {dropdownOpen&&(
                <div className="dd-menu">
                  <div style={{padding:"8px 14px 10px"}}>
                    <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,color:"#fff",fontSize:".875rem"}}>Arjun Singh</p>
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

// ── W2W RATES ──────────────────────────────────────────────────────────────
const W2W_RATES = {
  "Paddy straw (Parali)":  { bio: 3800, mushroom: 8200, vermi: 4500 },
  "Wheat stubble":          { bio: 3200, mushroom: 5500, vermi: 2800 },
  "Sugarcane bagasse":      { bio: 6000, mushroom: 7200, vermi: 4000 },
  "Cotton stalks":          { bio: 2500, mushroom: 3800, vermi: 2200 },
  "Maize cobs":             { bio: 4500, mushroom: 8500, vermi: 5000 },
};
const CO2_FACTORS = {
  "Paddy straw (Parali)": 1.47, "Wheat stubble": 1.30,
  "Sugarcane bagasse": 0.90,    "Cotton stalks": 1.20, "Maize cobs": 1.10,
};
const WASTE_TYPES = ["Paddy straw (Parali)","Wheat stubble","Sugarcane bagasse","Cotton stalks","Maize cobs"];

// ── SECTION HEADER ─────────────────────────────────────────────────────────
function SectionHeader({ icon, title }) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:24}}>
      <div style={{width:44,height:44,background:"rgba(13,99,27,0.1)",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <span className="mi mif" style={{color:"#0d631b",fontSize:24}}>{icon}</span>
      </div>
      <h2 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"clamp(1.3rem,3vw,1.8rem)",color:"#1c1c17"}}>{title}</h2>
    </div>
  );
}

// ── AI RESULT BOX ──────────────────────────────────────────────────────────
function AIBox({ loading, text, icon="psychology" }) {
  if (!loading && !text) return null;
  return (
    <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderLeft:"4px solid #0d631b",borderRadius:16,padding:"18px 22px",animation:"fadeUp .4s ease",marginTop:16}}>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
        <span className="mi mif" style={{color:"#0d631b",fontSize:18}}>{icon}</span>
        <span style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,color:"#0d631b",fontSize:".72rem",textTransform:"uppercase",letterSpacing:".12em"}}>Krishi AI Analysis</span>
      </div>
      {loading
        ? <p style={{fontFamily:"'Be Vietnam Pro'",color:"#0d631b",fontSize:".875rem",animation:"pulse 1.5s infinite"}}>⏳ Getting AI recommendation...</p>
        : <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#1c1c17",lineHeight:1.75,whiteSpace:"pre-line"}}>{text}</p>
      }
    </div>
  );
}

// ── STYLED INPUT ───────────────────────────────────────────────────────────
function Inp({ placeholder, value, onChange, type="text", style={} }) {
  return (
    <input className="earn-inp" type={type} placeholder={placeholder} value={value} onChange={onChange}
      style={{border:"1.5px solid #bfcaba",borderRadius:9999,padding:"9px 18px",fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#1c1c17",background:"#fff",outline:"none",width:"100%",...style}}
    />
  );
}

// ── PRIMARY BUTTON ─────────────────────────────────────────────────────────
function Btn({ children, onClick, style={}, secondary=false }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{background:secondary?"#904c27":"#0d631b",color:"#fff",border:"none",borderRadius:9999,padding:"11px 24px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".85rem",cursor:"pointer",transition:"transform .2s,box-shadow .2s",transform:hov?"scale(1.04)":"scale(1)",boxShadow:hov?"0 8px 24px rgba(13,99,27,.3)":"0 4px 14px rgba(13,99,27,.18)",whiteSpace:"nowrap",...style}}>
      {children}
    </button>
  );
}

// ── MAIN PAGE ──────────────────────────────────────────────────────────────
export default function EarnMore() {
  const navigate = useNavigate();

  // ── Mandi state
  const [mandiCrop, setMandiCrop]       = useState("");
  const [mandiDistrict, setMandiDistrict] = useState("");
  const [mandiState, setMandiState]     = useState("");
  const [mandiQty, setMandiQty]         = useState("");
  const [mandiLoading, setMandiLoading] = useState(false);
  const [mandiRows, setMandiRows]       = useState([
    { name:"Azamgarh Mandi", dist:"Azamgarh", min:2050, max:2310, modal:2180, signal:"sell" },
    { name:"Varanasi Mandi",  dist:"Varanasi",  min:2100, max:2380, modal:2240, signal:"check" },
  ]);
  const [mandiAdvice, setMandiAdvice]   = useState("Enter your crop and district above to get AI-powered sell/hold advice.");
  const [extraIncome, setExtraIncome]   = useState(null);

  // ── W2W state
  const [w2wType, setW2wType]     = useState(WASTE_TYPES[0]);
  const [w2wQty, setW2wQty]       = useState("");
  const [w2wDistrict, setW2wDistrict] = useState("");
  const [w2wTotals, setW2wTotals] = useState(null);
  const [w2wLoading, setW2wLoading] = useState(false);
  const [w2wResult, setW2wResult] = useState(null);

  // ── Agri-Cart state
  const [cartCrop, setCartCrop]   = useState("");
  const [cartAcres, setCartAcres] = useState("");
  const [cartResult, setCartResult] = useState(null);
  const [cartLoading, setCartLoading] = useState(false);

  // ── Land state
  const [landMode, setLandMode]   = useState(null); // "list" | "find"
  const [llOwner, setLlOwner]     = useState(""); const [llAcres, setLlAcres] = useState(""); const [llDist, setLlDist] = useState(""); const [llSoil, setLlSoil] = useState("Loamy"); const [llWater, setLlWater] = useState("Canal Irrigation"); const [llCrop, setLlCrop] = useState("");
  const [flFarmer, setFlFarmer]   = useState(""); const [flAcres, setFlAcres] = useState(""); const [flDist, setFlDist] = useState(""); const [flCrop, setFlCrop] = useState("");
  const [landResult, setLandResult] = useState(null); const [landLoading, setLandLoading] = useState(false);

  // ── Carbon state
  const [carbonType, setCarbonType] = useState(WASTE_TYPES[0]);
  const [carbonWeight, setCarbonWeight] = useState("");
  const [carbonCalc, setCarbonCalc] = useState(null);
  const [walletCo2, setWalletCo2]   = useState(847);
  const [walletCoins, setWalletCoins] = useState(1271);

  // ── Voice
  const [isListening, setIsListening] = useState(false);
  const recogRef = useRef(null);

  // Mandi fetch (demo)
  function fetchMandi() {
    if (!mandiCrop || !mandiState) { alert("Please enter crop and state"); return; }
    setMandiLoading(true);
    setTimeout(() => {
      setMandiRows([
        { name:`${mandiDistrict||mandiState} Mandi`, dist:mandiDistrict||mandiState, min:2050, max:2310, modal:2180, signal:"sell" },
        { name:"Varanasi Mandi", dist:"Varanasi", min:2100, max:2380, modal:2240, signal:"check" },
        { name:"Lucknow Mandi", dist:"Lucknow", min:1980, max:2200, modal:2090, signal:"low" },
      ]);
      setMandiAdvice(`✅ Best time to sell ${mandiCrop} is NOW. ${mandiDistrict||mandiState} mandi offers ₹2,180/quintal. Transport cost to Varanasi is ~₹60/quintal — not worth it. Sell locally within 48 hours for maximum profit.`);
      if (mandiQty) setExtraIncome(`₹${(parseInt(mandiQty)*130).toLocaleString("en-IN")}`);
      setMandiLoading(false);
    }, 1400);
  }

  // W2W calc (demo)
  function calcW2W() {
    if (!w2wQty || parseFloat(w2wQty) <= 0) { alert("Please enter quantity in tonnes"); return; }
    const rates = W2W_RATES[w2wType];
    const qty = parseFloat(w2wQty);
    setW2wTotals({ bio: rates.bio*qty, mushroom: rates.mushroom*qty, vermi: rates.vermi*qty });
    setW2wLoading(true);
    setTimeout(() => {
      setW2wResult(`Best option for ${qty} tonnes of ${w2wType}:\n\n🥇 Oyster Mushroom — ₹${(rates.mushroom*qty).toLocaleString("en-IN")} total income\n• 30-day process, medium effort\n• Buyer available via Eco Sentinel marketplace\n\n🥈 Vermicompost — ₹${(rates.vermi*qty).toLocaleString("en-IN")} total income\n• 45-day process, low effort\n• Leftover mushroom substrate = free raw material\n\n💡 Pro tip: Do mushroom first, then use leftover substrate for vermicompost — double income from same waste!`);
      setW2wLoading(false);
    }, 1200);
  }

  // Agri-cart calc (demo)
  function calcCart() {
    if (!cartCrop) { alert("Please enter crop"); return; }
    setCartLoading(true);
    setTimeout(() => {
      setCartResult(`Recommended inputs for ${cartCrop} (${cartAcres||3} acres):\n\n• Urea 45kg × ${Math.ceil((cartAcres||3)*2)} bags @ ₹266.50/bag — Save ₹${Math.ceil((cartAcres||3)*2)*200}\n• DAP 50kg × ${Math.ceil((cartAcres||3))} bags @ ₹1,350/bag — Save ₹${Math.ceil((cartAcres||3))*283}\n• Certified seed ${Math.ceil((cartAcres||3)*40)}kg @ ₹1,240/bag — Save ₹${Math.ceil((cartAcres||3))*341}\n\n✅ Total savings: ₹${((cartAcres||3)*824).toLocaleString("en-IN")} vs market price\nDBT subsidy will be credited before delivery.`);
      setCartLoading(false);
    }, 1000);
  }

  // Land result (demo)
  function handleLandAction(type) {
    setLandLoading(true);
    setLandResult(null);
    setTimeout(() => {
      if (type === "rent") {
        setLandResult(`Fair Rent Estimate for ${llAcres||2} acres in ${llDist||"your district"} (${llSoil}, ${llWater}):\n\n• Minimum fair rent: ₹7,200/acre/season\n• Maximum fair rent: ₹9,400/acre/season\n• Recommended rate: ₹8,400/acre/season\n\n📄 2026-Compliant Lease Agreement Key Points:\n1. Duration: One Kharif/Rabi season (6 months)\n2. Rent payment: 50% before sowing, 50% at harvest\n3. Land to be returned in same soil condition\n4. Dispute resolution: Block Agriculture Officer\n5. Both parties to sign before 2 witnesses`);
      } else {
        setLandResult(`Lease Agreement Generated for ${flFarmer||"Farmer"} — ${flAcres||2} acres in ${flDist||"your district"} for ${flCrop||"farming"}:\n\nLEASE AGREEMENT 2026\nThis agreement is made between Land Owner (Lessor) and ${flFarmer||"Farmer"} (Lessee).\n\nTerms:\n• Land: ${flAcres||2} acres in ${flDist||"district"}\n• Crop: ${flCrop||"seasonal crops"}\n• Duration: One agricultural season\n• Rent: ₹8,400/acre/season\n• Payment: Before sowing commences\n• Compliance: Agricultural Tenancy Act 2026\n\nSigned before village Panchayat & Block Officer.`);
      }
      setLandLoading(false);
    }, 1400);
  }

  // Carbon calc
  function calcCarbon() {
    const weight = parseFloat(carbonWeight);
    if (!weight || weight <= 0) { alert("Enter weight in tonnes"); return; }
    const factor = CO2_FACTORS[carbonType] || 1.2;
    const co2Saved  = Math.round(weight * factor * 1000 * 0.85);
    const coins     = co2Saved;
    const cash      = co2Saved;
    setCarbonCalc({ co2: co2Saved, coins, cash });
    setWalletCo2(co2Saved);
    setWalletCoins(coins);
  }

  // Voice FAB
  function toggleVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Voice not supported. Use Chrome."); return; }
    if (isListening) { recogRef.current?.stop(); setIsListening(false); return; }
    const r = new SR();
    r.lang = "hi-IN";
    recogRef.current = r;
    setIsListening(true);
    r.onresult = (e) => { setMandiCrop(e.results[0][0].transcript); setIsListening(false); };
    r.onerror = () => setIsListening(false);
    r.onend   = () => setIsListening(false);
    r.start();
  }

  const signalBadge = (signal) => {
    if (signal === "sell") return { bg:"rgba(13,99,27,.1)", color:"#0d631b", text:"Sell Now", icon:"check_circle" };
    if (signal === "check") return { bg:"rgba(248,189,42,.15)", color:"#6e5100", text:"Check Transport", icon:"info" };
    return { bg:"rgba(64,73,61,.08)", color:"#40493d", text:"Low Profit", icon:"remove_circle" };
  };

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
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
        .earn-inp:focus{border-color:#0d631b!important;box-shadow:0 0 0 3px rgba(13,99,27,.1);}
        .earn-inp::placeholder{color:#a0a89d;}
        .earn-sel{border:1.5px solid #bfcaba;border-radius:12px;padding:9px 14px;font-family:'Be Vietnam Pro',sans-serif;font-size:.875rem;color:#1c1c17;background:#fff;outline:none;width:100%;}
        tr:hover td{background:rgba(13,99,27,.02);}
        @media(max-width:768px){.bot-nav{display:flex!important;}.resp-grid{grid-template-columns:1fr!important;}.resp-4{grid-template-columns:1fr 1fr!important;}}
        ::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-thumb{background:#bfcaba;border-radius:10px;}
      `}</style>

      <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",background:"#f7f9f7"}}/>
      <Navbar activePage="Earn More"/>

      <main style={{paddingTop:92,paddingBottom:120,paddingLeft:24,paddingRight:24,maxWidth:1200,margin:"0 auto",minHeight:"100vh",position:"relative",zIndex:10,display:"flex",flexDirection:"column",gap:64}}>

        {/* PAGE HEADER */}
        <header style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) both"}}>
          <h1 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"clamp(2.2rem,5vw,3.5rem)",color:"#1c1c17",marginBottom:10}}>Earn More</h1>
          <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:"clamp(1rem,2vw,1.2rem)",color:"#40493d",maxWidth:560,lineHeight:1.6}}>Five new ways to earn — from your crop, your waste, your land and your sky.</p>
        </header>

        {/* ── SECTION 1: SMART MANDI ── */}
        <section style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:24,padding:"32px",boxShadow:"0 4px 24px rgba(13,99,27,.06)",animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .08s both"}}>
          <SectionHeader icon="trending_up" title="Smart-Mandi Intelligence"/>

          {/* Form */}
          <div className="resp-4" style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 120px",gap:12,marginBottom:20}}>
            <Inp placeholder="Crop (e.g. Wheat)"         value={mandiCrop}     onChange={e=>setMandiCrop(e.target.value)}/>
            <Inp placeholder="District (e.g. Azamgarh)"  value={mandiDistrict} onChange={e=>setMandiDistrict(e.target.value)}/>
            <Inp placeholder="State (e.g. Uttar Pradesh)" value={mandiState}    onChange={e=>setMandiState(e.target.value)}/>
            <Inp placeholder="Qty (qtl)" type="number"   value={mandiQty}      onChange={e=>setMandiQty(e.target.value)}/>
          </div>
          <Btn onClick={fetchMandi} style={{marginBottom:24,display:"flex",alignItems:"center",gap:8}}>
            <span className="mi" style={{fontSize:18}}>search</span>
            {mandiLoading?"Fetching prices...":"Get Live Mandi Prices"}
          </Btn>

          {/* Table */}
          <div style={{overflowX:"auto",background:"rgba(247,249,247,.8)",borderRadius:16,padding:"4px",marginBottom:20,opacity:mandiLoading?.5:1,transition:"opacity .3s"}}>
            <table style={{width:"100%",borderCollapse:"separate",borderSpacing:"0 6px"}}>
              <thead>
                <tr style={{fontFamily:"'Be Vietnam Pro'",fontSize:".68rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".12em",color:"#707a6c"}}>
                  {["Mandi Name","District","Min Price","Max Price","Modal Price","Signal"].map(h=>(
                    <th key={h} style={{padding:"8px 16px",textAlign:"left",fontWeight:700}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mandiRows.map((row,i)=>{
                  const s = signalBadge(row.signal);
                  return (
                    <tr key={i}>
                      <td style={{padding:"14px 16px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".9rem",background:"#fff",borderRadius:"12px 0 0 12px",border:"1.5px solid #e8ede8",borderRight:"none"}}>{row.name}</td>
                      <td style={{padding:"14px 16px",background:"#fff",border:"1.5px solid #e8ede8",borderLeft:"none",borderRight:"none"}}>{row.dist}</td>
                      <td style={{padding:"14px 16px",background:"#fff",border:"1.5px solid #e8ede8",borderLeft:"none",borderRight:"none"}}>₹{row.min.toLocaleString("en-IN")}</td>
                      <td style={{padding:"14px 16px",background:"#fff",border:"1.5px solid #e8ede8",borderLeft:"none",borderRight:"none"}}>₹{row.max.toLocaleString("en-IN")}</td>
                      <td style={{padding:"14px 16px",background:"#fff",border:"1.5px solid #e8ede8",borderLeft:"none",borderRight:"none",fontFamily:"'Plus Jakarta Sans'",fontWeight:800,color:"#0d631b"}}>₹{row.modal.toLocaleString("en-IN")}</td>
                      <td style={{padding:"14px 16px",background:"#fff",borderRadius:"0 12px 12px 0",border:"1.5px solid #e8ede8",borderLeft:"none"}}>
                        <span style={{background:s.bg,color:s.color,fontFamily:"'Be Vietnam Pro'",fontSize:".7rem",fontWeight:700,padding:"5px 12px",borderRadius:9999,display:"inline-flex",alignItems:"center",gap:5}}>
                          <span className="mi mif" style={{fontSize:13}}>{s.icon}</span>{s.text}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* AI + Extra income */}
          <div className="resp-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
            <div style={{background:"rgba(46,125,50,.12)",borderRadius:18,padding:"20px 24px",display:"flex",gap:16,alignItems:"flex-start"}}>
              <span className="mi mif" style={{color:"#0d631b",fontSize:36,flexShrink:0}}>psychology</span>
              <div>
                <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".12em",color:"#0d631b",background:"rgba(13,99,27,.15)",padding:"3px 10px",borderRadius:9999,display:"inline-block",marginBottom:8}}>Krishi AI Analysis</span>
                <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#1c1c17",lineHeight:1.65}}>{mandiAdvice}</p>
              </div>
            </div>
            <div style={{border:"2px dashed rgba(13,99,27,.2)",borderRadius:18,padding:"20px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center"}}>
              <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".8rem",color:"#707a6c",marginBottom:6}}>Extra Income Potential</p>
              <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"2.2rem",color:"#0d631b"}}>{extraIncome||"₹—"}</p>
              <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".75rem",color:"#707a6c",marginTop:4}}>on your quantity with these insights</p>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: WASTE TO WEALTH ── */}
        <section style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .12s both"}}>
          <SectionHeader icon="recycling" title="Your Stubble Is Not Waste — It Is Money"/>
          <div className="resp-grid" style={{display:"grid",gridTemplateColumns:"320px 1fr",gap:24,marginBottom:20}}>
            {/* Calculator */}
            <div style={{background:"linear-gradient(135deg,#ffdbcc,#ffb693)",borderRadius:24,padding:"28px",display:"flex",flexDirection:"column",gap:16}}>
              <span className="mi mif" style={{color:"#783916",fontSize:44}}>recycling</span>
              <h3 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.1rem",color:"#351000"}}>Calculate My Waste Potential</h3>
              <select className="earn-sel" value={w2wType} onChange={e=>setW2wType(e.target.value)}>
                {WASTE_TYPES.map(t=><option key={t}>{t}</option>)}
              </select>
              <Inp placeholder="Enter tonnes of waste" type="number" value={w2wQty} onChange={e=>setW2wQty(e.target.value)}/>
              <Inp placeholder="Your District" value={w2wDistrict} onChange={e=>setW2wDistrict(e.target.value)}/>
              <Btn onClick={calcW2W} style={{width:"100%",padding:"13px",justifyContent:"center"}}>Calculate My Income Options</Btn>
            </div>

            {/* Result cards */}
            <div className="resp-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16}}>
              {[
                { label:"Bio-Energy Pellets", buyer:"Thermal Plants", rate:W2W_RATES[w2wType].bio, total:w2wTotals?.bio, effort:"Low", time:"7 days", color:"#3b82f6", bg:"rgba(59,130,246,.06)" },
                { label:"Oyster Mushroom",    buyer:"App Buyer",     rate:W2W_RATES[w2wType].mushroom, total:w2wTotals?.mushroom, effort:"Medium", time:"30 days", color:"#0d631b", bg:"rgba(13,99,27,.06)" },
                { label:"Vermicompost",       buyer:"Organic Farmers",rate:W2W_RATES[w2wType].vermi, total:w2wTotals?.vermi, effort:"Low", time:"45 days", color:"#904c27", bg:"rgba(144,76,39,.06)" },
              ].map(card=>(
                <div key={card.label} style={{background:"#fff",border:`1.5px solid #e8ede8`,borderBottom:`4px solid ${card.color}`,borderRadius:18,padding:"20px",display:"flex",flexDirection:"column",justifyContent:"space-between",gap:16}}>
                  <div>
                    <span style={{background:card.bg,color:card.color,fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",padding:"4px 10px",borderRadius:9999}}>{card.buyer}</span>
                    <h4 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1rem",color:"#1c1c17",margin:"12px 0 6px"}}>{card.label}</h4>
                    <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"1.3rem",color:"#1c1c17"}}>₹{card.rate.toLocaleString("en-IN")}<span style={{fontWeight:400,fontSize:".8rem",color:"#707a6c"}}>/tonne</span></p>
                    {card.total&&<p style={{fontFamily:"'Be Vietnam Pro'",fontWeight:700,fontSize:".8rem",color:"#0d631b",marginTop:4}}>Total: ₹{card.total.toLocaleString("en-IN")}</p>}
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:6,fontSize:".8rem",fontFamily:"'Be Vietnam Pro'"}}>
                    <div style={{display:"flex",justifyContent:"space-between"}}><span style={{color:"#707a6c"}}>Effort:</span><span style={{fontWeight:700}}>{card.effort}</span></div>
                    <div style={{display:"flex",justifyContent:"space-between"}}><span style={{color:"#707a6c"}}>Time:</span><span style={{fontWeight:700}}>{card.time}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <AIBox loading={w2wLoading} text={w2wResult}/>

          {/* Pro tip */}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:20,flexWrap:"wrap",background:"rgba(248,189,42,.1)",border:"1px solid rgba(248,189,42,.3)",borderRadius:18,padding:"20px 24px",marginTop:20}}>
            <div style={{display:"flex",alignItems:"center",gap:14}}>
              <div style={{width:44,height:44,background:"rgba(248,189,42,.2)",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span className="mi mif" style={{color:"#6e5100",fontSize:22}}>lightbulb</span>
              </div>
              <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#1c1c17",lineHeight:1.5}}>
                <strong>Pro tip:</strong> Do mushroom first. The leftover substrate becomes free raw material for vermicompost earthworms.
              </p>
            </div>
            <Btn onClick={()=>setW2wResult("Connecting you with buyers...\n\n• Oyster Mushroom buyers: FreshToHome, BigBasket Farm Partner, Local mandis\n• Vermicompost buyers: Organic farm networks, garden centers\n• Bio-pellets: NTPC, thermal plants — contact nearest state agri dept\n\nVisit your nearest Krishi Vigyan Kendra to connect with verified buyers.")}>
              Connect Me With a Buyer
            </Btn>
          </div>
        </section>

        {/* ── SECTION 3: AGRI-CART ── */}
        <section style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .16s both"}}>
          <SectionHeader icon="shopping_cart" title="Buy Inputs at Government Price — Zero Middlemen"/>
          <div className="resp-grid" style={{display:"grid",gridTemplateColumns:"1fr 1.6fr",gap:32,alignItems:"start"}}>
            <div>
              <div style={{background:"rgba(13,99,27,.07)",borderRadius:18,padding:"24px",marginBottom:20,fontFamily:"'Be Vietnam Pro'",fontSize:".9rem",color:"#40493d",lineHeight:1.7,fontStyle:"italic"}}>
                "Based on your Soil Vitals reading today — Krishi AI recommends the following inputs for your {cartAcres||3} acre {cartCrop||"wheat"} field."
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:12}}>
                {[["verified","DBT subsidy credited before purchase"],["local_shipping","Delivery in 3 working days"]].map(([icon,text])=>(
                  <div key={icon} style={{display:"flex",alignItems:"center",gap:10}}>
                    <span className="mi mif" style={{color:"#0d631b",fontSize:20}}>{icon}</span>
                    <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#1c1c17"}}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:24,padding:"28px",boxShadow:"0 4px 20px rgba(13,99,27,.06)"}}>
              <div style={{display:"flex",gap:12,marginBottom:20}}>
                <Inp placeholder="Crop (e.g. Wheat)" value={cartCrop} onChange={e=>setCartCrop(e.target.value)}/>
                <Inp placeholder="Acres" type="number" value={cartAcres} onChange={e=>setCartAcres(e.target.value)} style={{width:90}}/>
                <Btn onClick={calcCart} style={{padding:"9px 20px"}}>{cartLoading?"...":"Calculate"}</Btn>
              </div>

              <table style={{width:"100%",borderCollapse:"collapse"}}>
                <thead>
                  <tr style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".14em",color:"#707a6c",borderBottom:"1px solid #e8ede8"}}>
                    {["Input Item","Qty","Govt Price","You Save"].map(h=><th key={h} style={{padding:"8px 8px 12px",textAlign:h==="You Save"?"right":"left"}}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Urea (45kg bag)",      `${Math.ceil((cartAcres||3)*2)} Bags`,  "₹266.50", `₹${Math.ceil((cartAcres||3)*2)*200}`],
                    ["DAP (50kg bag)",        `${Math.ceil(cartAcres||3)} Bags`,      "₹1,350",  `₹${Math.ceil(cartAcres||3)*283}`],
                    ["Wheat Seed HD2967",     `${Math.ceil((cartAcres||3)*40)} kg`,   "₹1,240",  `₹${Math.ceil((cartAcres||3))*341}`],
                  ].map(([name,qty,price,save],i)=>(
                    <tr key={i} style={{borderBottom:"1px solid #f1eee6"}}>
                      <td style={{padding:"14px 8px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".875rem"}}>{name}</td>
                      <td style={{padding:"14px 8px",fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#40493d"}}>{qty}</td>
                      <td style={{padding:"14px 8px",fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#707a6c",fontStyle:"italic"}}>{price}</td>
                      <td style={{padding:"14px 8px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,color:"#0d631b",textAlign:"right"}}>{save}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {cartResult&&<div style={{marginTop:14,background:"#f0fdf4",borderLeft:"4px solid #0d631b",borderRadius:12,padding:"14px 18px",fontFamily:"'Be Vietnam Pro'",fontSize:".82rem",color:"#1c1c17",lineHeight:1.7,whiteSpace:"pre-line",animation:"fadeUp .4s ease"}}>{cartResult}</div>}

              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:20,marginTop:24,flexWrap:"wrap"}}>
                <div>
                  <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".14em",color:"#707a6c",marginBottom:4}}>Total Savings This Season</p>
                  <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"2.5rem",color:"#0d631b"}}>₹{((cartAcres||3)*824).toLocaleString("en-IN")}</p>
                </div>
                <Btn style={{display:"flex",alignItems:"center",gap:8,padding:"14px 28px"}}>
                  Order Now via Kisan ID<span className="mi" style={{fontSize:20}}>arrow_forward</span>
                </Btn>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 4: LAND LEASE ── */}
        <section style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .2s both"}}>
          <SectionHeader icon="landscape" title="Got Idle Land? Or Need Land to Farm?"/>

          <div className="resp-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20}}>
            {[
              { mode:"list", icon:"landscape", title:"I have land to lease", desc:"List your fallow plots and get verified tenants with automated agreements.", btnText:"List My Land", color:"#904c27" },
              { mode:"find", icon:"search_insights", title:"I need land to farm", desc:"Browse satellite-verified plots with rich soil history and fair rent prices.", btnText:"Find Land Near Me", color:"#0d631b" },
            ].map(card=>(
              <div key={card.mode} onClick={()=>setLandMode(m=>m===card.mode?null:card.mode)}
                style={{background:landMode===card.mode?"rgba(13,99,27,.06)":"#fff",border:`1.5px solid ${landMode===card.mode?"#0d631b":"#e8ede8"}`,borderRadius:24,padding:"28px",cursor:"pointer",transition:"all .2s",boxShadow:landMode===card.mode?"0 8px 32px rgba(13,99,27,.12)":"0 2px 12px rgba(13,99,27,.04)"}}>
                <span className="mi mif" style={{color:card.color,fontSize:48,marginBottom:12,display:"block"}}>{card.icon}</span>
                <h3 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.3rem",color:"#1c1c17",marginBottom:8}}>{card.title}</h3>
                <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#40493d",lineHeight:1.6,marginBottom:16}}>{card.desc}</p>
                <Btn secondary={card.mode==="list"} onClick={e=>{e.stopPropagation();setLandMode(card.mode);}}>{card.btnText}</Btn>
              </div>
            ))}
          </div>

          {/* Land forms */}
          {landMode&&(
            <div className="resp-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20,animation:"fadeUp .35s ease"}}>
              {landMode==="list"?(
                <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:20,padding:"24px",display:"flex",flexDirection:"column",gap:12}}>
                  <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,color:"#0d631b",fontSize:"1rem"}}>List Your Land</p>
                  <Inp placeholder="Your Name" value={llOwner} onChange={e=>setLlOwner(e.target.value)}/>
                  <Inp placeholder="Land size (acres)" type="number" value={llAcres} onChange={e=>setLlAcres(e.target.value)}/>
                  <Inp placeholder="District" value={llDist} onChange={e=>setLlDist(e.target.value)}/>
                  <select className="earn-sel" value={llSoil} onChange={e=>setLlSoil(e.target.value)}>
                    {["Loamy","Black Cotton","Sandy","Clay","Red Laterite"].map(s=><option key={s}>{s}</option>)}
                  </select>
                  <select className="earn-sel" value={llWater} onChange={e=>setLlWater(e.target.value)}>
                    {["Canal Irrigation","Borewell","Rain-fed only"].map(s=><option key={s}>{s}</option>)}
                  </select>
                  <Inp placeholder="Preferred crop" value={llCrop} onChange={e=>setLlCrop(e.target.value)}/>
                  <Btn secondary onClick={()=>handleLandAction("rent")} style={{width:"100%",justifyContent:"center",padding:"12px"}}>Get Fair Rent Estimate + Agreement</Btn>
                </div>
              ):(
                <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:20,padding:"24px",display:"flex",flexDirection:"column",gap:12}}>
                  <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,color:"#0d631b",fontSize:"1rem"}}>Find Land Near You</p>
                  <Inp placeholder="Your Name" value={flFarmer} onChange={e=>setFlFarmer(e.target.value)}/>
                  <Inp placeholder="Land needed (acres)" type="number" value={flAcres} onChange={e=>setFlAcres(e.target.value)}/>
                  <Inp placeholder="District" value={flDist} onChange={e=>setFlDist(e.target.value)}/>
                  <Inp placeholder="Crop you want to grow" value={flCrop} onChange={e=>setFlCrop(e.target.value)}/>
                  <Btn onClick={()=>handleLandAction("agreement")} style={{width:"100%",justifyContent:"center",padding:"12px"}}>Generate Lease Agreement</Btn>
                </div>
              )}

              {/* Active listing */}
              <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:20,padding:"24px",boxShadow:"0 4px 20px rgba(13,99,27,.06)"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}>
                  <span style={{width:10,height:10,background:"#0d631b",borderRadius:"50%",animation:"pulse 1.5s infinite",display:"inline-block"}}/>
                  <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".18em",color:"#707a6c"}}>Active Listing Near You</p>
                </div>
                <div style={{display:"flex",gap:16,marginBottom:16,flexWrap:"wrap"}}>
                  <div style={{width:140,height:110,borderRadius:12,overflow:"hidden",flexShrink:0}}>
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRDmEKSFRUS_0k0euFA4nZ6XRgPEb6EGXiuSdnFdCxNqteZI-hcx73bQntkTK50pVWEFb9ZX9FZMQcxt6ad_4O5_rG9pRnrVqEN09_VyoazukMR_dagliD_AXdgrqFvbtmhtghbzBd7Zr-8LsqDVTA_ag1jM_vUG7TAFaNIIPbJKq_0S2f6-kqjEdFFh_VIg0lnfSI_Xs3A-t-fjs1U_D2H4yFwyY6W4WPP9bhluaB9fr4mTUVSop6Nfqawuyyrr7PeSfFbtnnspU" alt="Farmland" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px 20px",flex:1}}>
                    {[["Location","Village Khanpur\n2.1 km away"],["Area","2.5 Acres"],["Soil Type","Good / Neutral"],["Rent","₹8,400/acre/season"]].map(([k,v])=>(
                      <div key={k}>
                        <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",color:"#707a6c",marginBottom:3}}>{k}</p>
                        <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".875rem",color:"#1c1c17",whiteSpace:"pre-line"}}>{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <Btn onClick={()=>handleLandAction("soil")} style={{width:"100%",justifyContent:"center",padding:"12px",background:"transparent",color:"#0d631b",border:"2px solid #0d631b",boxShadow:"none"}}>
                  View Soil Report + Agreement
                </Btn>
              </div>
            </div>
          )}

          {(landLoading||landResult)&&(
            <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderLeft:"4px solid #0d631b",borderRadius:18,padding:"20px 24px",animation:"fadeUp .4s ease"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span className="mi mif" style={{color:"#0d631b",fontSize:20}}>gavel</span>
                  <span style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,color:"#0d631b",fontSize:".72rem",textTransform:"uppercase",letterSpacing:".12em"}}>Land Analysis & Agreement</span>
                </div>
                {landResult&&(
                  <button onClick={()=>navigator.clipboard.writeText(landResult)} style={{background:"none",border:"none",cursor:"pointer",color:"#0d631b",fontFamily:"'Be Vietnam Pro'",fontWeight:700,fontSize:".75rem",display:"flex",alignItems:"center",gap:4}}>
                    <span className="mi" style={{fontSize:15}}>content_copy</span>Copy
                  </button>
                )}
              </div>
              {landLoading
                ?<p style={{fontFamily:"'Be Vietnam Pro'",color:"#0d631b",fontSize:".875rem",animation:"pulse 1.5s infinite"}}>⏳ Generating agreement...</p>
                :<p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#1c1c17",lineHeight:1.75,whiteSpace:"pre-line"}}>{landResult}</p>
              }
            </div>
          )}
        </section>

        {/* ── SECTION 5: CARBON COIN ── */}
        <section style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .24s both"}}>
          <SectionHeader icon="eco" title="Save the Air — Earn Real Money"/>
          <div className="resp-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:32}}>
            <div style={{display:"flex",flexDirection:"column",gap:16}}>
              {/* Burn vs Compost */}
              {[
                { icon:"local_fire_department", color:"#dc2626", bg:"rgba(220,38,38,.07)", border:"#dc2626", title:"Burn 3 acres stubble", sub:"1,200 kg CO2 released", earn:"₹0 earned", earnColor:"#dc2626" },
                { icon:"eco", color:"#16a34a", bg:"rgba(22,163,74,.07)", border:"#16a34a", title:"Compost 3 acres stubble", sub:"1,200 kg CO2 saved", earn:"+ ₹1,800 Coins", earnColor:"#16a34a" },
              ].map(card=>(
                <div key={card.title} style={{background:card.bg,borderRadius:18,padding:"20px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",borderLeft:`6px solid ${card.border}`,gap:16}}>
                  <div style={{display:"flex",alignItems:"center",gap:14}}>
                    <span className="mi mif" style={{color:card.color,fontSize:36}}>{card.icon}</span>
                    <div>
                      <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".95rem",color:"#1c1c17"}}>{card.title}</p>
                      <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".8rem",color:"#40493d"}}>{card.sub}</p>
                    </div>
                  </div>
                  <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"1.2rem",color:card.earnColor,whiteSpace:"nowrap"}}>{card.earn}</p>
                </div>
              ))}

              {/* Calculator */}
              <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:18,padding:"20px 24px"}}>
                <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".95rem",color:"#1c1c17",marginBottom:14}}>Calculate Your Carbon Coins</p>
                <div style={{display:"flex",gap:10,marginBottom:14,flexWrap:"wrap"}}>
                  <select className="earn-sel" style={{flex:1,minWidth:140}} value={carbonType} onChange={e=>setCarbonType(e.target.value)}>
                    {WASTE_TYPES.map(t=><option key={t}>{t}</option>)}
                  </select>
                  <Inp placeholder="Tonnes" type="number" value={carbonWeight} onChange={e=>setCarbonWeight(e.target.value)} style={{width:90}}/>
                  <Btn onClick={calcCarbon} style={{padding:"9px 20px"}}>Calculate</Btn>
                </div>
                {carbonCalc&&(
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,animation:"fadeUp .4s ease"}}>
                    {[["CO2 Saved",`${carbonCalc.co2} kg`],["Coins Earned",`${carbonCalc.coins.toLocaleString("en-IN")} pts`],["Cash Value",`₹${carbonCalc.cash.toLocaleString("en-IN")}`]].map(([label,val])=>(
                      <div key={label} style={{background:"#f7f9f7",border:"1.5px solid #e8ede8",borderRadius:12,padding:"12px 10px",textAlign:"center"}}>
                        <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:"#707a6c",marginBottom:4}}>{label}</p>
                        <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"1.1rem",color:"#0d631b"}}>{val}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Carbon Wallet */}
            <div style={{background:"linear-gradient(135deg,#064e3b,#065f46)",borderRadius:24,padding:"32px",color:"#fff",position:"relative",overflow:"hidden",boxShadow:"0 16px 48px rgba(6,78,59,.3)"}}>
              <div style={{position:"absolute",top:-40,right:-40,width:160,height:160,background:"rgba(255,255,255,.04)",borderRadius:"50%"}}/>
              <div style={{position:"relative",zIndex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:32}}>
                  <div>
                    <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".18em",color:"rgba(167,243,208,.8)",marginBottom:6}}>Your Live Environmental Impact</p>
                    <h4 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.4rem",color:"#fff"}}>Carbon Coin Wallet</h4>
                  </div>
                  <span className="mi mif" style={{color:"#f8bd2a",fontSize:40}}>generating_tokens</span>
                </div>

                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:32}}>
                  {[["CO2 Saved",`${walletCo2} kg`],["Coins Earned",`${walletCoins.toLocaleString("en-IN")} pts`],["Cash Value",`₹${walletCoins.toLocaleString("en-IN")}`]].map(([label,val],i)=>(
                    <div key={label} style={{textAlign:"center",borderRight:i<2?"1px solid rgba(255,255,255,.12)":"none",paddingRight:i<2?8:0}}>
                      <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".6rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:"rgba(167,243,208,.7)",marginBottom:6}}>{label}</p>
                      <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"1.2rem",color:"#fff"}}>{val}</p>
                    </div>
                  ))}
                </div>

                <div style={{display:"flex",gap:12}}>
                  <button style={{flex:1,background:"#fff",color:"#064e3b",border:"none",borderRadius:9999,padding:"12px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".82rem",cursor:"pointer",transition:"background .2s"}}
                    onMouseEnter={e=>e.currentTarget.style.background="#f0fdf4"} onMouseLeave={e=>e.currentTarget.style.background="#fff"}
                    onClick={()=>alert("UPI Redemption:\n\nUPI ID: carboncoin@ecosentinel\n\nOr visit your nearest CSC centre with Aadhaar + Farmer ID.")}>
                    Redeem as Cash — UPI
                  </button>
                  <button style={{flex:1,background:"rgba(255,255,255,.1)",color:"#fff",border:"1px solid rgba(255,255,255,.3)",borderRadius:9999,padding:"12px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".82rem",cursor:"pointer",transition:"background .2s"}}
                    onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,.2)"} onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.1)"}>
                    Redeem as Inputs
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="bot-nav" style={{display:"none",position:"fixed",bottom:0,left:0,width:"100%",zIndex:50,justifyContent:"space-around",alignItems:"center",padding:"10px 8px 18px",background:"rgba(10,26,14,.95)",backdropFilter:"blur(20px)",borderRadius:"24px 24px 0 0"}}>
        {[{icon:"home",label:"Home",path:"/dashboard"},{icon:"trending_up",label:"AgriTrend",path:"/agritrend"},{icon:"storefront",label:"Earn More",path:"/earn-more",active:true},{icon:"policy",label:"Schemes",path:"/scheme-radar"},{icon:"psychology",label:"AI",path:"/ask-krishi-ai"}].map(item=>(
          <button key={item.path} onClick={()=>navigate(item.path)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:item.active?"rgba(74,222,128,.12)":"transparent",border:"none",borderRadius:14,padding:"8px 12px",cursor:"pointer"}}>
            <span className="mi mif" style={{fontSize:22,color:item.active?"#4ade80":"rgba(255,255,255,.45)"}}>{item.icon}</span>
            <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".6rem",fontWeight:700,color:item.active?"#4ade80":"rgba(255,255,255,.45)"}}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Voice FAB */}
      <div style={{position:"fixed",right:24,bottom:32,zIndex:40}}>
        {isListening&&<div style={{position:"absolute",inset:0,borderRadius:"50%",background:"rgba(220,38,38,.2)",animation:"pulse 1s infinite"}}/>}
        <button onClick={toggleVoice} style={{width:58,height:58,borderRadius:"50%",background:isListening?"#dc2626":"#904c27",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 32px rgba(144,76,39,.35)",transition:"transform .2s,background .3s",position:"relative"}}
          onMouseEnter={e=>e.currentTarget.style.transform="scale(1.1)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
          <span className="mi mif" style={{color:"#fff",fontSize:26}}>{isListening?"mic_off":"mic"}</span>
        </button>
      </div>
    </>
  );
}