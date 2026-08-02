<p align="center"> <img src="./src/assets/logo.png" alt="KrishiPashu logo" title="KrishiPashu" width="140" /> </p> <h1 align="center">KrishiPashu — Smart Livestock Management System</h1> <p align="center"> <b>Behavioral Health Prediction Algorithm (BHPA) v2.0</b><br> Sanjivani College of Engineering, Kopargaon · Academic Year 2024–25<br> <i>Healthy Animals · Prosperous Farmers</i> </p>
Description

KrishiPashu is a smart livestock management system that uses a Behavioral Health Prediction Algorithm (BHPA) to monitor animal health from daily feed and milk data, flagging deviations before they become serious problems — helping farmers keep animals healthy and operations profitable.

Features
-Auto BHPA Analysis — Enter Feed + Milk daily. Activity is computed automatically. Health  alerts fire instantly.
-Real-time Health Alerts — Score-based alerts showing the primary trigger (Feed / Milk / Activity deviation)
-Health Reports — Downloadable .txt report per animal with 14-day history and BHPA notes
-Animal Management — Add, view, and delete animal profiles
-Daily Log — Manual feed & milk entry with notes, saved locally
-Government Schemes — 6 real schemes with apply links (Rashtriya Gokul Mission, NABARD, etc.)
-Dark Theme UI — Clean typography, animated sparklines, glowing alert cards 


Project Structure
krishipashu/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── index.js
│   ├── assets/
│   │   └── logo.png
│   ├── components/
│   │   ├── GlobalStyle.js
│   │   ├── Header.js
│   │   └── UI.js
│   ├── views/
│   │   ├── Dashboard.js
│   │   ├── AnimalsView.js
│   │   ├── LogView.js
│   │   ├── DetailView.js
│   │   └── SchemesView.js
│   └── utils/
│       ├── bhpa.js
│       ├── db.js
│       ├── report.js
│       └── theme.js
└── package.json


Quick Start
bash
cd krishipashu
npm install
npm start

Open http://localhost:3000 in your browser.

BHPA Algorithm
Sᵢ = w₁·|fᵢ−f̄|/(σf+ε) + w₂·|mᵢ−m̄|/(σm+ε) + w₃·|aᵢ−ā|/(σa+ε)
Alert if Sᵢ ≥ θ (default θ = 1.5)
Weights adapt per-animal: wₖ(t+1) = wₖ(t) + η·∇ₖ·E(t)

See src/utils/bhpa.js for the full implementation.

Copyright

© 2024–25 Khalekar Pooja Vikas, Pagare Pradip Sunil, Purohit Pruthvikumar Khetaram, Rohokale Vaibhav Ramchandra, Shaikh Parvej Yusuf, Shelke Nitin Laxman, Sangule Umesh Balasaheb Sanjivani College of Engineering, Kopargaon, Maharashtra — 423603 Filed under Copyright Act, 1957 (India) · All Rights Reserved.