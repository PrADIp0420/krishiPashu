import { T, DISPLAY } from "../utils/theme";
import { DB } from "../utils/db";
import { runBHPA } from "../utils/bhpa";
import { downloadReport } from "../utils/report";
import { Card, Badge, ScoreGauge, Sparkline } from "../components/UI";

export default function DetailView({ animal, onBack }) {
  const records = DB.getRecords(animal.id);
  const results = runBHPA(records);
  const latest = results[results.length - 1];
  const alerts = results.filter((r) => r.label).length;
  const avgMilk = results.length ? (results.reduce((s, r) => s + r.milk, 0) / results.length).toFixed(2) : 0;
  const avgFeed = results.length ? (results.reduce((s, r) => s + r.feed, 0) / results.length).toFixed(2) : 0;

  const milkData = results.map((r) => r.milk);
  const feedData = results.map((r) => r.feed);
  const scoreData = results.map((r) => r.score);
  const alertIdxs = results.map((r, i) => (r.label ? i : -1)).filter((i) => i >= 0);

  return (
    <div style={{ animation: "fadeIn 0.4s ease" }}>
      <button className="btn-secondary" style={{ marginBottom: 22 }} onClick={onBack}>← Back</button>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 14 }}>
        <div>
          <h1 style={{ fontFamily: DISPLAY, fontSize: 32, fontWeight: 900, color: T.text }}>{animal.name}</h1>
          <div style={{ fontSize: 14, color: T.textMuted, marginTop: 4 }}>
            {animal.breed} {animal.type} · {animal.id} · Age {animal.age}yr · {animal.weight}kg
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <Badge label={latest?.label ? "⚠ Alert" : "✓ Healthy"} type={latest?.label ? "red" : "green"} />
            {animal.tag && <Badge label={`Tag: ${animal.tag}`} type="dim" />}
          </div>
        </div>
        <button className="btn-primary" onClick={() => downloadReport(animal, records, results)}>
          ⬇ Download Health Report
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Total Records", val: results.length, color: T.green },
          { label: "Health Alerts", val: alerts, color: T.red },
          { label: "Avg Milk (L/d)", val: avgMilk, color: T.blue },
          { label: "Avg Feed (kg/d)", val: avgFeed, color: T.amber },
          { label: "Latest Score", val: latest?.score || "—", color: latest?.label ? T.red : T.green },
          { label: "Confidence", val: latest ? `${latest.confidence}%` : "—", color: T.textMuted },
        ].map(({ label, val, color }) => (
          <Card key={label} style={{ padding: "14px 18px" }}>
            <div style={{ fontSize: 10, color: T.textMuted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: DISPLAY, color }}>{val}</div>
          </Card>
        ))}
      </div>

      {/* Trend Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
        {[
          { title: "Milk Yield Trend", data: milkData, color: T.blue },
          { title: "Feed Intake Trend", data: feedData, color: T.amber },
          { title: "BHPA Health Score", data: scoreData, color: T.green, ai: alertIdxs },
        ].map(({ title, data, color, ai }) => (
          <Card key={title}>
            <div style={{ fontSize: 12, color: T.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>{title}</div>
            <Sparkline data={data} color={color} width={220} height={80} alertIndices={ai || []} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: T.textDim }}>
              <span>Min: {data.length ? Math.min(...data).toFixed(1) : "—"}</span>
              <span>Max: {data.length ? Math.max(...data).toFixed(1) : "—"}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Full Table */}
      <h3 style={{ fontFamily: DISPLAY, fontSize: 20, color: T.text, marginBottom: 14 }}>Complete Health History</h3>
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ overflowX: "auto", maxHeight: 500, overflowY: "auto" }}>
          <table>
            <thead style={{ position: "sticky", top: 0, background: T.bgCard, zIndex: 1 }}>
              <tr>
                {["Date", "Feed (kg)", "Milk (L)", "Activity", "F-Dev", "M-Dev", "A-Dev", "Score", "Status"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...results].reverse().map((r, i) => (
                <tr key={i} className={r.label ? "alert-row" : ""}>
                  <td style={{ fontWeight: 500 }}>{r.date}</td>
                  <td>{r.feed}</td>
                  <td>{r.milk}</td>
                  <td>{r.activity}</td>
                  <td style={{ color: T.textMuted }}>{r.F}</td>
                  <td style={{ color: T.textMuted }}>{r.M}</td>
                  <td style={{ color: T.textMuted }}>{r.A}</td>
                  <td style={{ fontWeight: 700, color: r.label ? T.red : r.score >= 1.05 ? T.amber : T.green }}>{r.score}</td>
                  <td>{r.label ? <Badge label={`⚠ ${r.trigger}`} type="red" /> : <Badge label="✓ Healthy" type="green" />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
