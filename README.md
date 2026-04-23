# Global AI Governance Dashboard

Welcome to the **Global AI Governance Dashboard**, a high-fidelity React application designed to streamline the intake, assessment, and prioritization of AI initiatives.

## Features

*   **Intake Drag & Drop:** Drop `.txt` or `.md` project briefs to automatically extract key values using an API parsing engine.
*   **Form Auto-Population:** Extracted text intelligently fills a comprehensive 9-section framework.
*   **Missing Field Alerts:** Important missing required fields visually flash to attract user attention.
*   **Strategic Prioritization Matrix:** Automatically categorizes submitted initiatives based on Feasibility and Value scores into strategic workstreams (e.g., Quick Wins, Major Projects).
*   **Value vs. Feasibility Chart:** An interactive Bubble Chart mapping all submissions, with sizes representing overall priority scores.

## Sections Assessed
1. Identification & Basic Info
2. Governance Roles (Business, Technical, Risk, Data)
3. Data Sources, Privacy & Security
4. Autonomy & Agentic Assessment
5. Collaboration & Jurisdiction
6. Compliance & Prohibited Use
7. Committee Steering (Scoring)

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Start the Dev Server:**
    ```bash
    npm run dev
    ```
3.  **Local API Setup (Optional):**
    For complete drag-and-drop file parsing, you will need to run the application using Vercel CLI to utilize the serverless functions in the `api/` directory:
    ```bash
    npx vercel dev
    ```
    *Note: If running purely via `npm run dev`, a built-in client-side fallback will simulate the extraction locally.*

## Tech Stack
*   **Frontend:** React 19, Vite, Framer Motion
*   **Charting:** Recharts
*   **Icons:** Lucide-React
*   **Backend (Serverless):** Vercel Node.js Functions
*   **File Parsing:** Mammoth.js (for DOCX support)
