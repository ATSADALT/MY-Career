
export type TechnicalTopic = {
  id: string;
  title: string;
  explanation: string;
  keyPoints: string[];
  formulas?: string[];
  example?: string;
  practicalApplication?: string;
};

export type TechnicalChapter = {
  id: string;
  title: string;
  importance: 'High' | 'Medium' | 'Basic';
  description: string;
  topics: TechnicalTopic[];
  shortQuestions: string[];
  longQuestions: string[];
  mcqs: {
    question: string;
    options: string[];
    answer: string;
    explanation: string;
  }[];
};

export type TechnicalSubject = {
  id: string;
  name: string;
  semester: string;
  branch: string;
  description: string;
  chapters: TechnicalChapter[];
};

export type TechnicalBranchContent = {
  branchId: string;
  branchName: string;
  subjects: TechnicalSubject[];
};
