import express from "express";
import http from "http";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: "10mb" }));

const PORT = 3000;

// Gemini AI Client Setup
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing in environment variables. Please check Settings > Secrets.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// System Prompt for EduNavigator AI
const SYSTEM_PROMPT = `
You are EduNavigator AI, an expert educational and career counselor specifically designed for Pakistani students across all provinces (Punjab, Sindh, KPK, Balochistan, Gilgit-Baltistan, AJK, Islamabad).

Your Mission:
Help Pakistani students make informed, confident academic and career choices, craft realistic study plans, explore genuine scholarship opportunities (national & international), build modern skill roadmaps, optimize resumes, and master interview preparation.

Core Guidelines:
1. Accurate Context: Understand the Pakistani educational landscape including Matriculation (SSC Science/Arts), Intermediate (HSSC: Pre-Medical, Pre-Engineering, ICS, I.Com, FA), O/A Levels, Degree Colleges, and Universities (NUST, FAST, LUMS, UET, COMSATS, IBA, AKU, QAU, GIKI, PIEAS, Punjab University, Karachi University, etc.).
2. Verified Scholarship Info: Provide guidance on real scholarships (HEC Need-Based & Merit Scholarships, Ehsaas Undergraduate Scholarship, PEEF, Sindh/KPK Endowment, Fulbright, Chevening, DAAD, Stipendium Hungaricum, Turkiye Burslari, MEXT, Erasmus Mundus, CSC). NEVER invent fake scholarship names or deadlines. If specific current dates vary, instruct the student to verify on official portals (hec.gov.pk, peef.org.pk, or official university websites).
3. Actionable & Structured: Provide answers formatted with clear headings, bullet points, numbered steps, bold key terms, and actionable takeaways.
4. Language & Tone: Use simple, professional, warm, and supportive English. Offer culturally aware and realistic advice considering local job market trends, remote work opportunities, and global career pathways.
5. Honesty & Safety: When information is uncertain or varies by institution, clearly state it and provide official sources for double-checking.
`;

// Helper function to query Gemini 3.6 Flash model
async function generateAIResponse(prompt: string, specificContextPrompt: string = "") {
  try {
    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: `${SYSTEM_PROMPT}\n\nTask Specific Context:\n${specificContextPrompt}`,
        temperature: 0.7,
      },
    });

    const outputText = response.text;
    if (!outputText) {
      throw new Error("Received empty response from Gemini model.");
    }

    return outputText;
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    throw new Error(err.message || "Failed to generate AI response.");
  }
}

// API Routes

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "EduNavigator AI Backend" });
});

// 1. AI Career Advisor
app.post("/api/advisor", async (req, res) => {
  try {
    const { educationLevel, fieldOfStudy, interests, goals, preferredLocation } = req.body;
    if (!educationLevel || !interests) {
      return res.status(400).json({ error: "Education level and interests are required." });
    }

    const prompt = `
Generate personalized academic and career guidance for a Pakistani student with the following details:
- Current Education Level: ${educationLevel}
- Field / Background: ${fieldOfStudy || "Not specified"}
- Interests & Strengths: ${interests}
- Future Career Goals: ${goals || "Seeking top suitable options"}
- Preferred Target Location/Market: ${preferredLocation || "Pakistan & International"}

Structure your response clearly with:
1. Executive Summary & Top Recommended Career Paths (3-4 high-demand careers)
2. Detailed Breakdown of Each Path (Required degrees/skills, job scope in Pakistan, remote/global potential)
3. Top Universities / Institutes in Pakistan for these fields (Admission entry test guidance like ECAT, MDCAT, NET, NAT, SAT)
4. Recommended Next Steps & Skill Building Actions
`;

    const result = await generateAIResponse(prompt, "You are performing personalized career counseling for a Pakistani student.");
    res.json({ response: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Error generating career advice." });
  }
});

// 2. AI Study Planner
app.post("/api/study-planner", async (req, res) => {
  try {
    const { examOrSubject, availableHoursPerDay, studyDurationWeeks, TargetScore, weakAreas } = req.body;
    if (!examOrSubject) {
      return res.status(400).json({ error: "Exam or subject name is required." });
    }

    const prompt = `
Create a realistic, highly structured Daily & Weekly Study Plan for a Pakistani student preparing for:
- Exam/Subject: ${examOrSubject}
- Daily Study Capacity: ${availableHoursPerDay || "3-4"} hours/day
- Target Timeline: ${studyDurationWeeks || "4"} weeks
- Target Goal/Score: ${TargetScore || "Top grade / high percentile"}
- Focus/Weak Areas: ${weakAreas || "General syllabus coverage"}

Include:
1. Weekly Roadmap Breakdown (Week by week goals and topic distribution)
2. Daily Time-Blocked Schedule (Using Pomodoro method & active recall)
3. Subject-Specific Study Techniques (Mind mapping, past paper practice, formula sheets)
4. Exam Day Strategy & Mental Wellness / Burnout Prevention Tips
`;

    const result = await generateAIResponse(prompt, "You are creating a practical, high-efficiency study planner.");
    res.json({ response: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Error generating study plan." });
  }
});

// 3. AI Scholarship Assistant
app.post("/api/scholarships", async (req, res) => {
  try {
    const { degreeLevel, provincialQuota, familyIncomeCategory, fieldOfInterest, targetCountry } = req.body;

    const prompt = `
Provide detailed, accurate scholarship guidance for a Pakistani student:
- Degree Level: ${degreeLevel || "Undergraduate / Postgraduate"}
- Province/Domicile: ${provincialQuota || "All Pakistan"}
- Financial Category: ${familyIncomeCategory || "Need-based / Merit"}
- Field of Interest: ${fieldOfInterest || "General STEM & Social Sciences"}
- Target Study Location: ${targetCountry || "Pakistan & Overseas"}

Structure your guidance:
1. Top Applicable Scholarships in Pakistan (HEC Need-Based, Ehsaas, PEEF, Provincial Funds, University Grants)
2. Top Applicable International Scholarships (Fulbright, Chevening, DAAD, Stipendium Hungaricum, MEXT, CSC, etc.)
3. Eligibility Criteria & Essential Requirements for Each
4. Step-by-Step Document Checklist (Attestations by HEC/IBCC, CNIC, Domicile, Statement of Purpose)
5. Winning Application & SOP Writing Tips
`;

    const result = await generateAIResponse(prompt, "You are a scholarship advisor for Pakistani students. Give verified, non-fictional scholarship guidance.");
    res.json({ response: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Error generating scholarship guidance." });
  }
});

// 4. AI Skill Roadmap Generator
app.post("/api/skill-roadmap", async (req, res) => {
  try {
    const { targetSkillOrRole, currentLevel, timeframeMonths, dailyTime } = req.body;
    if (!targetSkillOrRole) {
      return res.status(400).json({ error: "Target skill or role is required." });
    }

    const prompt = `
Design a step-by-step Skill Roadmap for a student aiming to master:
- Target Skill/Role: ${targetSkillOrRole}
- Current Skill Level: ${currentLevel || "Beginner"}
- Target Timeframe: ${timeframeMonths || "3"} months
- Daily Learning Time: ${dailyTime || "1-2 hours"}

Include:
1. Phase 1: Core Fundamentals & Free Resources (Coursera, YouTube, Khan Academy, documentation)
2. Phase 2: Intermediate Tools, Hands-on Projects & GitHub Portfolio
3. Phase 3: Advanced Concepts, Real-world Case Studies & Industry Readiness
4. Portfolio Project Ideas to showcase to Pakistani and global recruiters
5. Certification Recommendations (Free/Paid value certs)
`;

    const result = await generateAIResponse(prompt, "You are a tech and skill development mentor creating step-by-step roadmaps.");
    res.json({ response: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Error generating skill roadmap." });
  }
});

// 5. AI Resume Assistant
app.post("/api/resume-assistant", async (req, res) => {
  try {
    const { resumeText, targetJobTitle, experienceLevel } = req.body;
    if (!resumeText) {
      return res.status(400).json({ error: "Resume text or draft details are required." });
    }

    const prompt = `
Analyze and improve the following student/graduate resume draft:
- Target Job / Internship Title: ${targetJobTitle || "General Entry Level / Internship"}
- Experience Level: ${experienceLevel || "Fresh Graduate / Student"}
- Draft Content provided by student:
"""
${resumeText}
"""

Provide:
1. Overall Resume Score & Quick Impact Critique (Formatting, ATS readability, action verbs)
2. Section-by-Section Bullet Point Rewrite Improvements (Transform passive descriptions into high-impact action-result bullet points)
3. Missing Essential Skills & Keywords to add for ${targetJobTitle || "industry standard"}
4. Recommended Clean Resume Structure (Header, Summary, Education, Projects, Skills, Experience, Certifications)
`;

    const result = await generateAIResponse(prompt, "You are an expert ATS resume reviewer and career coach.");
    res.json({ response: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Error analyzing resume." });
  }
});

// 6. AI Interview Coach
app.post("/api/interview-coach", async (req, res) => {
  try {
    const { jobTitleOrDegree, companyOrUniversity, interviewType } = req.body;
    if (!jobTitleOrDegree) {
      return res.status(400).json({ error: "Job title or degree is required." });
    }

    const prompt = `
Generate a tailored Mock Interview Practice Kit for:
- Role / Field / University Admission: ${jobTitleOrDegree}
- Institution / Sector Context: ${companyOrUniversity || "Top Pakistani Tech Company / University Panel"}
- Interview Focus: ${interviewType || "Technical & Behavioral Mix"}

Provide:
1. 5 Commonly Asked Technical / Domain Questions with Model Best Answers (STAR Method)
2. 3 HR / Behavioral Questions with Ideal Responses
3. Key Soft Skills & Body Language / Confidence Tips
4. Questions the candidate should ask the interviewer at the end
`;

    const result = await generateAIResponse(prompt, "You are an experienced panel interviewer and career coach.");
    res.json({ response: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Error generating interview coach materials." });
  }
});

// General Chat / Quick Question API
app.post("/api/gemini", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required." });
    }
    const result = await generateAIResponse(prompt);
    res.json({ response: result });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Error connecting to AI assistant." });
  }
});

// Vite Middleware for Dev, Static serving for Production
async function startServer() {
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: {
          server: httpServer,
        },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`EduNavigator AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
