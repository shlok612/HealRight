# HealRight | Evidence-First Health Misinformation Verification Platform

> **Tagline:** Don't just trust health information. Check the evidence.

HealRight is an evidence-first health misinformation verification and media-information-literacy (MIL) platform built according to the specifications in `Healright.pdf`.

---

## 🌟 Key Features

1. **Evidence-First Verification Workflow**:
   - Claim extraction & sub-claim atomic decomposition.
   - Live & simulated literature retrieval integrating PubMed (NCBI E-utilities) and Europe PMC REST APIs.
   - Whitelisted authority sources: WHO, CDC, NIH, NHS, FDA, ICMR, MoHFW India.
   - Contradiction & uncertainty analysis.
   - Health risk level classification (`LOW`, `MODERATE`, `HIGH`, `CRITICAL`).

2. **Controlled Verdict System**:
   - `SUPPORTED`
   - `MOSTLY SUPPORTED`
   - `PARTIALLY SUPPORTED`
   - `INSUFFICIENT EVIDENCE`
   - `NOT SUPPORTED`
   - `CONTRADICTED`
   - `CONTEXT REQUIRED`

3. **Transparent Evidence Support Index**:
   - Explicit non-probabilistic scoring formula (+30 for Cochrane/RCTs, +25 for WHO guidelines, -35 for medical consensus refutation).

4. **Multi-Input Verification**:
   - Text claims, pasted full-length articles, URL scraping, and Screenshot/Image Upload (PNG, JPG, WEBP) with OCR.

5. **Interactive Evidence Graph & Visualizations**:
   - Visual node topology connecting claims to atomic sub-claims, retrieved citations, and authority stance indicators.

6. **Doctor-Question Generator**:
   - Clinical-grade question generation helping users print or copy structured questions for their physician.

7. **Multilingual & Internationalization (i18n)**:
   - Initial native UI support for **English (EN)**, **Hindi (HI - हिंदी)**, and **Odia (OR - ଓଡ଼ିଆ)** with automatic script detection.

8. **Global Misinformation Activity Map**:
   - Interactive world snapshot map displaying country risk indexes, trending health claim categories, and sample claim databases.

9. **Media & Information Literacy (MIL) Hub**:
   - Micro-learning lessons on spotting clickbait, preprints vs peer review, and logical fallacies, accompanied by interactive self-assessment quizzes.

---

## 🏗 Monorepo Architecture

```
HealRight/
├── frontend/                   # Next.js 14 Web Application
│   ├── src/
│   │   ├── app/                # Next.js App Router (pages, layout, globals.css)
│   │   ├── components/         # UI components (ClaimInput, VerdictCard, EvidenceGraph, ScoreBreakdown, DoctorQuestions, GlobalMisinformationMap, LearningHub, TrustedSources)
│   │   ├── lib/                # API client, i18n dictionaries (EN, HI, OR)
│   │   └── types/              # TypeScript interfaces
│   ├── package.json
│   └── tailwind.config.js
├── backend/                    # Python FastAPI Backend
│   ├── app/
│   │   ├── main.py             # FastAPI entry point
│   │   ├── api/                # Router endpoints (/verify, /ocr, /map-data, /health)
│   │   ├── services/           # PubMed retriever, verdict scoring engine, OCR service, map service
│   │   └── models/             # Pydantic schemas
│   ├── tests/                  # Pytest test suite
│   └── requirements.txt
├── docker-compose.yml          # Container orchestrator
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Run Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
- Interactive API Docs: `http://localhost:8000/docs`

### 2. Run Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
- Web Application UI: `http://localhost:3000`

### 3. Run Automated Tests
```bash
python -m pytest backend/tests
```

### 4. Run via Docker Compose
```bash
docker-compose up --build
```

---

## ⚕️ Safety Positioning & Medical Disclaimer

> **Medical Disclaimer:** HealRight provides evidence-based health information and does not diagnose conditions, prescribe treatment, or replace professional medical advice.
