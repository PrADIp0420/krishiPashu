import { useState } from "react";
import { T, DISPLAY } from "../utils/theme";
import { DB } from "../utils/db";
import { runBHPA } from "../utils/bhpa";
import { Card, Badge, ScoreGauge, Field, inputStyle } from "../components/UI";

export default function AnimalsView({ animals, setAnimals, onSelect }) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ id: "", name: "", type: "Cow", breed: "", age: "", weight: "", tag: "" });
  const [err, setErr] = useState("");

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleAdd = () => {
    if (!form.id || !form.name || !form.breed || !form.age) { setErr("Please fill all required fields."); return; }
    if (animals.find((a) => a.id === form.id)) { setErr("Animal ID already exists."); return; }
    const updated = DB.addAnimal({ ...form, age: +form.age, weight: +form.weight });
    setAnimals(updated);
    setShowAdd(false);
    setForm({ id: "", name: "", type: "Cow", breed: "", age: "", weight: "", tag: "" });
    setErr("");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this animal and all its records?")) return;
    setAnimals(DB.deleteAnimal(id));
  };

  return (
    <div style={{ animation: "fadeIn 0.4s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ fontFamily: DISPLAY, fontSize: 24, color: T.text }}>Animals</h2>
        <button className="btn-primary" onClick={() => setShowAdd(!showAdd)}>+ Add Animal</button>
      </div>

      {showAdd && (
        <Card style={{ marginBottom: 24, border: `1px solid ${T.borderGlow}` }}>
          <h3 style={{ fontFamily: DISPLAY, fontSize: 18, marginBottom: 18, color: T.green }}>Register New Animal</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14 }}>
            {[
              { key: "id", label: "Animal ID *", placeholder: "e.g. KP004" },
              { key: "name", label: "Name *", placeholder: "e.g. Nandini" },
              { key: "breed", label: "Breed *", placeholder: "e.g. Gir" },
              { key: "age", label: "Age (years) *", placeholder: "3", type: "number" },
              { key: "weight", label: "Weight (kg)", placeholder: "400", type: "number" },
              { key: "tag", label: "Tag Color", placeholder: "e.g. Green" },
            ].map(({ key, label, placeholder, type }) => (
              <Field key={key} label={label}>
                <input type={type || "text"} placeholder={placeholder} value={form[key]}
                  onChange={(e) => set(key, e.target.value)} style={inputStyle} />
              </Field>
            ))}
            <Field label="Type *">
              <select value={form.type} onChange={(e) => set("type", e.target.value)} style={inputStyle}>
                <option>Cow</option><option>Buffalo</option><option>Goat</option>
              </select>
            </Field>
          </div>
          {err && <div style={{ color: T.red, fontSize: 13, marginTop: 10 }}>{err}</div>}
          <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
            <button className="btn-primary" onClick={handleAdd}>Register Animal</button>
            <button className="btn-secondary" onClick={() => { setShowAdd(false); setErr(""); }}>Cancel</button>
          </div>
        </Card>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 }}>
        {animals.map((a) => {
          const res = runBHPA(DB.getRecords(a.id));
          const latest = res[res.length - 1];
          return (
            <Card key={a.id} hover style={{ cursor: "pointer" }} onClick={() => onSelect(a)}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <div>
                  <div style={{ fontFamily: DISPLAY, fontSize: 20, fontWeight: 700 }}>{a.name}</div>
                  <div style={{ fontSize: 12, color: T.textMuted, marginTop: 3 }}>{a.breed} {a.type} · Age {a.age}yr · {a.weight}kg</div>
                  <div style={{ marginTop: 8 }}><Badge label={a.id} type="dim" /></div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <Badge label={latest?.label ? "⚠ Alert" : "✓ Healthy"} type={latest?.label ? "red" : "green"} />
                  <div style={{ marginTop: 10, fontSize: 24, fontWeight: 700, color: res.filter((r) => r.label).length > 0 ? T.red : T.textDim }}>
                    {res.filter((r) => r.label).length}
                  </div>
                  <div style={{ fontSize: 10, color: T.textMuted }}>alerts</div>
                </div>
              </div>
              {latest && <ScoreGauge score={latest.score} />}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontSize: 12, color: T.textMuted }}>
                <span>{DB.getRecords(a.id).length} records</span>
                <span style={{ color: T.green }}>View Details →</span>
              </div>
              <button className="btn-danger" style={{ marginTop: 12, padding: "6px 14px", fontSize: 12, borderRadius: 8 }}
                onClick={(e) => { e.stopPropagation(); handleDelete(a.id); }}>
                Delete
              </button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
