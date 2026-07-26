import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ResponseViewer } from "./components/ResponseViewer";
import { HistoryDrawer } from "./components/HistoryDrawer";
import { SearchModal } from "./components/SearchModal";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

// Tools
import { CareerAdvisorTool } from "./components/tools/CareerAdvisorTool";
import { StudyPlannerTool } from "./components/tools/StudyPlannerTool";
import { ScholarshipTool } from "./components/tools/ScholarshipTool";
import { SkillRoadmapTool } from "./components/tools/SkillRoadmapTool";
import { ResumeAssistantTool } from "./components/tools/ResumeAssistantTool";
import { InterviewCoachTool } from "./components/tools/InterviewCoachTool";

import {
  ToolType,
  SavedHistoryItem,
  CareerAdvisorForm,
  StudyPlannerForm,
  ScholarshipForm,
  SkillRoadmapForm,
  ResumeAssistantForm,
  InterviewCoachForm,
} from "./types";
import { TOOLS_LIST } from "./data/samples";
import { Compass, Calendar, GraduationCap, GitCommit, FileText, MessageSquare, Sparkles } from "lucide-react";

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("edu_dark_mode");
    return saved ? JSON.parse(saved) : false;
  });

  const [activeTool, setActiveTool] = useState<ToolType>("advisor");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentResponse, setCurrentResponse] = useState<string | null>(null);
  const [currentToolTitle, setCurrentToolTitle] = useState<string>("AI Career Advisor");
  const [apiError, setApiError] = useState<string | null>(null);

  // History State
  const [historyItems, setHistoryItems] = useState<SavedHistoryItem[]>(() => {
    const saved = localStorage.getItem("edu_history_items");
    return saved ? JSON.parse(saved) : [];
  });
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState<boolean>(false);
  const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false);
  const [isCurrentSaved, setIsCurrentSaved] = useState<boolean>(false);

  // Sync Dark Mode with document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("edu_dark_mode", JSON.stringify(darkMode));
  }, [darkMode]);

  // Sync History with LocalStorage
  useEffect(() => {
    localStorage.setItem("edu_history_items", JSON.stringify(historyItems));
  }, [historyItems]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleSelectTool = (tool: ToolType | null) => {
    if (tool) {
      setActiveTool(tool);
      const found = TOOLS_LIST.find((t) => t.id === tool);
      if (found) setCurrentToolTitle(found.title);
      setCurrentResponse(null);
      setIsCurrentSaved(false);
      setApiError(null);

      setTimeout(() => {
        const el = document.getElementById("active-tool-workspace");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Generic fetcher for AI endpoints
  const executeApiCall = async (endpoint: string, payload: any, toolTitle: string) => {
    setIsLoading(true);
    setApiError(null);
    setCurrentResponse(null);
    setCurrentToolTitle(toolTitle);
    setIsCurrentSaved(false);

    try {
      const res = await fetch(`/api/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate AI response.");
      }

      setCurrentResponse(data.response);

      // Scroll to response viewer smoothly
      setTimeout(() => {
        const viewer = document.getElementById("response-output-area");
        if (viewer) viewer.scrollIntoView({ behavior: "smooth" });
      }, 200);
    } catch (err: any) {
      console.error(`API Error on ${endpoint}:`, err);
      setApiError(err.message || "Something went wrong. Please check your internet or try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Form Submissions
  const handleCareerAdvisorSubmit = (data: CareerAdvisorForm) => {
    executeApiCall("advisor", data, "AI Career Advisor");
  };

  const handleStudyPlannerSubmit = (data: StudyPlannerForm) => {
    executeApiCall("study-planner", data, "AI Study Planner");
  };

  const handleScholarshipSubmit = (data: ScholarshipForm) => {
    executeApiCall("scholarships", data, "AI Scholarship Assistant");
  };

  const handleSkillRoadmapSubmit = (data: SkillRoadmapForm) => {
    executeApiCall("skill-roadmap", data, "AI Skill Roadmap Generator");
  };

  const handleResumeAssistantSubmit = (data: ResumeAssistantForm) => {
    executeApiCall("resume-assistant", data, "AI Resume Assistant");
  };

  const handleInterviewCoachSubmit = (data: InterviewCoachForm) => {
    executeApiCall("interview-coach", data, "AI Interview Coach");
  };

  // History Management
  const handleSaveToHistory = (toolTitle: string, content: string) => {
    const newItem: SavedHistoryItem = {
      id: Date.now().toString(),
      toolId: activeTool,
      toolTitle,
      promptSummary: `Saved ${toolTitle} plan`,
      responseContent: content,
      timestamp: new Date().toLocaleDateString("en-PK", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setHistoryItems((prev) => [newItem, ...prev]);
    setIsCurrentSaved(true);
  };

  const handleSelectHistoryItem = (item: SavedHistoryItem) => {
    setActiveTool(item.toolId);
    setCurrentToolTitle(item.toolTitle);
    setCurrentResponse(item.responseContent);
    setIsCurrentSaved(true);

    setTimeout(() => {
      const viewer = document.getElementById("response-output-area");
      if (viewer) viewer.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  const handleClearAllHistory = () => {
    if (confirm("Are you sure you want to clear all saved plans history?")) {
      setHistoryItems([]);
    }
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistoryItems((prev) => prev.filter((item) => item.id !== id));
  };

  const getIconForTool = (id: ToolType) => {
    switch (id) {
      case "advisor":
        return Compass;
      case "study-planner":
        return Calendar;
      case "scholarships":
        return GraduationCap;
      case "skill-roadmap":
        return GitCommit;
      case "resume-assistant":
        return FileText;
      case "interview-coach":
        return MessageSquare;
      default:
        return Compass;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-blue-500 selection:text-white transition-colors duration-300 flex flex-col">
      {/* Header Bar */}
      <Header
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        onOpenHistory={() => setHistoryDrawerOpen(true)}
        activeTool={activeTool}
        onSelectTool={handleSelectTool}
        onSearchOpen={() => setSearchModalOpen(true)}
        historyCount={historyItems.length}
      />

      {/* Main Container */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onSelectTool={handleSelectTool}
          onExploreClick={() => {
            const el = document.getElementById("tools-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* Dashboard Tools Navigation Grid */}
        <section id="tools-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive AI Suite</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Select Your Student Planning Counselor
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Click any tool below to launch its customized Pakistani educational planner.
            </p>
          </div>

          {/* 6 Glassmorphism Tool Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOLS_LIST.map((tool) => {
              const IconComponent = getIconForTool(tool.id);
              const isSelected = activeTool === tool.id;

              return (
                <div
                  key={tool.id}
                  onClick={() => handleSelectTool(tool.id)}
                  className={`group relative p-6 rounded-2xl cursor-pointer transition-all duration-300 backdrop-blur-md border ${
                    isSelected
                      ? "bg-white dark:bg-slate-900 border-blue-600 dark:border-blue-500 shadow-2xl ring-2 ring-blue-500/30 scale-[1.02]"
                      : "bg-white/70 dark:bg-slate-900/70 border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-xl hover:-translate-y-1"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`p-3 rounded-xl text-white bg-gradient-to-tr ${tool.gradient} shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300 border border-blue-100 dark:border-blue-900">
                      {tool.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-2">
                    {tool.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {tool.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Active Tool Workspace Form Container */}
          <div id="active-tool-workspace" className="mt-12">
            {apiError && (
              <div className="mb-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-sm flex items-center justify-between">
                <span>⚠️ {apiError}</span>
                <button
                  onClick={() => setApiError(null)}
                  className="text-xs font-bold underline ml-2"
                >
                  Dismiss
                </button>
              </div>
            )}

            {activeTool === "advisor" && (
              <CareerAdvisorTool onSubmit={handleCareerAdvisorSubmit} isLoading={isLoading} />
            )}
            {activeTool === "study-planner" && (
              <StudyPlannerTool onSubmit={handleStudyPlannerSubmit} isLoading={isLoading} />
            )}
            {activeTool === "scholarships" && (
              <ScholarshipTool onSubmit={handleScholarshipSubmit} isLoading={isLoading} />
            )}
            {activeTool === "skill-roadmap" && (
              <SkillRoadmapTool onSubmit={handleSkillRoadmapSubmit} isLoading={isLoading} />
            )}
            {activeTool === "resume-assistant" && (
              <ResumeAssistantTool onSubmit={handleResumeAssistantSubmit} isLoading={isLoading} />
            )}
            {activeTool === "interview-coach" && (
              <InterviewCoachTool onSubmit={handleInterviewCoachSubmit} isLoading={isLoading} />
            )}

            {/* Response Output Display Area */}
            <div id="response-output-area">
              <ResponseViewer
                toolTitle={currentToolTitle}
                response={currentResponse}
                isLoading={isLoading}
                onSaveToHistory={handleSaveToHistory}
                isSaved={isCurrentSaved}
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <AboutSection />

        {/* Contact / FAQ Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Saved History Drawer */}
      <HistoryDrawer
        isOpen={historyDrawerOpen}
        onClose={() => setHistoryDrawerOpen(false)}
        historyItems={historyItems}
        onSelectHistoryItem={handleSelectHistoryItem}
        onClearAll={handleClearAllHistory}
        onDeleteItem={handleDeleteHistoryItem}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectTool={handleSelectTool}
      />
    </div>
  );
}
