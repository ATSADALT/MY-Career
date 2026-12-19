export type AssessmentCatalogItem = {
  id: string; title: string; category: string; level: string;
  description: string; durationMinutes: number; questionCount: number;
  passMark: number; projectTitle: string; projectDescription: string;
};

export const assessmentCatalog: AssessmentCatalogItem[] = [
  {
    id: "python-beginner", title: "Python Programming", category: "Programming",
    level: "Beginner", description: "Check your understanding of Python fundamentals.",
    durationMinutes: 20, questionCount: 5, passMark: 60,
    projectTitle: "Build a Python Calculator",
    projectDescription: "Create a command-line calculator and submit its GitHub repository for review.",
  },
  {
    id: "web-development-beginner", title: "Web Development", category: "Web",
    level: "Beginner", description: "Test your HTML, CSS and JavaScript foundations.",
    durationMinutes: 20, questionCount: 5, passMark: 60,
    projectTitle: "Build a Personal Portfolio",
    projectDescription: "Create a responsive portfolio website and submit its GitHub repository for review.",
  },
];
