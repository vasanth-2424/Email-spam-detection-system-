# Spam Detection — Analysis Engine

A modern Email Spam Detection web app UI built with React, Vite, Tailwind CSS, and Lucide React icons.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Features

- **Header**: App name "Spam Detection", subtitle "Analysis Engine", Scanner (active) and History tabs
- **Hero**: "Detect Fraud in Seconds" with subheading
- **Mail Content Scanner**: Textarea for email content, heuristic status, Clear and Scan Message (paper-plane icon)
- **Scanner Insights**: Shows Spam/Safe, risk level, and confidence % after scan
- **Mock analysis**: Empty input shows a warning; non-empty input runs dummy heuristic (keywords/short text → spam)

No backend required; all logic is client-side mock.
