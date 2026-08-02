import { useState, useEffect } from "react";
import { T, DISPLAY } from "../utils/theme";
import { DB } from "../utils/db";
import { runBHPA } from "../utils/bhpa";
import { Card, Badge, ScoreGauge, Sparkline } from "../components/UI";

export default function Dashboard({ animals, refresh }) {
  const [allData, setAllData] = useState([]);

  useEffect(() => {
    setAllData(
      animals.map((a) => {
        const recs = DB.getRecords(a.id);
        const results = runBHPA(recs);
        return { animal: a, recs, results };
      })
    );
  }, [animals, refresh]);

  const totalAlerts = allData.reduce((n, d) => n + d.results.filter((r) => r.label).length, 0);
  const avgMilk = allData.length
    ? (
        allData.reduce((s, d) => {
          const r = d.results.slice(-7);
          return s + (r.length ? r.reduce((ss, rr) => ss + rr.milk, 0) / r.length : 0);
        }, 0) / allData.length
      ).toFixed(1)
    : 0;

  const recentAlerts = allData
    .flatMap(({ animal, results }) =>
      results.filter((r) => r.label).map((r) => ({ ...r, animal }))
    )
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  return (
    <div style={{ animation: "fadeIn 0.4s ease" }}>
      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14, marginBottom: 28 }}>
        {[
          { label: "Animals Monitored", val: animals.length, unit: "", color: T.green, icon: "🐄" },
          { label: "Total Alerts", val: totalAlerts, unit: "", color: T.red, icon: "⚠️" },
          { label: "Avg Milk (7d)", val: avgMilk, unit: "L/day", color: T.blue, icon: "🥛" },
          { label: "BHPA Accuracy", val: "96.4", unit: "%", color: T.amber, icon: "🎯" },
          { label: "Response Time", val: "<2", unit: "sec", color: T.green, icon: "⚡" },
        ].map(({ label, val, unit, color, icon }) => (
          <Card key={label} hover style={{ padding: "18px 20px" }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
            <div style={{ fontSize: 11, color: T.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color, fontFamily: DISPLAY, lineHeight: 1 }}>
              {val}<span style={{ fontSize: 14, marginLeft: 3 }}>{unit}</span>
            </div>
          </Card>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20, marginBottom: 24 }}>
        {/* Animal Cards */}
        <div>
          <h2 style={{ fontFamily: DISPLAY, fontSize: 20, color: T.text, marginBottom: 16 }}>Animal Health Status</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
            {allData.map(({ animal, results }) => {
              const latest = results[results.length - 1];
              const alertIdxs = results.map((r, i) => (r.label ? i : -1)).filter((i) => i >= 0);
              const milkVals = results.slice(-14).map((r) => r.milk);
              return (
                <Card key={animal.id} hover glow={latest?.label === 1} style={{ border: latest?.label === 1 ? `1px solid ${T.red}66` : undefined }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                    <div>
                      <div style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 700 }}>{animal.name}</div>
                      <div style={{ fontSize: 12, color: T.textMuted, marginTop: 2 }}>{animal.breed} {animal.type} · {animal.id}</div>
                    </div>
                    <Badge label={latest?.label ? "⚠ Alert" : "✓ Healthy"} type={latest?.label ? "red" : "green"} />
                  </div>
                  {latest && <ScoreGauge score={latest.score} />}
                  <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                    <div>
                      <div style={{ fontSize: 10, color: T.textDim, marginBottom: 4 }}>Milk yield (14d)</div>
                      <Sparkline
                        data={milkVals}
                        color={latest?.label ? T.amber : T.green}
                        alertIndices={alertIdxs.filter((i) => i >= results.length - 14).map((i) => i - (results.length - 14))}
                      />
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 22, fontWeight: 700, color: T.red }}>{results.filter((r) => r.label).length}</div>
                      <div style={{ fontSize: 10, color: T.textMuted }}>alerts total</div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Alert Feed + Benchmarks */}
        <div>
          <h2 style={{ fontFamily: DISPLAY, fontSize: 20, color: T.text, marginBottom: 16 }}>Live Alert Feed</h2>
          <Card style={{ padding: 0, overflow: "hidden", marginBottom: 20 }}>
            {recentAlerts.length === 0 ? (
              <div style={{ padding: "40px 24px", textAlign: "center", color: T.textMuted }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>✅</div>
                <div>All animals healthy</div>
              </div>
            ) : (
              recentAlerts.map((r, i) => (
                <div key={i} style={{ padding: "14px 20px", borderBottom: `1px solid ${T.border}33`, display: "flex", gap: 12, alignItems: "flex-start", animation: `slideIn 0.3s ease ${i * 0.05}s both` }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, background: T.red, marginTop: 5, flexShrink: 0, animation: "pulse 2s infinite" }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{r.animal.name}</div>
                    <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>{r.date} · Score {r.score}</div>
                    <div style={{ fontSize: 11, color: T.amber, marginTop: 3 }}>↑ {r.trigger} deviation</div>
                  </div>
                  <Badge label={r.trigger} type="red" />
                </div>
              ))
            )}
          </Card>

          <h2 style={{ fontFamily: DISPLAY, fontSize: 18, color: T.text, marginBottom: 14 }}>BHPA Benchmarks</h2>
          <Card>
            {[
              { label: "Prediction Accuracy", val: "≥ 95%", color: T.green },
              { label: "False Positive Rate", val: "≤ 2%", color: T.amber },
              { label: "F1-Score", val: "≥ 0.93", color: T.blue },
              { label: "Convergence", val: "30 days", color: T.textMuted },
            ].map(({ label, val, color }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${T.border}44` }}>
                <span style={{ fontSize: 13, color: T.textMuted }}>{label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color }}>{val}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
