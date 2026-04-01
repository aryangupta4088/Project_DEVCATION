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

// ── WORKER CARD ────────────────────────────────────────────────────────────
function WorkerCard({ name, skill, badge, rating, reviews, distance, wage, img }) {
  const [booked, setBooked] = useState(false);
  return (
    <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:20,padding:"20px 24px",display:"flex",gap:20,alignItems:"flex-start",transition:"box-shadow .2s",boxShadow:"0 2px 12px rgba(13,99,27,0.04)"}}
      onMouseEnter={e=>e.currentTarget.style.boxShadow="0 12px 36px rgba(13,99,27,0.1)"}
      onMouseLeave={e=>e.currentTarget.style.boxShadow="0 2px 12px rgba(13,99,27,0.04)"}
    >
      <div style={{width:64,height:64,borderRadius:"50%",overflow:"hidden",border:"2.5px solid rgba(13,99,27,0.2)",flexShrink:0}}>
        <img src={img} alt={name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
      </div>
      <div style={{flex:1}}>
        <div style={{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",marginBottom:6}}>
          <span style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1rem",color:"#1c1c17"}}>{name}</span>
          <span style={{background:"rgba(13,99,27,0.08)",color:"#0d631b",fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",padding:"3px 10px",borderRadius:9999}}>{badge}</span>
          <span style={{background:"rgba(144,76,39,0.08)",color:"#783916",fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,padding:"3px 10px",borderRadius:9999,display:"flex",alignItems:"center",gap:4}}>
            <span className="mi mif" style={{fontSize:12}}>verified_user</span>e-Shram Verified
          </span>
        </div>
        <div style={{display:"flex",gap:16,marginBottom:12}}>
          <span style={{display:"flex",alignItems:"center",gap:4,fontFamily:"'Be Vietnam Pro'",fontSize:".8rem",color:"#40493d"}}>
            <span className="mi mif" style={{color:"#f8bd2a",fontSize:16}}>star</span>{rating} ({reviews})
          </span>
          <span style={{display:"flex",alignItems:"center",gap:4,fontFamily:"'Be Vietnam Pro'",fontSize:".8rem",color:"#40493d"}}>
            <span className="mi" style={{fontSize:16}}>location_on</span>{distance}
          </span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:20,flexWrap:"wrap"}}>
          <div>
            <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:"#707a6c"}}>Daily Wage</p>
            <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.1rem",color:"#0d631b"}}>₹{wage}/day</p>
          </div>
          <button
            onClick={()=>setBooked(b=>!b)}
            style={{background:booked?"#e8f5e9":"#904c27",color:booked?"#0d631b":"#fff",border:booked?"2px solid #0d631b":"none",borderRadius:9999,padding:"9px 20px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".8rem",cursor:"pointer",display:"flex",alignItems:"center",gap:8,transition:"all .2s"}}
          >
            <span className="mi mif" style={{fontSize:16}}>{booked?"check_circle":"phone_in_talk"}</span>
            {booked?"Booked ✓":"Book Worker"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── PEST MAP (Leaflet via CDN script tag) ──────────────────────────────────
function PestMap() {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (mapInstanceRef.current) return;

    // Load Leaflet CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    // Load Leaflet JS
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => initMap();
    document.head.appendChild(script);

    function initMap(lat = 30.9010, lng = 75.8573) {
      if (!mapRef.current || mapInstanceRef.current) return;
      const L = window.L;
      const map = L.map(mapRef.current, { zoomControl: true, scrollWheelZoom: false }).setView([lat, lng], 13);
      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors", maxZoom: 18,
      }).addTo(map);

      const pestReports = [
        { lat: lat+0.019, lng: lng+0.013, pest: "Yellow Rust",  crop: "Wheat",   severity: "danger",  dist: "1.2km" },
        { lat: lat-0.016, lng: lng-0.033, pest: "Aphid Attack", crop: "Mustard", severity: "warning", dist: "3.8km" },
        { lat: lat+0.009, lng: lng+0.032, pest: "Stem Borer",   crop: "Paddy",   severity: "warning", dist: "2.1km" },
        { lat: lat-0.006, lng: lng-0.051, pest: "White Fly",    crop: "Cotton",  severity: "danger",  dist: "4.5km" },
      ];

      const homeIcon = L.divIcon({ className:"", html:`<div style="background:#0d631b;border:3px solid white;border-radius:50%;width:18px;height:18px;box-shadow:0 4px 12px rgba(13,99,27,.4);"></div>`, iconSize:[18,18], iconAnchor:[9,9] });
      L.marker([lat, lng], { icon: homeIcon }).addTo(map)
        .bindPopup(`<div style="font-family:'Be Vietnam Pro',sans-serif;"><b style="color:#0d631b;">🏠 Your Farm</b><br/><span style="font-size:12px;color:#40493d;">Current Location — Safe Zone</span></div>`)
        .openPopup();

      pestReports.forEach(r => {
        const isDanger = r.severity === "danger";
        const markerDiv = `<div style="background:${isDanger?"#ba1a1a":"#f8bd2a"};border:3px solid white;border-radius:50%;width:${isDanger?16:14}px;height:${isDanger?16:14}px;box-shadow:0 0 0 4px ${isDanger?"rgba(186,26,26,.3)":"rgba(248,189,42,.3)"};"></div>`;
        const icon = L.divIcon({ className:"", html:markerDiv, iconSize:[16,16], iconAnchor:[8,8] });
        L.marker([r.lat, r.lng], { icon }).addTo(map)
          .bindPopup(`<div style="font-family:'Be Vietnam Pro',sans-serif;min-width:160px;"><b style="color:${isDanger?"#ba1a1a":"#6e5100"};">${isDanger?"🔴":"🟡"} ${r.pest}</b><br/><span style="font-size:12px;color:#40493d;">Crop: ${r.crop}</span><br/><span style="font-size:11px;color:#707a6c;">${r.dist} from your farm</span></div>`);
        if (isDanger) L.circle([r.lat, r.lng], { color:"#ba1a1a", fillColor:"#ba1a1a", fillOpacity:.08, radius:800, weight:1 }).addTo(map);
      });
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => { if (window.L) initMap(pos.coords.latitude, pos.coords.longitude); },
        () => { if (window.L) initMap(); },
        { timeout: 8000 }
      );
    } else if (window.L) initMap();

    return () => { if (mapInstanceRef.current) { mapInstanceRef.current.remove(); mapInstanceRef.current = null; } };
  }, []);

  return <div ref={mapRef} style={{height:380,width:"100%",borderRadius:16,zIndex:1}}/>;
}

// ── MAIN PAGE ──────────────────────────────────────────────────────────────
export default function DiagnoseProtect() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // Scan state
  const [scanState, setScanState] = useState("idle"); // idle | loading | result | error
  const [scanImage, setScanImage] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [fileName, setFileName] = useState(null);

  // Community pulse
  const [treatmentResult, setTreatmentResult] = useState(null);
  const [treatmentLoading, setTreatmentLoading] = useState(false);
  const [reportFormOpen, setReportFormOpen] = useState(false);
  const [reportPest, setReportPest] = useState("");
  const [reportCrop, setReportCrop] = useState("");
  const [reportDistrict, setReportDistrict] = useState("");
  const [reportMsg, setReportMsg] = useState(null);

  // Worker section
  const [workerTask, setWorkerTask] = useState("Harvesting");
  const [workerCrop, setWorkerCrop] = useState("");
  const [workerDistrict, setWorkerDistrict] = useState("");
  const [workerDays, setWorkerDays] = useState("");
  const [workerResult, setWorkerResult] = useState(null);
  const [workerLoading, setWorkerLoading] = useState(false);

  // Voice
  const [isListening, setIsListening] = useState(false);
  const recogRef = useRef(null);

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => setScanImage(ev.target.result);
    reader.readAsDataURL(file);
    performScan(file);
  }

  function performScan(file) {
    setScanState("loading");
    setScanResult(null);
    // Demo — backend team will replace with real /api/scan call
    setTimeout(() => {
      setScanState("result");
      setScanResult({
        title: "Early Blight",
        subtitle: "Alternaria solani",
        badge: "Moderate — Act within 48 hours",
        body: "Early Blight detected on your crop.\n\n• Apply Mancozeb 75% WP @ 2g per litre of water\n• Spray early morning or late evening\n• Remove and destroy infected leaves immediately\n• Repeat after 7–10 days if symptoms persist\n• Estimated cost: ₹180–220 per acre",
      });
    }, 2200);
  }

  function handleTreatmentGuide() {
    setTreatmentLoading(true);
    setTreatmentResult(null);
    // Demo response — backend team wires real API
    setTimeout(() => {
      setTreatmentResult("Yellow Rust Preventive Guide:\n\n1. Apply Propiconazole 25% EC @ 200ml/acre in 200L water\n2. Spray early morning when wind is low\n3. Repeat after 10 days if new symptoms appear\n4. Cost per acre: ₹380–420\n5. Available at IFFCO outlet 4km from your district");
      setTreatmentLoading(false);
    }, 1400);
  }

  function handleSubmitReport() {
    if (!reportPest || !reportCrop || !reportDistrict) { alert("Please fill all fields"); return; }
    setTimeout(() => {
      setReportMsg("✅ Reported! 3 similar reports in your district. Zone Alert triggered. Stay alert!");
      setReportFormOpen(false);
    }, 800);
  }

  function handleFindWorkers() {
    setWorkerLoading(true);
    setWorkerResult(null);
    setTimeout(() => {
      setWorkerResult(`Best workers for ${workerTask || "Harvesting"} in ${workerDistrict || "your district"}:\n\n• Suresh Kumar — Wheat specialist, ₹550/day, 4.9★, 2.4km away\n• Ramkali Devi — Pesticide expert, ₹480/day, 4.7★, 0.8km away\n• Anil Yadav — Drone Pilot, ₹1200/day, 5.0★, 5.5km away\n\n💡 Book at least 3 days in advance during harvest season.`);
      setWorkerLoading(false);
    }, 1200);
  }

  function toggleVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Voice not supported. Use Chrome."); return; }
    if (isListening) { recogRef.current?.stop(); setIsListening(false); return; }
    const r = new SR();
    r.lang = "hi-IN";
    recogRef.current = r;
    setIsListening(true);
    r.onresult = (e) => {
      const spoken = e.results[0][0].transcript;
      setTreatmentResult(`🎙️ "${spoken}"\n\nYour query has been noted. Backend AI will respond with crop disease treatment advice. Make sure backend is running.`);
      setIsListening(false);
    };
    r.onerror = () => setIsListening(false);
    r.onend = () => setIsListening(false);
    r.start();
  }

  const S = (obj) => obj; // passthrough style helper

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
        .loading-pulse{animation:pulse 1.5s infinite;}
        .inp{border:1.5px solid #bfcaba;border-radius:9999px;padding:9px 16px;font-family:'Be Vietnam Pro',sans-serif;font-size:.875rem;color:#1c1c17;background:#fff;outline:none;transition:border-color .2s;width:100%;}
        .inp:focus{border-color:#0d631b;box-shadow:0 0 0 3px rgba(13,99,27,.1);}
        .inp::placeholder{color:#a0a89d;}
        .sel{border:1.5px solid #bfcaba;border-radius:12px;padding:9px 14px;font-family:'Be Vietnam Pro',sans-serif;font-size:.875rem;color:#1c1c17;background:#fff;outline:none;width:100%;}
        .dashed-upload{border:2.5px dashed rgba(13,99,27,.25);background:rgba(13,99,27,.03);border-radius:20px;transition:background .2s,border-color .2s;cursor:pointer;}
        .dashed-upload:hover{background:rgba(13,99,27,.07);border-color:rgba(13,99,27,.4);}
        @keyframes spin{to{transform:rotate(360deg)}}
        .spin{animation:spin .8s linear infinite;}
        .section-title{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:1.4rem;color:#1c1c17;display:flex;align-items:center;gap:10px;}
        @media(max-width:768px){.bot-nav{display:flex!important;}.lg-grid{grid-template-columns:1fr!important;}}
        ::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-thumb{background:#bfcaba;border-radius:10px;}
      `}</style>

      <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",background:"#f7f9f7"}}/>

      <Navbar activePage="Diagnose & Protect"/>

      {/* Hidden file input */}
      <input ref={fileInputRef} type="file" accept="image/*" style={{display:"none"}} onChange={handleFileChange}/>

      <main style={{paddingTop:92,paddingBottom:120,paddingLeft:24,paddingRight:24,maxWidth:900,margin:"0 auto",minHeight:"100vh",position:"relative",zIndex:10,display:"flex",flexDirection:"column",gap:60}}>

        {/* PAGE HEADER */}
        <section style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) both"}}>
          <h2 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:900,fontSize:"clamp(2rem,5vw,3rem)",color:"#1c1c17",marginBottom:8}}>Diagnose and Protect</h2>
          <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:"1rem",color:"#40493d"}}>Catch disease early, stay alert, find help fast.</p>
        </section>

        {/* ── SECTION 1: AGRI-LENS ── */}
        <section style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .08s both"}}>
          <div className="section-title" style={{marginBottom:24}}>
            <span className="mi mif" style={{color:"#0d631b",fontSize:28}}>filter_center_focus</span>
            Agri-Lens Diagnosis
          </div>

          {/* Upload Box */}
          {scanState === "idle" && (
            <div className="dashed-upload" style={{padding:"48px 24px",display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",gap:20}}
              onClick={()=>fileInputRef.current?.click()}>
              <div style={{width:72,height:72,background:"rgba(13,99,27,.1)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span className="mi mif" style={{color:"#0d631b",fontSize:36}}>photo_camera</span>
              </div>
              <div>
                <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.1rem",color:"#1c1c17",marginBottom:6}}>Scan your leaf or crop</p>
                <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".85rem",color:"#40493d",maxWidth:320,lineHeight:1.6}}>Our AI identifies thousands of pests and diseases instantly from a photo.</p>
              </div>
              <div style={{display:"flex",gap:12,flexWrap:"wrap",justifyContent:"center"}}>
                <button onClick={e=>{e.stopPropagation();fileInputRef.current?.setAttribute("capture","environment");fileInputRef.current?.click();}}
                  style={{background:"#0d631b",color:"#fff",border:"none",borderRadius:9999,padding:"12px 28px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".85rem",cursor:"pointer",display:"flex",alignItems:"center",gap:8,boxShadow:"0 4px 16px rgba(13,99,27,.25)"}}>
                  <span className="mi mif" style={{fontSize:18}}>camera</span>Use Camera
                </button>
                <button onClick={e=>{e.stopPropagation();fileInputRef.current?.removeAttribute("capture");fileInputRef.current?.click();}}
                  style={{background:"#fff",color:"#0d631b",border:"1.5px solid rgba(13,99,27,.25)",borderRadius:9999,padding:"12px 28px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".85rem",cursor:"pointer",display:"flex",alignItems:"center",gap:8}}>
                  <span className="mi mif" style={{fontSize:18}}>upload</span>Upload Photo
                </button>
              </div>
            </div>
          )}

          {/* Loading */}
          {scanState === "loading" && (
            <div style={{background:"rgba(13,99,27,.05)",border:"1px solid rgba(13,99,27,.15)",borderRadius:20,padding:"40px",textAlign:"center",animation:"fadeUp .4s ease"}}>
              <div style={{width:64,height:64,borderRadius:"50%",background:"rgba(13,99,27,.1)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
                <span className="mi mif spin" style={{color:"#0d631b",fontSize:30}}>biotech</span>
              </div>
              <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,color:"#0d631b",fontSize:"1.05rem",marginBottom:6}}>Analysing your crop image...</p>
              <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".85rem",color:"#40493d"}}>AI is checking for 500+ diseases and pests</p>
            </div>
          )}

          {/* Scan Result */}
          {scanState === "result" && scanResult && (
            <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderLeft:"4px solid #0d631b",borderRadius:20,padding:"24px",display:"flex",gap:20,flexWrap:"wrap",animation:"fadeUp .4s ease",boxShadow:"0 8px 32px rgba(13,99,27,.08)"}}>
              {scanImage && (
                <div style={{width:160,height:160,borderRadius:14,overflow:"hidden",flexShrink:0,background:"#e8ede8"}}>
                  <img src={scanImage} alt="Scanned" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                </div>
              )}
              <div style={{flex:1,minWidth:220}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,flexWrap:"wrap",marginBottom:10}}>
                  <div>
                    <h4 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.3rem",color:"#1c1c17"}}>{scanResult.title}</h4>
                    <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".8rem",color:"#707a6c",fontStyle:"italic"}}>{scanResult.subtitle}</p>
                  </div>
                  <span style={{background:"rgba(248,189,42,.2)",color:"#6e5100",fontFamily:"'Be Vietnam Pro'",fontSize:".7rem",fontWeight:700,padding:"5px 14px",borderRadius:9999,display:"flex",alignItems:"center",gap:6,whiteSpace:"nowrap"}}>
                    <span style={{width:7,height:7,background:"#904c27",borderRadius:"50%",display:"inline-block"}}/>
                    {scanResult.badge}
                  </span>
                </div>
                <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".85rem",color:"#1c1c17",lineHeight:1.75,whiteSpace:"pre-line",marginBottom:14}}>{scanResult.body}</p>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,paddingTop:12,borderTop:"1px solid #e8ede8"}}>
                  <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".78rem",color:"#40493d",display:"flex",alignItems:"center",gap:6}}>
                    <span className="mi mif" style={{color:"#0d631b",fontSize:16}}>store</span>Medicine available at nearby agri shops.
                  </span>
                  <button onClick={()=>{setScanState("idle");setScanImage(null);setFileName(null);setScanResult(null);}}
                    style={{background:"rgba(13,99,27,.07)",color:"#0d631b",border:"none",borderRadius:9999,padding:"7px 16px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".75rem",cursor:"pointer"}}>
                    Scan Another
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Static Example (default) */}
          {scanState === "idle" && (
            <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:20,padding:"24px",display:"flex",gap:20,flexWrap:"wrap",marginTop:16,boxShadow:"0 2px 12px rgba(13,99,27,.04)"}}>
              <div style={{width:160,height:160,borderRadius:14,overflow:"hidden",flexShrink:0}}>
                <img alt="Yellow Rust example" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALli6zp8LTm2fuvL8umI6HghlBxLcU5HQByvPGYKPoC04jgQ2yjVNAdqCHooU7ONlx1LQRp9sWoXlU75U1Rso94nfAFBFheRMJSFOpobAIaWb2RufU8zgCd8N1zkuqKCSlaqsnm0DW3W4O_vfeGPMCtz2pjKpIU_pEkinskU2moSfxq5J48bKPbXwyfVwUFNUc2fbQnbKq7t818rUJQkx49LrNrrgPE19_XBmcugkUOvpKptYpfV2roVsajPutPCTtnkDWRdqYsbs" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
              </div>
              <div style={{flex:1,minWidth:220}}>
                <h4 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.2rem",color:"#1c1c17",marginBottom:4}}>Yellow Rust <span style={{fontWeight:400,fontSize:".85rem",color:"#707a6c"}}>(Example)</span></h4>
                <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".8rem",color:"#707a6c",fontStyle:"italic",marginBottom:12}}>Puccinia striiformis</p>
                <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:12}}>
                  {["Apply Propiconazole 25% EC @ 200ml per acre in 200L water.","Spray early morning or late evening when wind speed is low.","Repeat after 10 days if symptoms persist on new leaves."].map((step,i)=>(
                    <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                      <span style={{width:22,height:22,borderRadius:"50%",background:"#f1eee6",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".7rem",color:"#1c1c17",flexShrink:0}}>{i+1}</span>
                      <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".85rem",color:"#1c1c17",lineHeight:1.5}}>{step}</span>
                    </div>
                  ))}
                </div>
                <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".75rem",color:"#707a6c",fontStyle:"italic"}}>↑ Upload your crop photo above to get a real diagnosis</p>
              </div>
            </div>
          )}
        </section>

        {/* ── SECTION 2: COMMUNITY PULSE ── */}
        <section style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .16s both"}}>
          <div className="section-title" style={{marginBottom:24}}>
            <span className="mi mif" style={{color:"#904c27",fontSize:28}}>distance</span>
            Community Pulse
          </div>

          <div className="lg-grid" style={{display:"grid",gridTemplateColumns:"1fr 360px",gap:24,alignItems:"start"}}>
            {/* Map */}
            <div style={{borderRadius:16,overflow:"hidden",boxShadow:"0 4px 20px rgba(13,99,27,.08)",position:"relative"}}>
              <PestMap/>
              <div style={{position:"absolute",top:12,left:12,zIndex:10,background:"rgba(255,255,255,.92)",backdropFilter:"blur(8px)",padding:"6px 14px",borderRadius:9999,fontSize:".72rem",fontFamily:"'Be Vietnam Pro'",fontWeight:700,color:"#0d631b",display:"flex",alignItems:"center",gap:6,boxShadow:"0 2px 8px rgba(0,0,0,.1)"}}>
                <span className="mi" style={{fontSize:14}}>my_location</span>Live Location Map
              </div>
            </div>

            {/* Alert cards */}
            <div style={{display:"flex",flexDirection:"column",gap:16}}>
              {/* Zone alert */}
              <div style={{background:"rgba(186,26,26,.07)",border:"1.5px solid rgba(186,26,26,.2)",borderLeft:"6px solid #ba1a1a",borderRadius:18,padding:"20px"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                  <span className="mi mif" style={{color:"#ba1a1a",fontSize:20}}>warning</span>
                  <span style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".72rem",color:"#ba1a1a",textTransform:"uppercase",letterSpacing:".12em"}}>Zone Alert</span>
                </div>
                <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#1c1c17",lineHeight:1.6,marginBottom:14}}>
                  Yellow Rust reported on 4 farms within 5km. Immediate preventive spraying recommended for wheat varieties.
                </p>
                <button onClick={handleTreatmentGuide} style={{width:"100%",background:"#ba1a1a",color:"#fff",border:"none",borderRadius:9999,padding:"11px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".82rem",cursor:"pointer",transition:"opacity .2s"}}
                  onMouseEnter={e=>e.currentTarget.style.opacity=".88"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                  {treatmentLoading?"Loading guide...":"See Preventive Treatment Guide"}
                </button>
              </div>

              {/* Treatment result */}
              {(treatmentLoading||treatmentResult)&&(
                <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderLeft:"4px solid #0d631b",borderRadius:16,padding:"16px 18px",animation:"fadeUp .4s ease"}}>
                  {treatmentLoading
                    ?<p className="loading-pulse" style={{fontFamily:"'Be Vietnam Pro'",color:"#0d631b",fontSize:".85rem"}}>⏳ Getting treatment guide...</p>
                    :<p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".85rem",color:"#1c1c17",lineHeight:1.7,whiteSpace:"pre-line"}}>{treatmentResult}</p>
                  }
                </div>
              )}

              {/* Report form */}
              {reportFormOpen&&(
                <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:16,padding:"18px",display:"flex",flexDirection:"column",gap:10,animation:"fadeUp .3s ease"}}>
                  <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".9rem",color:"#1c1c17"}}>Report Pest/Disease</p>
                  <input className="inp" placeholder="Pest/Disease name" value={reportPest} onChange={e=>setReportPest(e.target.value)}/>
                  <input className="inp" placeholder="Crop affected" value={reportCrop} onChange={e=>setReportCrop(e.target.value)}/>
                  <input className="inp" placeholder="Your District" value={reportDistrict} onChange={e=>setReportDistrict(e.target.value)}/>
                  <button onClick={handleSubmitReport} style={{background:"#904c27",color:"#fff",border:"none",borderRadius:9999,padding:"10px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".82rem",cursor:"pointer"}}>Submit Report</button>
                  {reportMsg&&<p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".8rem",color:"#0d631b"}}>{reportMsg}</p>}
                </div>
              )}

              {/* Report button */}
              <button onClick={()=>setReportFormOpen(o=>!o)} style={{width:"100%",background:"#fff",border:"2px solid #e8ede8",borderRadius:9999,padding:"13px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".82rem",color:"#1c1c17",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"border-color .2s,background .2s"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="#904c27";e.currentTarget.style.background="rgba(144,76,39,.04)";}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="#e8ede8";e.currentTarget.style.background="#fff";}}>
                <span className="mi mif" style={{color:"#904c27",fontSize:18}}>report_problem</span>
                {reportFormOpen?"Cancel Report":"Report a pest on my farm"}
              </button>
            </div>
          </div>
        </section>

        {/* ── SECTION 3: KISAN-SETU ── */}
        <section style={{animation:"fadeUp .6s cubic-bezier(.22,1,.36,1) .24s both"}}>
          <div className="section-title" style={{marginBottom:24}}>
            <span className="mi mif" style={{color:"#6e5100",fontSize:28}}>groups</span>
            Kisan-Setu: Marketplace
          </div>

          {/* Harvest banner */}
          <div style={{background:"linear-gradient(135deg,#0d631b,#1b6d24)",borderRadius:20,padding:"28px 32px",color:"#fff",display:"flex",justifyContent:"space-between",alignItems:"center",gap:20,flexWrap:"wrap",marginBottom:24,position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",right:-20,top:-20,width:120,height:120,background:"rgba(255,255,255,.05)",borderRadius:"50%"}}/>
            <div style={{position:"relative",zIndex:1}}>
              <h4 style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1.2rem",marginBottom:6}}>Harvest season starts in 18 days.</h4>
              <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"rgba(255,255,255,.75)",lineHeight:1.5}}>Demand for skilled laborers is rising. Book verified workers now.</p>
            </div>
            <button onClick={handleFindWorkers} style={{background:"#f8bd2a",color:"#261a00",border:"none",borderRadius:9999,padding:"12px 28px",fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:".88rem",cursor:"pointer",whiteSpace:"nowrap",position:"relative",zIndex:1,transition:"transform .2s"}}
              onMouseEnter={e=>e.currentTarget.style.transform="scale(1.05)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
              Find Workers Now
            </button>
          </div>

          {/* Worker result */}
          {(workerLoading||workerResult)&&(
            <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderLeft:"4px solid #0d631b",borderRadius:16,padding:"18px 22px",marginBottom:20,animation:"fadeUp .4s ease"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                <span className="mi mif" style={{color:"#0d631b",fontSize:18}}>groups</span>
                <span style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:700,color:"#0d631b",fontSize:".72rem",textTransform:"uppercase",letterSpacing:".12em"}}>AI Worker Recommendation</span>
              </div>
              {workerLoading
                ?<p className="loading-pulse" style={{fontFamily:"'Be Vietnam Pro'",color:"#0d631b",fontSize:".875rem"}}>⏳ Finding best workers...</p>
                :<p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".875rem",color:"#1c1c17",lineHeight:1.7,whiteSpace:"pre-line"}}>{workerResult}</p>
              }
            </div>
          )}

          <div className="lg-grid" style={{display:"grid",gridTemplateColumns:"280px 1fr",gap:24,alignItems:"start"}}>
            {/* Worker form */}
            <div style={{background:"#fff",border:"1.5px solid #e8ede8",borderRadius:20,padding:"24px",display:"flex",flexDirection:"column",gap:14,boxShadow:"0 2px 12px rgba(13,99,27,.04)"}}>
              <p style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:"1rem",color:"#1c1c17"}}>Post a Worker Request</p>
              <div>
                <p style={{fontFamily:"'Be Vietnam Pro'",fontSize:".65rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".12em",color:"#707a6c",marginBottom:6}}>Task Type</p>
                <select className="sel" value={workerTask} onChange={e=>setWorkerTask(e.target.value)}>
                  {["Harvesting","Spraying","Sowing","Tractor Plowing","Drone Spraying"].map(t=><option key={t}>{t}</option>)}
                </select>
              </div>
              <input className="inp" style={{borderRadius:12}} placeholder="Crop (e.g. Wheat)" value={workerCrop} onChange={e=>setWorkerCrop(e.target.value)}/>
              <input className="inp" style={{borderRadius:12}} placeholder="District (e.g. Ludhiana)" value={workerDistrict} onChange={e=>setWorkerDistrict(e.target.value)}/>
              <input className="inp" style={{borderRadius:12}} placeholder="Days needed (e.g. 3)" type="number" value={workerDays} onChange={e=>setWorkerDays(e.target.value)}/>
              <button onClick={handleFindWorkers} style={{background:"#0d631b",color:"#fff",border:"none",borderRadius:9999,padding:"12px",fontFamily:"'Plus Jakarta Sans'",fontWeight:700,fontSize:".85rem",cursor:"pointer",boxShadow:"0 4px 16px rgba(13,99,27,.25)",transition:"transform .2s"}}
                onMouseEnter={e=>e.currentTarget.style.transform="scale(1.03)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                Post Requirement
              </button>
            </div>

            {/* Worker profiles */}
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <WorkerCard name="Suresh Kumar"  badge="Wheat Specialist"   rating="4.9" reviews="124" distance="2.4 km" wage="550"  img="https://lh3.googleusercontent.com/aida-public/AB6AXuAMMw_Hv_XTcwi72FKUnFd8ncs2Gb7wAQLnnuBQdhDipNMZ18S47_wpASjrCoEOQOLt-dfMqggAz9nDLwhkGIbe9_6JwK7whjuHSoKgOI_aTwPmtzQqTB7cdmcr8UXa1rZ3RV00U9BDZiNmXSeazHTKzWxPY5CJCt_TsMle4LzL2hNVftIJYiZp0IfNaMDIb-Im5YsiqI3rBKjk7nFMZ8zD-XFXTyJSZFH9QqudRNIS4vO5bftvSfLpazQ49KXbUFk97tAK5uI4MZ8"/>
              <WorkerCard name="Ramkali Devi"  badge="Pesticide Spray"    rating="4.7" reviews="89"  distance="0.8 km" wage="480"  img="https://lh3.googleusercontent.com/aida-public/AB6AXuDWt3YEA_aUvIYHxkvQA-A1DDdsoeFbvZX3Ft2_emkbRIfbRvhwEqivkemprhNKQWfPt96dkVt06PalVrb3vPGwFmEnB8ekhSVKp7ifLMrCmYJfdEyyMJJD_cffNlnQikZA6SqKZcgd5Pk5bqg0cJXxESMuv0MR153TNfzbviFGObZ1S3ZrR-g8mdYg8fb73E6w9GtLspkIalenud_sNEVCfhyzZOctlofKieeICim_VEtPyH7rQifdauuh-k64RqaS1w1qWetQi_w"/>
              <WorkerCard name="Anil Yadav"    badge="Drone Pilot"        rating="5.0" reviews="42"  distance="5.5 km" wage="1200" img="https://lh3.googleusercontent.com/aida-public/AB6AXuADsCEq_TXCljc24VGeLp3nJ8r-7sFTXul7dtXfbR5uNYhpA29wAkuBcSp4LcdS0Q3Pi53azgh-FCuYAoi3cb4_qi5CqtSMiH1zPcnbfb1k0WMVjSIbzAoWoiIt_8kHJNhQAyZPpJYFspqV9JhnAOsTJgg8Y0O14GNS55dSCT01sdlVLQsvUyhoNKmFq3LABPI5lbQ8p7KO9gCVtaFIWRpGZrw-aRMXciDCzCDtKOIWvtHQaB7qpBf2BECt9-RxO5YzVOUbHIWpgmw"/>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="bot-nav" style={{display:"none",position:"fixed",bottom:0,left:0,width:"100%",zIndex:50,justifyContent:"space-around",alignItems:"center",padding:"10px 8px 18px",background:"rgba(247,249,247,.93)",backdropFilter:"blur(20px)",borderTop:"1px solid rgba(13,99,27,.1)",borderRadius:"24px 24px 0 0"}}>
        {[{icon:"home",label:"Home",path:"/dashboard"},{icon:"trending_up",label:"Trends",path:"/agritrend"},{icon:"health_and_safety",label:"Protect",path:"/diagnose-protect",active:true},{icon:"policy",label:"Schemes",path:"/scheme-radar"},{icon:"grass",label:"Crops",path:"/crop-tracker"}].map(item=>(
          <button key={item.path} onClick={()=>navigate(item.path)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:item.active?"rgba(13,99,27,.1)":"transparent",border:"none",borderRadius:14,padding:"8px 12px",cursor:"pointer"}}>
            <span className="mi mif" style={{fontSize:22,color:item.active?"#0d631b":"#707a6c"}}>{item.icon}</span>
            <span style={{fontFamily:"'Be Vietnam Pro'",fontSize:".6rem",fontWeight:700,color:item.active?"#0d631b":"#707a6c"}}>{item.label}</span>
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