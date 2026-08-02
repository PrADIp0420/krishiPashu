import { useEffect } from "react";
import { T, BODY } from "../utils/theme";

export default function GlobalStyle() {
  useEffect(() => {
    // Load Google Fonts
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.textContent = `
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: ${T.bg}; color: ${T.text}; font-family: ${BODY}; }
      ::-webkit-scrollbar { width: 5px; height: 5px; }
      ::-webkit-scrollbar-track { background: ${T.bgCard}; }
      ::-webkit-scrollbar-thumb { background: ${T.borderGlow}; border-radius: 4px; }
      input, select, textarea { background: ${T.bgSurface}; color: ${T.text}; border: 1px solid ${T.border}; font-family: ${BODY}; }
      input:focus, select:focus, textarea:focus { outline: none; border-color: ${T.green}; box-shadow: 0 0 0 3px ${T.greenGlow}; }
      input[type=range] { accent-color: ${T.green}; }
      @keyframes fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
      @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
      @keyframes slideIn { from { transform:translateX(-20px); opacity:0; } to { transform:translateX(0); opacity:1; } }
      .fade-in { animation: fadeIn 0.4s ease forwards; }
      .card-hover { transition: all 0.25s ease; }
      .card-hover:hover { transform: translateY(-2px); border-color: ${T.borderGlow} !important; box-shadow: 0 8px 32px rgba(0,0,0,0.4); }
      .btn-primary { background: linear-gradient(135deg,${T.green},${T.greenDim}); color:#000; border:none; border-radius:12px; padding:12px 28px; font-family:${BODY}; font-weight:600; font-size:14px; cursor:pointer; transition:all 0.2s; letter-spacing:0.3px; }
      .btn-primary:hover { transform:translateY(-1px); box-shadow:0 6px 20px rgba(45,208,122,0.4); }
      .btn-primary:active { transform:scale(0.98); }
      .btn-secondary { background:transparent; color:${T.green}; border:1.5px solid ${T.green}; border-radius:12px; padding:11px 24px; font-family:${BODY}; font-weight:500; font-size:14px; cursor:pointer; transition:all 0.2s; }
      .btn-secondary:hover { background:${T.greenGlow}; }
      .btn-danger { background:transparent; color:${T.red}; border:1.5px solid ${T.red}; border-radius:12px; padding:11px 24px; font-family:${BODY}; font-weight:500; font-size:14px; cursor:pointer; transition:all 0.2s; }
      .btn-danger:hover { background:${T.redGlow}; }
      table { border-collapse:collapse; width:100%; }
      th { font-family:${BODY}; font-weight:600; font-size:11px; text-transform:uppercase; letter-spacing:1px; color:${T.textMuted}; padding:12px 16px; text-align:left; border-bottom:1px solid ${T.border}; white-space:nowrap; }
      td { padding:11px 16px; border-bottom:1px solid ${T.border}22; font-size:13.5px; color:${T.text}; }
      tr:hover td { background:${T.bgSurface}; }
      .alert-row td { background:${T.redPale}44 !important; }
      .nav-btn { background:transparent; border:none; color:${T.textMuted}; font-family:${BODY}; font-size:13px; font-weight:500; cursor:pointer; padding:8px 16px; border-radius:8px; transition:all 0.2s; display:flex; align-items:center; gap:7px; white-space:nowrap; }
      .nav-btn:hover { color:${T.green}; background:${T.greenGlow}; }
      .nav-btn.active { color:${T.green}; background:${T.greenPale}; }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
      document.head.removeChild(link);
    };
  }, []);
  return null;
}
