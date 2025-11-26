import { CourseRecommendation } from "./courseRecommendationService";

export interface SkillStep {
  title: string;
  description: string;
  timelineWeeks: number;
  resources: string[];
}

export const buildSkillPath = (career: string, currentLevel: "beginner" | "intermediate" | "advanced"): SkillStep[] => {
  const basePath: Record<string, string[]> = {
    "Data Science": ["Python fundamentals", "Statistics & Probability", "Project-based portfolio"],
    "Product Design": ["Design thinking", "User research", "Rapid prototyping"],
    "AI Research": ["Mathematics", "ML theory", "Research paper read"],
    "Front-end Engineering": ["JavaScript core", "UI Animations", "Progressive Web Apps"]
  };
  const topics = basePath[career] ?? ["Learning to learn", "Mentorship", "Capstone"].map((item) => item);
  return topics.map((topic, index) => ({
    title: `${topic} (${currentLevel})`,
    description: `Focus on ${topic.toLowerCase()} to strengthen your ${career} readiness.`,
    timelineWeeks: 2 + index,
    resources: [`${topic} bootcamp`, `${topic} practice labs`]
  }));
};
