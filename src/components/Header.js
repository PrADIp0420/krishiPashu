import { T, DISPLAY } from "../utils/theme";
import logo from "../assets/logo.png";

function LogoMark() {
  return (
    <img
      src={logo}
      alt="KrishiPashu logo"
      style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }}
    />
  );
}

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "⬡" },
  { id: "animals", label: "Animals", icon: "🐄" },
  { id: "log", label: "Log Records", icon: "📋" },
  { id: "schemes", label: "Schemes", icon: "🏛" },
];

export default function Header({ tab, onNav }) {
  return (
    <header
      style={{
        background: `${T.bgCard}ee`,
        borderBottom: `1px solid ${T.border}`,
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          gap: 16,
          height: 60,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 12 }}>
          <LogoMark />
          <div>
            <div style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 900, color: T.green, lineHeight: 1 }}>
              KrishiPashu
            </div>
            <div style={{ fontSize: 9, color: T.textDim, letterSpacing: 2, textTransform: "uppercase" }}>
              Smart Livestock
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ display: "flex", gap: 4, flex: 1 }}>
          {NAV.map((n) => (
            <button
              key={n.id}
              className={`nav-btn ${tab === n.id || (n.id === "animals" && tab === "detail") ? "active" : ""}`}
              onClick={() => onNav(n.id)}
            >
              <span style={{ fontSize: 15 }}>{n.icon}</span> {n.label}
            </button>
          ))}
        </nav>

        {/* Live indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: T.green }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              background: T.green,
              animation: "pulse 2s infinite",
            }}
          />
          BHPA Live
        </div>
      </div>
    </header>
  );
}
