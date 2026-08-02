/**
 * KrishiPashu — Health Report Generator
 * Downloads a formatted .txt report for any animal.
 */

export function downloadReport(animal, records, results) {
  const rows = results
    .slice(-14)
    .map(
      (r) =>
        `${r.date}  |  Feed: ${r.feed}kg  |  Milk: ${r.milk}L  |  Activity: ${r.activity}/10  |  Score: ${r.score}  |  ${
          r.label ? `⚠ ALERT (${r.trigger})` : "✓ Healthy"
        }`
    )
    .join("\n");

  const alerts = results.filter((r) => r.label).length;
  const avgMilk = results.length
    ? (results.reduce((s, r) => s + r.milk, 0) / results.length).toFixed(2)
    : 0;
  const avgFeed = results.length
    ? (results.reduce((s, r) => s + r.feed, 0) / results.length).toFixed(2)
    : 0;
  const latest = results[results.length - 1];

  const text = [
    "═══════════════════════════════════════════════════════════",
    "           KRISHIPASHU — LIVESTOCK HEALTH REPORT",
    "     Behavioral Health Prediction Algorithm (BHPA) v2.0",
    "═══════════════════════════════════════════════════════════",
    "",
    `Animal Name    : ${animal.name}`,
    `Animal ID      : ${animal.id}`,
    `Type / Breed   : ${animal.type} — ${animal.breed}`,
    `Age            : ${animal.age} years`,
    `Weight         : ${animal.weight} kg`,
    `Report Date    : ${new Date().toLocaleDateString("en-IN", { dateStyle: "long" })}`,
    "",
    "─── SUMMARY ────────────────────────────────────────────────",
    `Total Records  : ${results.length} days`,
    `Total Alerts   : ${alerts} days flagged`,
    `Avg Feed Intake: ${avgFeed} kg/day`,
    `Avg Milk Yield : ${avgMilk} L/day`,
    `Current Status : ${latest?.label ? `⚠ ALERT — ${latest.trigger} deviation` : "✓ HEALTHY"}`,
    `Latest Score   : ${latest?.score} (threshold θ = 1.5)`,
    "",
    "─── LAST 14 DAYS DETAIL ────────────────────────────────────",
    rows,
    "",
    "─── ALGORITHM NOTES ────────────────────────────────────────",
    "BHPA computes a z-score normalised weighted deviation score:",
    "  Sᵢ = w₁·|fᵢ−f̄|/(σf+ε) + w₂·|mᵢ−m̄|/(σm+ε) + w₃·|aᵢ−ā|/(σa+ε)",
    "  Alert triggered when Sᵢ ≥ θ  (default θ = 1.5)",
    "  Weights adapt per-animal via gradient descent update rule.",
    "",
    "─── COPYRIGHT ──────────────────────────────────────────────",
    "© 2024–25 Khalekar Pooja Vikas, Pagare Pradip Sunil,",
    "Purohit Pruthvikumar Khetaram, Rohokale Vaibhav Ramchandra,",
    "Shaikh Parvej Yusuf, Shelke Nitin Laxman, Sangule Umesh Balasaheb",
    "Sanjivani College of Engineering, Kopargaon, Maharashtra.",
    "Filed under Copyright Act, 1957 (India). All Rights Reserved.",
    "═══════════════════════════════════════════════════════════",
  ].join("\n");

  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `KrishiPashu_${animal.name}_Report_${new Date().toISOString().split("T")[0]}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}
