# WasteWise AI

**Think Green. Scan Smart. Waste Less.**

WasteWise AI is an intelligent, privacy-first waste identification and responsible disposal web application built with React, TypeScript, Tailwind CSS, and TensorFlow.js.

---

## Problem Statement

People frequently struggle to identify waste categories accurately, determine whether an item is recyclable in local facilities, prepare materials properly (such as rinsing or flattening), and keep hazardous e-waste out of everyday household trash.

## Proposed Solution

Users upload a photograph of waste directly in their browser. WasteWise AI uses an in-browser **TensorFlow.js / Teachable Machine** image classification model to identify the waste stream, report confidence scores and alternatives, and provide practical preparation, reuse, disposal, and safety guidance—without requiring a backend server or sending photos to external servers.

---

## Key Features

- **AI Waste Scanner:** Drag-and-drop or file-browse image upload with file validation, preview, TensorFlow.js lazy model loading & caching, confidence scoring, alternative predictions, low-confidence handling (default 65% threshold), and honest model-not-configured detection.
- **Smart Disposal Guide:** Comprehensive preparation, disposal, reuse, environmental impact, and safety precautions for **Plastic, Paper, Cardboard, Glass, Metal, Organic Waste, and E-Waste**, complete with search and category filters.
- **Analytics Dashboard:** Real-time Recharts visualizations (Pie, Bar, and Weekly Activity charts) calculated strictly from locally stored scans and activities.
- **Eco Points & Rewards:** Self-reported activity tracker for real-world sustainable actions, badges, milestones, and progress tracking (never auto-awarded for photo uploads).
- **Learning Center:** Educational modules, rotatable daily eco tips, and an interactive multiple-choice quiz with explanations and score tracking.
- **WasteWise Assistant:** Transparent rule-based local knowledge assistant with suggested prompts and category links, structured for future AI API integration.
- **Settings & Data Management:** Adjustable confidence threshold, storage usage overview, and clear/reset options with confirmation dialogs.

---

## Technology Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Routing & UI:** React Router (`HashRouter`), Lucide React, Framer Motion, Recharts
- **AI / ML:** TensorFlow.js (`@tensorflow/tfjs`) with Teachable Machine image classification support
- **Persistence:** Browser `localStorage` with schema validation
- **Deployment:** GitHub Actions + GitHub Pages (`base: '/wastewise-ai/'`)

---

## Screenshots

> Add screenshots of the live application here after deploying:
> - `docs/screenshots/home.png` — Overview & Hero Illustration
> - `docs/screenshots/scanner.png` — AI Waste Scanner
> - `docs/screenshots/dashboard.png` — Analytics Dashboard
> - `docs/screenshots/guide.png` — Smart Disposal Guide

---

## Installation & Local Development

### Prerequisites
- Node.js 18+ (tested with Node 20 / 24)
- npm 9+

### Setup Commands

```bash
git clone https://github.com/YOUR_USERNAME/wastewise-ai.git
cd wastewise-ai
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173/wastewise-ai/`).

### Production Build Check

```bash
npm run build
npm run preview
```

---

## AI Model Setup (Teachable Machine + TensorFlow.js)

WasteWise AI **does not generate fake AI predictions**. To activate live image classification:

1. Train an image classification model on [Teachable Machine](https://teachablemachine.withgoogle.com/) using these 7 class labels:
   - `Plastic`
   - `Paper`
   - `Cardboard`
   - `Glass`
   - `Metal`
   - `Organic Waste`
   - `E-Waste`
2. Export the model in **TensorFlow.js** format (Download my model).
3. Copy the exported files into `public/models/wastewise/`:
   - `public/models/wastewise/model.json`
   - `public/models/wastewise/metadata.json`
   - `public/models/wastewise/weights.bin`
4. Rebuild or refresh the app. The scanner loads the model lazily from `${import.meta.env.BASE_URL}models/wastewise/`.

---

## GitHub Pages Deployment

1. Create a GitHub repository named **`wastewise-ai`**.
2. Push your code to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: WasteWise AI MVP"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/wastewise-ai.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings -> Pages**.
4. Under **Build and deployment -> Source**, select **GitHub Actions**.
5. The included `.github/workflows/deploy.yml` workflow will build `dist/` and deploy automatically to:
   `https://YOUR_USERNAME.github.io/wastewise-ai/`

---

## Project Structure

```text
wastewise-ai/
├── .github/workflows/deploy.yml
├── public/
│   ├── favicon.svg
│   └── models/wastewise/
├── src/
│   ├── components/
│   │   ├── assistant/
│   │   ├── common/
│   │   └── layout/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   │   ├── ai/
│   │   ├── assistant/
│   │   └── storage/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Limitations

- Image classification requires exporting and placing real Teachable Machine TensorFlow.js model files into `public/models/wastewise/`.
- AI predictions are estimates; local municipal recycling acceptance rules vary by location.
- WasteWise Assistant uses a local rule-based knowledge base rather than a cloud LLM.
- Eco Points and scan history are stored locally in your browser's `localStorage` and are not synced across devices or independently verified.

## Future Enhancements

- Multilingual interface support for regional communities.
- Optional municipal facility lookup via open civic datasets.
- Live camera capture support alongside photo upload.
- Exportable eco-impact reports for student clubs and classrooms.
