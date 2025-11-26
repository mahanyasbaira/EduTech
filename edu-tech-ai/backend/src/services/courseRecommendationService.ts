import { CollegeSummary } from "./collegeFinderService";

export interface CourseRecommendation {
  title: string;
  provider: string;
  durationWeeks: number;
  suitability: number;
}

export const recommendCourses = (careerPath: string, interests: string[]): CourseRecommendation[] => {
  const templates = {
    "Data Science": [
      { title: "Applied Machine Learning", provider: "Coursera", durationWeeks: 6, suitability: 0.92 },
      { title: "SQL for Data Analysis", provider: "Udemy", durationWeeks: 4, suitability: 0.85 }
    ],
    "Front-end Engineering": [
      { title: "Advanced React", provider: "Coursera", durationWeeks: 5, suitability: 0.9 },
      { title: "Flutter Web", provider: "YouTube", durationWeeks: 3, suitability: 0.78 }
    ]
  };
  return templates[careerPath] ?? [
    { title: "Learning Agility", provider: "YouTube", durationWeeks: 2, suitability: 0.6 }
  ];
};
