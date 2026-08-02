import { useState } from "react";
import { T } from "./utils/theme";
import { DB } from "./utils/db";
import GlobalStyle from "./components/GlobalStyle";
import Header from "./components/Header";
import Dashboard from "./views/Dashboard";
import AnimalsView from "./views/AnimalsView";
import LogView from "./views/LogView";
import SchemesView from "./views/SchemesView";
import DetailView from "./views/DetailView";

// Seed demo data on first load
DB.seedIfEmpty();

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [animals, setAnimals] = useState(DB.getAnimals());
  const [selectedAnimal, setSelectedAnimal] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleNav = (newTab) => {
    setTab(newTab);
    setSelectedAnimal(null);
    setAnimals(DB.getAnimals());
    setRefreshKey((k) => k + 1);
  };

  const handleSelectAnimal = (animal) => {
    setSelectedAnimal(animal);
    setTab("detail");
  };

  return (
    <div style={{ background: T.bg, minHeight: "100vh" }}>
      <GlobalStyle />
      <Header tab={tab} onNav={handleNav} />

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 24px" }}>
        {tab === "dashboard" && <Dashboard animals={animals} refresh={refreshKey} />}

        {tab === "animals" && (
          <AnimalsView
            animals={animals}
            setAnimals={(a) => { setAnimals(a); }}
            onSelect={handleSelectAnimal}
          />
        )}

        {tab === "detail" && selectedAnimal && (
          <DetailView animal={selectedAnimal} onBack={() => handleNav("animals")} />
        )}

        {tab === "log" && <LogView animals={animals} />}

        {tab === "schemes" && <SchemesView />}
      </main>

      <footer style={{ borderTop: `1px solid ${T.border}`, padding: "20px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 11, color: T.textDim, lineHeight: 1.9 }}>
          © 2024–25{" "}
          <span style={{ color: T.textMuted }}>KrishiPashu — BHPA v2.0</span>{" "}
          · Sanjivani College of Engineering, Kopargaon, Maharashtra
          <br />
          Khalekar Pooja Vikas · Pagare Pradip Sunil · Purohit Pruthvikumar Khetaram ·
          Rohokale Vaibhav Ramchandra · Shaikh Parvej Yusuf · Shelke Nitin Laxman · Sangule Umesh Balasaheb
          <br />
          <span style={{ color: T.textDim }}>Copyright Act, 1957 (India) · All Rights Reserved</span>
        </div>
      </footer>
    </div>
  );
}
