import { useState, useEffect, useRef } from "react";

const languages = [
  { native: "हिन्दी",     english: "Hindi",     code: "hi" },
  { native: "বাংলা",      english: "Bengali",   code: "bn" },
  { native: "मराठी",     english: "Marathi",   code: "mr" },
  { native: "తెలుగు",    english: "Telugu",    code: "te" },
  { native: "தமிழ்",     english: "Tamil",     code: "ta" },
  { native: "ગુજરાતી",   english: "Gujarati",  code: "gu" },
  { native: "اردو",      english: "Urdu",      code: "ur" },
  { native: "ಕನ್ನಡ",    english: "Kannada",   code: "kn" },
  { native: "ଓଡ଼ିଆ",    english: "Odia",      code: "or" },
  { native: "ਪੰਜਾਬੀ",   english: "Punjabi",   code: "pa" },
  { native: "മലയാളം",   english: "Malayalam", code: "ml" },
  { native: "অসমীয়া",   english: "Assamese",  code: "as" },
  { native: "मैथिली",    english: "Maithili",  code: "mai" },
  { native: "संताली",    english: "Santali",   code: "sat" },
  { native: "کٲشُر",     english: "Kashmiri",  code: "ks" },
  { native: "नेपाली",    english: "Nepali",    code: "ne" },
  { native: "سنڌي",      english: "Sindhi",    code: "sd" },
  { native: "कोंकणी",    english: "Konkani",   code: "kok" },
  { native: "डोगरी",     english: "Dogri",     code: "doi" },
  { native: "ꯃꯤꯇꯩꯂꯣꯟ",  english: "Manipuri",  code: "mni" },
  { native: "बर'",       english: "Bodo",      code: "brx" },
  { native: "संस्कृतम्",  english: "Sanskrit",  code: "sa"  },
];

// Floating leaf component
function FloatingLeaf({ style }) {
  const icons = ["eco", "grass", "yard", "park", "forest"];
  const icon = icons[Math.floor(Math.random() * icons.length)];
  return (
    <span
      className="material-symbols-outlined fixed pointer-events-none z-0 select-none"
      style={{
        fontVariationSettings: "'FILL' 1",
        color: `rgba(13,99,27,${0.06 + Math.random() * 0.1})`,
        fontSize: `${16 + Math.random() * 14}px`,
        ...style,
      }}
    >
      {icon}
    </span>
  );
}

export default function LanguageSelection({ onContinue }) {
  const [selectedLang, setSelectedLang] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [leaves, setLeaves] = useState([]);
  const [ripples, setRipples] = useState({});
  const [visibleCards, setVisibleCards] = useState([]);
  const recognitionRef = useRef(null);
  const leafIdRef = useRef(0);

  // Restore previously saved language
  useEffect(() => {
    const saved = localStorage.getItem("ecoSentinelLang");
    if (saved) {
      try {
        setSelectedLang(JSON.parse(saved));
      } catch {}
    }
  }, []);

  // Stagger card entrance
  useEffect(() => {
    setVisibleCards([]);
    const filtered = filteredLanguages;
    filtered.forEach((_, i) => {
      setTimeout(() => {
        setVisibleCards((prev) => [...prev, i]);
      }, i * 40);
    });
  }, [searchQuery]);

  // Floating leaves
  useEffect(() => {
    const spawnLeaf = () => {
      const id = leafIdRef.current++;
      const leaf = {
        id,
        left: `${Math.random() * 100}vw`,
        duration: `${12 + Math.random() * 10}s`,
        delay: `${Math.random() * 2}s`,
      };
      setLeaves((prev) => [...prev, leaf]);
      setTimeout(() => {
        setLeaves((prev) => prev.filter((l) => l.id !== id));
      }, 22000);
    };
    for (let i = 0; i < 5; i++) setTimeout(spawnLeaf, i * 600);
    const interval = setInterval(spawnLeaf, 1800);
    return () => clearInterval(interval);
  }, []);

  const filteredLanguages = searchQuery.trim()
    ? languages.filter(
        (l) =>
          l.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
          l.native.includes(searchQuery)
      )
    : languages;

  function handleSelectLanguage(lang, e) {
    // Ripple
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rippleId = Date.now();
    setRipples((prev) => ({ ...prev, [lang.code]: { x, y, id: rippleId } }));
    setTimeout(() => {
      setRipples((prev) => {
        const next = { ...prev };
        delete next[lang.code];
        return next;
      });
    }, 700);

    setSelectedLang(lang);
    localStorage.setItem("cropwise_language", lang.english);
    localStorage.setItem("ecoSentinelLang", JSON.stringify(lang));
  }

  function clearSelection() {
    setSelectedLang(null);
    localStorage.removeItem("cropwise_language");
    localStorage.removeItem("ecoSentinelLang");
  }

  function confirmLanguage() {
    if (!selectedLang) return;
    setIsLoading(true);
    localStorage.setItem("cropwise_language", selectedLang.english);
    localStorage.setItem("ecoSentinelLang", JSON.stringify(selectedLang));
    sessionStorage.setItem("confirmedLang", JSON.stringify(selectedLang));
    setTimeout(() => {
      setIsLoading(false);
      if (onContinue) onContinue(selectedLang);
      // fallback navigation
      else window.location.href = "/login";
    }, 900);
  }

  function toggleVoice() {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("Voice recognition not supported. Please select manually.");
      return;
    }
    isListening ? stopListening() : startListening();
  }

  function startListening() {
    setIsListening(true);
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-IN";
    recognitionRef.current = recognition;

    recognition.onresult = (event) => {
      const spoken = event.results[0][0].transcript.toLowerCase();
      const match = languages.find(
        (l) =>
          l.english.toLowerCase().includes(spoken) ||
          spoken.includes(l.english.toLowerCase())
      );
      if (match) {
        setSelectedLang(match);
        localStorage.setItem("cropwise_language", match.english);
        localStorage.setItem("ecoSentinelLang", JSON.stringify(match));
        const card = document.querySelector(`[data-code="${match.code}"]`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      stopListening();
    };
    recognition.onerror = stopListening;
    recognition.onend = stopListening;
    recognition.start();
  }

  function stopListening() {
    setIsListening(false);
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }
  }

  return (
    <>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        rel="stylesheet"
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap');
        .mat-icon { font-family: 'Material Symbols Outlined'; font-variation-settings: 'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24; font-style: normal; line-height: 1; letter-spacing: normal; text-transform: none; white-space: nowrap; word-wrap: normal; direction: ltr; -webkit-font-smoothing: antialiased; }
        .mat-icon-filled { font-variation-settings: 'FILL' 1,'wght' 400,'GRAD' 0,'opsz' 24; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #fcf9f1; font-family: 'Be Vietnam Pro', sans-serif; color: #1c1c17; overflow-x: hidden; }

        @keyframes floatLeaf {
          0%   { transform: translateY(100vh) rotate(0deg) scale(0.8); opacity: 0; }
          10%  { opacity: 0.4; }
          90%  { opacity: 0.15; }
          100% { transform: translateY(-10vh) rotate(360deg) scale(1.1); opacity: 0; }
        }
        .leaf-anim { animation: floatLeaf linear infinite; }

        @keyframes logoPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(13,99,27,0.18); }
          50%     { box-shadow: 0 0 0 18px rgba(13,99,27,0); }
        }
        .logo-pulse { animation: logoPulse 2.8s ease-in-out infinite; }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .slide-down-1 { animation: slideDown 0.7s cubic-bezier(.22,1,.36,1) 0.1s both; }
        .slide-down-2 { animation: slideDown 0.7s cubic-bezier(.22,1,.36,1) 0.25s both; }
        .slide-down-3 { animation: slideDown 0.7s cubic-bezier(.22,1,.36,1) 0.4s both; }

        @keyframes cardIn {
          from { opacity: 0; transform: translateY(20px) scale(0.93); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .card-enter { animation: cardIn 0.45s cubic-bezier(.22,1,.36,1) both; }

        @keyframes rippleAnim {
          0%   { transform: scale(0); opacity: 0.6; }
          100% { transform: scale(5); opacity: 0; }
        }
        .ripple-anim { animation: rippleAnim 0.6s linear; }

        @keyframes micRing {
          0%  { box-shadow: 0 0 0 0 rgba(13,99,27,0.35), 0 15px 45px rgba(13,99,27,0.3); }
          70% { box-shadow: 0 0 0 20px rgba(13,99,27,0), 0 15px 45px rgba(13,99,27,0.3); }
          100%{ box-shadow: 0 0 0 0 rgba(13,99,27,0), 0 15px 45px rgba(13,99,27,0.3); }
        }
        .mic-ring { animation: micRing 2s ease-out infinite; }

        @keyframes spin { to { transform: rotate(360deg); } }
        .spin { animation: spin 0.8s linear infinite; }

        @keyframes blobFloat {
          0%,100% { transform: translate(0,0) scale(1); }
          33%     { transform: translate(30px,-20px) scale(1.05); }
          66%     { transform: translate(-20px,10px) scale(0.97); }
        }
        .blob1 { animation: blobFloat 10s ease-in-out infinite; }
        .blob2 { animation: blobFloat 14s ease-in-out 3s infinite; }

        @keyframes waveBar {
          0%,100% { height: 6px; }
          50%     { height: 22px; }
        }
        .wave-bar { width: 4px; background: #0d631b; border-radius: 4px; display: inline-block; }

        .lang-card {
          position: relative; overflow: hidden; cursor: pointer;
          background: rgba(13,99,27,0.06);
          backdrop-filter: blur(12px);
          border: 1.5px solid rgba(255,255,255,0.22);
          border-radius: 1rem;
          transition: transform 0.25s, box-shadow 0.25s, background 0.25s, border-color 0.25s;
          padding: 1.5rem 1rem;
          display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
          min-height: 96px;
        }
        .lang-card:hover {
          transform: translateY(-5px) scale(1.04);
          background: rgba(13,99,27,0.13);
          box-shadow: 0 16px 40px rgba(13,99,27,0.16);
          border-color: rgba(13,99,27,0.3);
        }
        .lang-card.selected {
          background: rgba(13,99,27,0.16);
          border-color: #0d631b;
          box-shadow: 0 0 0 3px rgba(13,99,27,0.22), 0 16px 40px rgba(13,99,27,0.18);
          transform: scale(1.06);
        }
        .check-badge {
          position: absolute; top: 8px; right: 8px;
          width: 22px; height: 22px; background: #0d631b; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transform: scale(0);
          transition: opacity 0.2s, transform 0.3s cubic-bezier(.34,1.56,.64,1);
        }
        .lang-card.selected .check-badge { opacity: 1; transform: scale(1); }

        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #bfcaba; border-radius: 10px; }

        .search-input { background: transparent; outline: none; border: none; width: 100%; font-family: 'Be Vietnam Pro',sans-serif; font-size: 0.875rem; color: #1c1c17; }
        .search-input::placeholder { color: rgba(64,73,61,0.5); }
        .search-input:focus { box-shadow: none; }
      `}</style>

      {/* Loading Overlay */}
      {isLoading && (
        <div
          style={{
            position: "fixed", inset: 0, zIndex: 100,
            background: "rgba(252,249,241,0.92)",
            backdropFilter: "blur(8px)",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", gap: "16px",
          }}
        >
          <div
            className="spin"
            style={{
              width: 64, height: 64, borderRadius: "50%",
              border: "4px solid rgba(13,99,27,0.2)",
              borderTopColor: "#0d631b",
            }}
          />
          <p style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, color: "#0d631b", fontSize: "1.1rem" }}>
            Setting up {selectedLang?.english} experience...
          </p>
        </div>
      )}

      {/* Background blobs */}
      <div className="blob1" style={{ position: "fixed", top: "-10%", left: "-5%", width: "40vw", height: "40vw", background: "rgba(13,99,27,0.04)", borderRadius: "50%", filter: "blur(120px)", pointerEvents: "none", zIndex: 0 }} />
      <div className="blob2" style={{ position: "fixed", bottom: "10%", right: "-10%", width: "35vw", height: "35vw", background: "rgba(144,76,39,0.04)", borderRadius: "50%", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }} />

      {/* Floating leaves */}
      {leaves.map((leaf) => (
        <span
          key={leaf.id}
          className="mat-icon mat-icon-filled leaf-anim"
          style={{
            position: "fixed", left: leaf.left, bottom: "-5vh", zIndex: 0,
            pointerEvents: "none", userSelect: "none",
            color: `rgba(13,99,27,${0.06 + Math.random() * 0.1})`,
            fontSize: `${16 + Math.random() * 14}px`,
            animationDuration: leaf.duration,
            animationDelay: leaf.delay,
          }}
        >
          eco
        </span>
      ))}

      {/* Main content */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "4rem 1.5rem 12rem", position: "relative", zIndex: 10 }}>

        {/* Hero */}
        <section style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: "2.5rem" }}>
          {/* Logo */}
          <div
            className="logo-pulse"
            style={{
              marginBottom: "1.5rem",
              width: 80, height: 80,
              background: "rgba(13,99,27,0.1)",
              borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <span className="mat-icon mat-icon-filled" style={{ color: "#0d631b", fontSize: 48 }}>psychiatry</span>
          </div>

          <h1
            className="slide-down-1"
            style={{
              fontFamily: "'Plus Jakarta Sans'", fontWeight: 900,
              fontSize: "clamp(2rem, 5vw, 3rem)",
              color: "#0d631b", textTransform: "uppercase",
              letterSpacing: "0.2em", marginBottom: "0.75rem",
            }}
          >
            Eco Sentinel
          </h1>

          <p
            className="slide-down-2"
            style={{
              fontFamily: "'Plus Jakarta Sans'", fontWeight: 600,
              fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
              color: "#40493d", maxWidth: 520, lineHeight: 1.4, marginBottom: "1rem",
            }}
          >
            Every seed tells a story,{" "}
            <em style={{ color: "#904c27" }}>every voice finds a home.</em>
          </p>

          {/* Step badge */}
          <div
            className="slide-down-3"
            style={{
              display: "flex", alignItems: "center", gap: 12,
              background: "rgba(13,99,27,0.07)",
              padding: "8px 20px", borderRadius: 9999,
              border: "1px solid rgba(13,99,27,0.14)",
            }}
          >
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: i === 0 ? "#0d631b" : "rgba(13,99,27,0.2)",
                    transform: i === 0 ? "scale(1.4)" : "scale(1)",
                    transition: "all 0.3s",
                  }}
                />
              ))}
            </div>
            <span style={{ fontFamily: "'Be Vietnam Pro'", fontSize: "0.7rem", fontWeight: 700, color: "#0d631b", textTransform: "uppercase", letterSpacing: "0.18em" }}>
              Step 1 of 3 — Choose your language
            </span>
          </div>
        </section>

        {/* Selected banner */}
        {selectedLang && (
          <div
            style={{
              display: "flex", alignItems: "center", gap: 12,
              background: "rgba(13,99,27,0.09)",
              border: "1px solid rgba(13,99,27,0.22)",
              borderRadius: "1rem", padding: "10px 20px",
              maxWidth: 360, margin: "0 auto 1.5rem",
              animation: "slideDown 0.35s cubic-bezier(.22,1,.36,1) both",
            }}
          >
            <span className="mat-icon mat-icon-filled" style={{ color: "#0d631b", fontSize: 20 }}>check_circle</span>
            <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 700, color: "#0d631b", fontSize: "0.875rem", flex: 1 }}>
              {selectedLang.english} selected
            </span>
            <button
              onClick={clearSelection}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#40493d", display: "flex", alignItems: "center" }}
            >
              <span className="mat-icon" style={{ fontSize: 18 }}>close</span>
            </button>
          </div>
        )}

        {/* Search */}
        <div
          style={{
            display: "flex", alignItems: "center", gap: 12,
            background: "rgba(255,255,255,0.65)",
            border: "1px solid rgba(13,99,27,0.14)",
            borderRadius: "1rem", padding: "12px 16px",
            maxWidth: 360, margin: "0 auto 2rem",
            boxShadow: "0 2px 12px rgba(13,99,27,0.06)",
          }}
        >
          <span className="mat-icon" style={{ color: "rgba(13,99,27,0.55)", fontSize: 20 }}>search</span>
          <input
            className="search-input"
            type="text"
            placeholder="Search language..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Language Grid */}
        <div
          className="custom-scrollbar"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
            gap: "1rem",
            justifyItems: "stretch",
          }}
        >
          {filteredLanguages.map((lang, i) => (
            <div
              key={lang.code}
              data-code={lang.code}
              className={`lang-card card-enter${selectedLang?.code === lang.code ? " selected" : ""}`}
              style={{ animationDelay: `${i * 0.04}s`, opacity: visibleCards.includes(i) ? 1 : 0 }}
              onClick={(e) => handleSelectLanguage(lang, e)}
            >
              {/* Check badge */}
              <div className="check-badge">
                <span className="mat-icon mat-icon-filled" style={{ color: "#fff", fontSize: 13 }}>check</span>
              </div>

              {/* Ripple */}
              {ripples[lang.code] && (
                <div
                  className="ripple-anim"
                  style={{
                    position: "absolute",
                    left: ripples[lang.code].x,
                    top: ripples[lang.code].y,
                    width: 60, height: 60,
                    marginLeft: -30, marginTop: -30,
                    background: "rgba(13,99,27,0.22)",
                    borderRadius: "50%",
                    pointerEvents: "none",
                  }}
                />
              )}

              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans'", fontWeight: 800,
                  fontSize: "1.4rem", color: "#0d631b", marginBottom: 4,
                  lineHeight: 1.2,
                }}
              >
                {lang.native}
              </span>
              <span
                style={{
                  fontFamily: "'Be Vietnam Pro'", fontSize: "0.65rem",
                  textTransform: "uppercase", letterSpacing: "0.14em",
                  color: "#40493d", fontWeight: 600,
                }}
              >
                {lang.english}
              </span>
            </div>
          ))}
        </div>

        {/* Voice wave */}
        {isListening && (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 4, marginTop: 24, height: 30 }}>
            {[0, 0.1, 0.2, 0.3, 0.15, 0.05].map((delay, i) => (
              <div
                key={i}
                className="wave-bar"
                style={{
                  animation: `waveBar 0.8s ease-in-out ${delay}s infinite`,
                  height: 6,
                }}
              />
            ))}
          </div>
        )}
      </main>

      {/* Fixed Footer */}
      <footer
        style={{
          position: "fixed", bottom: 0, left: 0, width: "100%",
          padding: "3rem 1.5rem 2.5rem",
          background: "linear-gradient(to top, #fcf9f1 60%, rgba(252,249,241,0.9) 85%, transparent)",
          display: "flex", flexDirection: "column", alignItems: "center",
          pointerEvents: "none", zIndex: 20,
        }}
      >
        {/* Confirm button */}
        {selectedLang && (
          <button
            onClick={confirmLanguage}
            style={{
              pointerEvents: "auto",
              display: "flex", alignItems: "center", gap: 16,
              background: "#0d631b", color: "#fff",
              padding: "18px 40px", borderRadius: 9999,
              border: "none", cursor: "pointer",
              boxShadow: "0 15px 45px rgba(13,99,27,0.3)",
              marginBottom: "1rem",
              transition: "transform 0.2s",
              fontFamily: "'Plus Jakarta Sans'", fontWeight: 900,
              fontSize: "1.05rem", textTransform: "uppercase", letterSpacing: "0.15em",
              animation: "cardIn 0.4s cubic-bezier(.22,1,.36,1) both",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <span className="mat-icon mat-icon-filled" style={{ fontSize: 22, color: "#fff" }}>arrow_forward</span>
            Continue in {selectedLang.english}
          </button>
        )}

        {/* Mic button */}
        <button
          onClick={toggleVoice}
          className={isListening ? "" : "mic-ring"}
          style={{
            pointerEvents: "auto",
            display: "flex", alignItems: "center", gap: 16,
            background: isListening ? "#dc2626" : "#0d631b",
            padding: "16px 36px", borderRadius: 9999,
            border: "none", cursor: "pointer",
            transition: "background 0.3s, transform 0.2s",
            boxShadow: isListening
              ? "0 0 0 6px rgba(220,38,38,0.3), 0 15px 45px rgba(220,38,38,0.4)"
              : undefined,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <div
            style={{
              width: 44, height: 44, background: "#fff",
              borderRadius: "50%", display: "flex",
              alignItems: "center", justifyContent: "center",
            }}
          >
            <span className="mat-icon mat-icon-filled" style={{ color: isListening ? "#dc2626" : "#0d631b", fontSize: 26 }}>
              {isListening ? "mic_off" : "mic"}
            </span>
          </div>
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans'", fontWeight: 900,
              color: "#fff", fontSize: "1rem",
              textTransform: "uppercase", letterSpacing: "0.15em",
            }}
          >
            {isListening ? "Listening... speak now" : "Tap and speak to select"}
          </span>
        </button>

        <p
          style={{
            marginTop: 12,
            fontFamily: "'Be Vietnam Pro'", fontSize: "0.65rem",
            fontWeight: 700, color: "rgba(13,99,27,0.55)",
            textTransform: "uppercase", letterSpacing: "0.2em",
            pointerEvents: "auto",
          }}
        >
          Powered by AI Regional Voice Engine
        </p>
      </footer>
    </>
  );
}