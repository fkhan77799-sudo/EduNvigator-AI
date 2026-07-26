# EduNavigator AI – Student Success & Scholarship Planner

An intelligent, full-stack AI web application designed specifically to empower Pakistani students across all academic levels (Matric, FSc Pre-Medical, FSc Pre-Engineering, ICS, O/A Levels, BS/BBA, MS, and PhD) to make data-driven career choices, prepare for competitive exams, discover verified scholarships, build modern skill roadmaps, optimize resumes, and master interview preparation.

---

## 🎯 Real Problem Solved

Millions of Pakistani students face immense challenges when navigating higher education and early career planning:
- **Lack of Career Counseling**: Over 80% of students in tier-2 and tier-3 cities lack access to professional career guidance, leading to mismatched degree choices.
- **Fragmented & Unverified Scholarship Data**: Students frequently miss deadlines or fall victim to fake scholarship portals.
- **Exam Overwhelm**: Preparing for competitive entry tests like MDCAT, ECAT, NET (NUST), NAT, SAT, or university finals requires structured time-management routines that many struggle to build.
- **Skill Gap & Resume Rejection**: Fresh graduates often submit generic resumes lacking ATS keywords and action-oriented achievements.

**EduNavigator AI** bridges this gap by acting as a 24/7 personal academic counselor powered by Google Gemini AI.

---

## 🚀 Key Features

### 1. 🧭 AI Career Advisor
- Analyzes student education background (Matric/FSc/ICS/A-Levels), strengths, and personal interests.
- Generates 3-4 top high-demand career pathways aligned with both Pakistani university programs and global remote work trends.

### 2. 📅 AI Study Planner
- Builds personalized daily & weekly study timetables using Pomodoro principles and active recall techniques.
- Custom-tailored for MDCAT, ECAT, Board Exams, NAT, SAT, and University Finals.

### 3. 🎓 AI Scholarship Assistant
- Provides verified guidance on national grants (**HEC Need-Based**, **Ehsaas Undergraduate**, **PEEF**, **Provincial Endowment Funds**) and international awards (**Fulbright US**, **Chevening UK**, **DAAD Germany**, **Stipendium Hungaricum**, **Turkiye Burslari**, **MEXT Japan**, **CSC China**).
- Step-by-step document attestation checklist (HEC / IBCC) and Statement of Purpose (SOP) writing tips.

### 4. 🚀 AI Skill Roadmap Generator
- Creates step-by-step milestones (Beginner to Job-Ready) for Full-Stack Web Development, Data Science, AI/ML, UI/UX Design, and Cyber Security.
- Includes curated free learning resources and portfolio project ideas.

### 5. 📄 AI Resume Assistant
- Provides ATS score critique, structure recommendations, and bullet point rewrites transforming descriptions into high-impact action-result statements.

### 6. 💬 AI Interview Coach
- Generates mock interview question sets and model answers using the STAR method for top Pakistani companies (Systems Ltd, NetSol, Arbisoft) and university admission panels.

### 🌟 Bonus Features
- **🌙 Dark Mode**: Eye-friendly twilight dark theme toggle persisted in `localStorage`.
- **⚡ Typing & Loading Animations**: Interactive response streaming visualizer.
- **📄 1-Click PDF Export**: Download clean, formatted PDF reports with headers and page numbering (`jsPDF`).
- **💾 Local History Storage**: Save, search, copy, and manage previous AI advice sessions.
- **🔍 Quick Search Bar**: Instant feature filter modal.
- **🔊 Text-to-Speech (TTS)**: Listen to generated advice using browser SpeechSynthesis.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, Lucide React Icons, Motion animations
- **Backend**: Node.js, Express, `esbuild`, `tsx`
- **AI Integration**: `@google/genai` SDK with **Gemini 3.6 Flash** model
- **PDF Generation**: `jsPDF`
- **Markdown Rendering**: `react-markdown`

---

## 🤖 AI System Prompt Architecture

EduNavigator AI uses a specialized system prompt engineered for accuracy and safety:
1. **Contextual Awareness**: Tailored to Pakistani qualification frameworks (SSC, HSSC, ECAT, MDCAT, NUST, FAST, LUMS, COMSATS, etc.).
2. **Strict Verification**: Prohibits inventing non-existent scholarships or fake deadlines.
3. **Encouraging & Clear Language**: Simple, empathetic, and actionable guidance formatted with structured markdown headings and bullet points.

---

## 💻 Local Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/your-username/edunavigator-ai.git
   cd edunavigator-ai
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file or export your Gemini API key:
   ```env
   GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
   ```

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

5. **Build for Production**:
   ```bash
   npm run build
   npm run start
   ```

---

## 🌐 Deployment

### GitHub & Vercel / Cloud Run
- Deploy the frontend static assets and Node server bundle (`dist/server.cjs`).
- Configure `GEMINI_API_KEY` in your hosting service's Environment Variables settings.

---

## 📸 Screenshots

*(Include screenshots of the Dashboard, AI Study Planner, Scholarship Assistant, Dark Mode, and PDF Export here)*

---

## 🔗 Links

- **Live Demo**: [https://ais-dev-uiuhgjhschs6oxk7kqh3er-598198265585.asia-southeast1.run.app](https://ais-dev-uiuhgjhschs6oxk7kqh3er-598198265585.asia-southeast1.run.app)
- **GitHub Repository**: [https://github.com/your-username/edunavigator-ai](https://github.com/your-username/edunavigator-ai)

---

## 📄 License

This project is open-source and created for university final assignment submission and community educational benefit.
