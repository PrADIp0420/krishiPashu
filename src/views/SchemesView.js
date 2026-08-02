import { T, DISPLAY } from "../utils/theme";
import { Card } from "../components/UI";

const SCHEMES = [
  { name: "Rashtriya Gokul Mission", ministry: "Ministry of Fisheries, Animal Husbandry & Dairying", benefit: "Subsidised breeding services, conservation of indigenous breeds, establishment of Gokul Grams.", eligibility: "All cattle farmers", link: "https://dahd.nic.in/schemes/rashtriya-gokul-mission", icon: "🐄" },
  { name: "National Livestock Mission", ministry: "DAHD, Govt. of India", benefit: "Entrepreneurship development, skill training, breed improvement, insurance cover for livestock.", eligibility: "SC/ST & marginal farmers prioritised", link: "https://nlm.udyamimitra.in", icon: "🐃" },
  { name: "NABARD Dairy Entrepreneurship", ministry: "NABARD / Commercial Banks", benefit: "Credit-linked subsidy 25–33% for dairy units. Loans for purchase of cows, buffalo, and milking machines.", eligibility: "Farmers, cooperatives, SHGs", link: "https://www.nabard.org", icon: "🏦" },
  { name: "PM Matsya Sampada Yojana", ministry: "Ministry of Fisheries", benefit: "₹20,050 Cr scheme covering infrastructure, tech adoption, and cold chain for livestock + fisheries.", eligibility: "Individual farmers and cooperatives", link: "https://pmmsy.dof.gov.in", icon: "💰" },
  { name: "Pashu Kisan Credit Card", ministry: "Ministry of Agriculture", benefit: "Working capital loan for feed and healthcare at 4% interest rate (after subvention).", eligibility: "All livestock farmers", link: "https://www.nabard.org", icon: "💳" },
  { name: "Maharashtra Pashu Seva Kendra", ministry: "Maharashtra State Govt", benefit: "Free veterinary consultation, vaccination drives, artificial insemination, mobile vet units.", eligibility: "All Maharashtra farmers", link: "https://ahd.maharashtra.gov.in", icon: "🏥" },
];

export default function SchemesView() {
  return (
    <div style={{ animation: "fadeIn 0.4s ease" }}>
      <h2 style={{ fontFamily: DISPLAY, fontSize: 24, color: T.text, marginBottom: 8 }}>Government Veterinary Schemes</h2>
      <p style={{ color: T.textMuted, fontSize: 14, marginBottom: 24 }}>
        Subsidies, loans, and free services available for livestock farmers in India and Maharashtra.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16 }}>
        {SCHEMES.map((s) => (
          <Card key={s.name} hover>
            <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 700, color: T.text, marginBottom: 6 }}>{s.name}</div>
            <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.8 }}>{s.ministry}</div>
            <div style={{ fontSize: 13, color: T.text, lineHeight: 1.6, marginBottom: 10 }}>{s.benefit}</div>
            <div style={{ fontSize: 12, color: T.green, marginBottom: 12 }}>✓ Eligible: {s.eligibility}</div>
            <a href={s.link} target="_blank" rel="noreferrer"
              style={{ display: "inline-block", background: T.greenPale, color: T.green, borderRadius: 8, padding: "7px 16px", fontSize: 12, fontWeight: 600, textDecoration: "none", border: `1px solid ${T.green}33` }}>
              Apply / Learn More →
            </a>
          </Card>
        ))}
      </div>
    </div>
  );
}
