import { useState, useEffect, useRef } from "react";
import { T, DISPLAY } from "../utils/theme";
import { DB } from "../utils/db";
import { runBHPA } from "../utils/bhpa";
import { Card, Badge, Field, inputStyle } from "../components/UI";

export default function LogView({ animals }) {
  const [selId, setSelId] = useState(animals[0]?.id || "");
  const [form, setForm] = useState({ date: new Date().toISOString().split("T")[0], feed: "", milk: "", notes: "" });
  const [alert, setAlert] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const alertRef = useRef(null);

  useEffect(() => { if (selId) setRecords(DB.getRecords(selId)); }, [selId]);

  const animal = animals.find((a) => a.id === selId);

  const handleLog = () => {
    if (!form.feed || !form.milk) return;
    setLoading(true);
    setTimeout(() => {
      const prev = DB.getRecords(selId);
      const avgAct = prev.length
        ? prev.slice(-5).reduce((s, r) => s + (r.activity || 6), 0) / Math.min(5, prev.length)
        : 6;
      const rec = { date: form.date, feed: +form.feed, milk: +form.milk, activity: +avgAct.toFixed(1), notes: form.notes };
      const updated = DB.addRecord(selId, rec);
      setRecords(updated);
      const res = runBHPA(updated);
      setAlert(res[res.length - 1]);
      setForm((f) => ({ ...f, feed: "", milk: "", notes: "" }));
      setLoading(false);
      setTimeout(() => alertRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
    }, 600);
  };

  const handleDelete = (idx) => {
    const updated = DB.deleteRecord(selId, records.length - 1 - idx);
    setRecords(updated);
    setAlert(null);
  };

  const results = runBHPA(records);

  return (
    <div style={{ animation: "fadeIn 0.4s ease" }}>
      <h2 style={{ fontFamily: DISPLAY, fontSize: 24, color: T.text, marginBottom: 24 }}>Daily Feed & Milk Log</h2>

      <div style={{ display: "grid", gridTemplateColumns: "400px 1fr", gap: 22, alignItems: "start" }}>
        {/* Form */}
        <div>
          <Card glow>
            <h3 style={{ fontFamily: DISPLAY, fontSize: 18, color: T.green, marginBottom: 20 }}>Log Today's Data</h3>

            <div style={{ marginBottom: 16 }}>
              <Field label="Select Animal">
                <select value={selId} onChange={(e) => { setSelId(e.target.value); setAlert(null); }} style={inputStyle}>
                  {animals.map((a) => <option key={a.id} value={a.id}>{a.name} ({a.id})</option>)}
                </select>
              </Field>
            </div>

            <div style={{ marginBottom: 16 }}>
              <Field label="Date">
                <input type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} style={inputStyle} />
              </Field>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
              <Field label="Feed Intake (kg) *">
                <input type="number" step="0.1" min="0" placeholder="e.g. 12.5" value={form.feed}
                  onChange={(e) => setForm((f) => ({ ...f, feed: e.target.value }))} style={inputStyle} />
              </Field>
              <Field label="Milk Yield (L) *">
                <input type="number" step="0.1" min="0" placeholder="e.g. 8.0" value={form.milk}
                  onChange={(e) => setForm((f) => ({ ...f, milk: e.target.value }))} style={inputStyle} />
              </Field>
            </div>

            <div style={{ marginBottom: 20 }}>
              <Field label="Notes (optional)">
                <textarea value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  rows={2} placeholder="Any observation..." style={{ ...inputStyle, resize: "vertical" }} />
              </Field>
            </div>

            <div style={{ background: T.bgSurface, borderRadius: 10, padding: "10px 14px", marginBottom: 18, fontSize: 12, color: T.textMuted, lineHeight: 1.6 }}>
              <span style={{ color: T.green }}>⚡ Auto-BHPA:</span> Activity is computed from historical baseline automatically. Health alert fires instantly after save.
            </div>

            <button className="btn-primary" onClick={handleLog} disabled={loading} style={{ width: "100%", fontSize: 15, padding: "13px" }}>
              {loading ? "Running BHPA Analysis..." : "Save & Run BHPA →"}
            </button>
          </Card>

          {/* Alert Result */}
          {alert && (
            <div ref={alertRef} style={{ marginTop: 16, animation: "fadeIn 0.4s ease" }}>
              <Card style={{
                border: `1.5px solid ${alert.label ? T.red : T.green}`,
                background: alert.label ? T.redPale : T.greenPale,
                boxShadow: `0 0 24px ${alert.label ? "rgba(255,90,90,0.2)" : "rgba(45,208,122,0.15)"}`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <span style={{ fontSize: 24 }}>{alert.label ? "🚨" : "✅"}</span>
                  <div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 700, color: alert.label ? T.red : T.green }}>
                      {alert.label ? "Health Alert Triggered!" : "Animal is Healthy"}
                    </div>
                    <div style={{ fontSize: 12, color: T.textMuted }}>BHPA analysis complete</div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 12 }}>
                  {[["Score", alert.score, alert.label ? T.red : T.green], ["Feed Dev", alert.F, T.textMuted], ["Milk Dev", alert.M, T.textMuted]].map(([k, v, c]) => (
                    <div key={k} style={{ background: T.bgCard, borderRadius: 10, padding: "10px 12px", textAlign: "center" }}>
                      <div style={{ fontSize: 10, color: T.textDim, marginBottom: 4 }}>{k}</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: c }}>{v}</div>
                    </div>
                  ))}
                </div>
                {alert.label ? (
                  <div style={{ background: T.redPale, border: `1px solid ${T.red}44`, borderRadius: 10, padding: "10px 14px", fontSize: 13, color: T.red }}>
                    <b>Primary trigger:</b> {alert.trigger} deviation detected. Recommend veterinary inspection for <b>{animal?.name}</b>.
                  </div>
                ) : (
                  <div style={{ fontSize: 13, color: T.green }}>No deviation from baseline. Continue normal feeding schedule.</div>
                )}
              </Card>
            </div>
          )}
        </div>

        {/* Records Table */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontFamily: DISPLAY, fontSize: 18, color: T.text }}>Records — {animal?.name}</h3>
            <span style={{ fontSize: 12, color: T.textMuted }}>{results.length} entries</span>
          </div>
          <Card style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ overflowX: "auto", maxHeight: 620, overflowY: "auto" }}>
              <table>
                <thead style={{ position: "sticky", top: 0, background: T.bgCard, zIndex: 1 }}>
                  <tr>
                    {["Date", "Feed (kg)", "Milk (L)", "Activity", "Score", "F-Dev", "M-Dev", "Status", "Notes", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.length === 0 ? (
                    <tr><td colSpan={10} style={{ textAlign: "center", color: T.textMuted, padding: "40px" }}>No records yet. Log the first entry.</td></tr>
                  ) : (
                    [...results].reverse().map((r, i) => (
                      <tr key={i} className={r.label ? "alert-row" : ""}>
                        <td style={{ fontWeight: 500 }}>{r.date}</td>
                        <td>{r.feed}</td>
                        <td>{r.milk}</td>
                        <td>{r.activity}</td>
                        <td style={{ fontWeight: 700, color: r.label ? T.red : r.score >= 1.05 ? T.amber : T.green }}>{r.score}</td>
                        <td style={{ color: T.textMuted }}>{r.F}</td>
                        <td style={{ color: T.textMuted }}>{r.M}</td>
                        <td>{r.label ? <Badge label={`⚠ ${r.trigger}`} type="red" /> : <Badge label="✓ Healthy" type="green" />}</td>
                        <td style={{ color: T.textMuted, fontSize: 12 }}>{r.notes || "—"}</td>
                        <td>
                          <button onClick={() => handleDelete(i)} style={{ background: "transparent", border: "none", color: T.textDim, cursor: "pointer", fontSize: 16 }}>✕</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
