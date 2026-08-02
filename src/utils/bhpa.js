/**
 * Behavioral Health Prediction Algorithm (BHPA) v2.0
 * KrishiPashu — Smart Livestock Management System
 *
 * © 2024–25 Khalekar Pooja Vikas, Pagare Pradip Sunil,
 * Purohit Pruthvikumar Khetaram, Rohokale Vaibhav Ramchandra,
 * Shaikh Parvej Yusuf, Shelke Nitin Laxman, Sangule Umesh Balasaheb
 * Sanjivani College of Engineering, Kopargaon — All Rights Reserved.
 * Filed under Copyright Act, 1957 (India).
 */

const mean = (arr) => arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : 0;
const std = (arr) => {
  if (arr.length < 2) return 0;
  const mu = mean(arr);
  return Math.sqrt(arr.reduce((s, v) => s + (v - mu) ** 2, 0) / arr.length);
};

/**
 * Run BHPA on an array of daily records.
 * Each record: { date, feed, milk, activity, confirmed? }
 * Returns enriched records with: F, M, A, score, label, trigger, confidence, weights
 */
export function runBHPA(records, theta = 1.5, eta = 0.05, eps = 0.1) {
  if (!records || records.length === 0) return [];

  let w = [0.4, 0.4, 0.2]; // initial weights: feed, milk, activity
  const hist = { f: [], m: [], a: [] };

  return records.map((rec) => {
    const { feed, milk, activity } = rec;

    // Step 1: Deviation scores (Eq. 2–4)
    const F = hist.f.length ? Math.abs(feed - mean(hist.f)) / (std(hist.f) + eps) : 0;
    const M = hist.m.length ? Math.abs(milk - mean(hist.m)) / (std(hist.m) + eps) : 0;
    const A = hist.a.length ? Math.abs(activity - mean(hist.a)) / (std(hist.a) + eps) : 0;

    // Step 2: Weighted health score (Eq. 5–6)
    const score = w[0] * F + w[1] * M + w[2] * A;

    // Step 3: Classification (Eq. 7a/7b)
    const label = score >= theta ? 1 : 0;
    const trigger = label
      ? F >= M && F >= A ? "Feed" : M >= A ? "Milk" : "Activity"
      : null;
    const confidence = Math.round(Math.min(99, 70 + Math.abs(score - theta) * 15));

    // Step 4: Adaptive weight update (Eq. 8)
    if (rec.confirmed !== undefined) {
      const err = label - rec.confirmed;
      const grads = [F, M, A];
      w = w.map((wk, k) => wk + eta * grads[k] * err);
      const s = w.reduce((a, b) => a + b, 0) || 1;
      w = w.map((wk) => wk / s);
    }

    // Step 5: Update rolling stats
    hist.f.push(feed);
    hist.m.push(milk);
    hist.a.push(activity);

    return {
      ...rec,
      F: +F.toFixed(3),
      M: +M.toFixed(3),
      A: +A.toFixed(3),
      score: +score.toFixed(3),
      label,
      trigger,
      confidence,
      weights: [...w],
    };
  });
}
