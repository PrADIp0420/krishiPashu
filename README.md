<p align="center">
  <img src="./src/assets/logo.png" alt="KrishiPashu logo" title="KrishiPashu" width="140" />
</p>
<h1 align="center">KrishiPashu</h1>
<h3 align="center">Smart Livestock Management System</h3>
<p align="center">
  <b>Behavioral Health Prediction Algorithm (BHPA) v2.0</b><br/>
  Sanjivani College of Engineering, Kopargaon · Academic Year 2024–25<br/>
  <i>Healthy Animals · Prosperous Farmers</i>
</p>
<p align="center">
  <img src="https://img.shields.io/badge/React-18-blue?logo=react" />
  <img src="https://img.shields.io/badge/Status-Academic%20Project-orange" />
  <img src="https://img.shields.io/badge/License-All%20Rights%20Reserved-red" />
</p>
<p align="center">
  🎥 <a href="https://drive.google.com/file/d/1QtMfNVPW5H_rOKYk2VgMW3QlzJEKFmKm/view?usp=sharing"><b>Watch Demo Video</b></a>
</p>

---

## Description
KrishiPashu is a smart livestock management system that uses a **Behavioral Health Prediction Algorithm (BHPA)** to monitor animal health from daily feed and milk data. It flags deviations before they become serious problems — helping farmers keep animals healthy and operations profitable.

## Features
- **Auto BHPA Analysis** — Enter Feed + Milk daily. Activity is computed automatically. Health alerts fire instantly.
- **Real-time Health Alerts** — Score-based alerts showing the primary trigger (Feed / Milk / Activity deviation).
- **Health Reports** — Downloadable `.txt` report per animal with 14-day history and BHPA notes.
- **Animal Management** — Add, view, and delete animal profiles.
- **Daily Log** — Manual feed & milk entry with notes, saved locally.
- **Government Schemes** — 6 real schemes with apply links (Rashtriya Gokul Mission, NABARD, etc.).
- **Dark Theme UI** — Clean typography, animated sparklines, glowing alert cards.

## Demo Video
Watch a walkthrough of KrishiPashu here: [https://drive.google.com/file/d/1QtMfNVPW5H_rOKYk2VgMW3QlzJEKFmKm/view?usp=sharing](https://drive.google.com/file/d/1QtMfNVPW5H_rOKYk2VgMW3QlzJEKFmKm/view?usp=sharing)

## Project Structure
```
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
```

## Quick Start
```bash
cd krishipashu
npm install
npm start
```
Open `http://localhost:3000` in your browser.

## BHPA Algorithm
The health score for an animal on a given day is:

$$
S_i = w_1 \cdot \frac{|f_i - \bar{f}|}{\sigma_f + \epsilon} + w_2 \cdot \frac{|m_i - \bar{m}|}{\sigma_m + \epsilon} + w_3 \cdot \frac{|a_i - \bar{a}|}{\sigma_a + \epsilon}
$$

An alert fires when:

$$
S_i \geq \theta \quad (\theta = 1.5 \text{ by default})
$$

Weights adapt per-animal over time:

$$
w_k(t+1) = w_k(t) + \eta \cdot \nabla_k \cdot E(t)
$$

See [`src/utils/bhpa.js`](./src/utils/bhpa.js) for the full implementation.

## Authors
| Name |
|------|
| Khalekar Pooja Vikas |
| Pagare Pradip Sunil |
| Purohit Pruthvikumar Khetaram |
| Rohokale Vaibhav Ramchandra |
| Shaikh Parvej Yusuf |
| Shelke Nitin Laxman |
| Sangule Umesh Balasaheb |

**Sanjivani College of Engineering, Kopargaon, Maharashtra — 423603**

## Copyright
© 2024–25 the authors listed above. Filed under the Copyright Act, 1957 (India). All Rights Reserved.
