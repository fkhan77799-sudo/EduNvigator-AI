export type ToolType =
  | "advisor"
  | "study-planner"
  | "scholarships"
  | "skill-roadmap"
  | "resume-assistant"
  | "interview-coach";

export interface ToolInfo {
  id: ToolType;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  badge: string;
  gradient: string;
}

export interface SavedHistoryItem {
  id: string;
  toolId: ToolType;
  toolTitle: string;
  promptSummary: string;
  responseContent: string;
  timestamp: string;
}

export interface CareerAdvisorForm {
  educationLevel: string;
  fieldOfStudy: string;
  interests: string;
  goals: string;
  preferredLocation: string;
}

export interface StudyPlannerForm {
  examOrSubject: string;
  availableHoursPerDay: string;
  studyDurationWeeks: string;
  TargetScore: string;
  weakAreas: string;
}

export interface ScholarshipForm {
  degreeLevel: string;
  provincialQuota: string;
  familyIncomeCategory: string;
  fieldOfInterest: string;
  targetCountry: string;
}

export interface SkillRoadmapForm {
  targetSkillOrRole: string;
  currentLevel: string;
  timeframeMonths: string;
  dailyTime: string;
}

export interface ResumeAssistantForm {
  targetJobTitle: string;
  experienceLevel: string;
  resumeText: string;
}

export interface InterviewCoachForm {
  jobTitleOrDegree: string;
  companyOrUniversity: string;
  interviewType: string;
}
