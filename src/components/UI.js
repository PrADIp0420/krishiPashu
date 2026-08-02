import { T, DISPLAY } from "../utils/theme";

// ─── Card ─────────────────────────────────────────────────────
export function Card({ children, style = {}, hover = false, glow = false }) {
  return (
    <div
      className={hover ? "card-hover" : ""}
      style={{
        background: T.bgCard,
        border: `1px solid ${glow ? T.borderGlow : T.border}`,
        borderRadius: 18,
        padding: "20px 24px",
        animation: "fadeIn 0.35s ease forwards",
        ...(glow ? { boxShadow: `0 0 24px ${T.greenGlow}` } : {}),
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── Badge ────────────────────────────────────────────────────
export function Badge({ label, type = "green" }) {
  const map = {
    green: [T.green, T.greenPale],
    red: [T.red, T.redPale],
    amber: [T.amber, T.amberPale],
    blue: [T.blue, T.bluePale],
    dim: [T.textMuted, T.bgSurface],
  };
  const [fg, bg] = map[type] || map.green;
  return (
    <span
      style={{
        background: bg,
        color: fg,
        borderRadius: 20,
        padding: "3px 11px",
        fontSize: 11,
        fontWeight: 600,
        border: `1px solid ${fg}33`,
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}

// ─── Score Gauge ──────────────────────────────────────────────
export function ScoreGauge({ score, theta = 1.5 }) {
  const pct = Math.min(100, (score / 3) * 100);
  const color =
    score >= theta ? T.red : score >= theta * 0.7 ? T.amber : T.green;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 11, color: T.textMuted }}>Health Score</span>
        <span style={{ fontSize: 13, fontWeight: 600, color }}>{score}</span>
      </div>
      <div style={{ background: T.border, borderRadius: 6, height: 7, overflow: "hidden" }}>
        <div
          style={{
            width: pct + "%",
            height: "100%",
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            borderRadius: 6,
            transition: "width 0.6s cubic-bezier(.4,0,.2,1)",
          }}
        />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 3 }}>
        <span style={{ fontSize: 10, color: T.textDim }}>θ = {theta}</span>
      </div>
    </div>
  );
}

// ─── Sparkline ────────────────────────────────────────────────
export function Sparkline({ data, color = T.green, width = 140, height = 44, alertIndices = [] }) {
  if (!data || data.length < 2) return <div style={{ width, height }} />;
  const min = Math.min(...data),
    max = Math.max(...data);
  const r = max - min || 1;
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * (width - 8) + 4,
    y: height - ((v - min) / r) * (height - 12) - 6,
  }));
  const path = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const uid = color.replace("#", "");
  return (
    <svg width={width} height={height} style={{ display: "block", overflow: "visible" }}>
      <defs>
        <linearGradient id={`sg${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`${path} L${pts[pts.length - 1].x},${height} L${pts[0].x},${height} Z`}
        fill={`url(#sg${uid})`}
      />
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map(
        (p, i) =>
          alertIndices.includes(i) && (
            <circle key={i} cx={p.x} cy={p.y} r="3.5" fill={T.red} stroke={T.bg} strokeWidth="1.5" />
          )
      )}
    </svg>
  );
}

// ─── Section Title ────────────────────────────────────────────
export function SectionTitle({ children, style = {} }) {
  return (
    <h2 style={{ fontFamily: DISPLAY, fontSize: 24, color: T.text, marginBottom: 20, ...style }}>
      {children}
    </h2>
  );
}

// ─── Form Field ───────────────────────────────────────────────
export function Field({ label, children }) {
  return (
    <div>
      <label
        style={{
          fontSize: 11,
          color: T.textMuted,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: 1,
          display: "block",
          marginBottom: 6,
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

export const inputStyle = {
  width: "100%",
  borderRadius: 10,
  padding: "11px 14px",
  fontSize: 13,
};
