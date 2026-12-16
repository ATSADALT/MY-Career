export type FeatureTheme = {
  primary: string;
  dark: string;
  soft: string;
  border: string;
};

export const featureThemes = {
  home: { primary: '#2563EB', dark: '#1D4ED8', soft: '#EFF6FF', border: '#BFDBFE' },
  careerGuide: { primary: '#7C3AED', dark: '#5B21B6', soft: '#F5F3FF', border: '#DDD6FE' },
  careerOpportunities: { primary: '#0891B2', dark: '#0E7490', soft: '#ECFEFF', border: '#A5F3FC' },
  resume: { primary: '#0D9488', dark: '#0F766E', soft: '#F0FDFA', border: '#99F6E4' },
  studyPlanner: { primary: '#EA580C', dark: '#C2410C', soft: '#FFF7ED', border: '#FED7AA' },
  skills: { primary: '#16A34A', dark: '#15803D', soft: '#F0FDF4', border: '#BBF7D0' },
  coding: { primary: '#4F46E5', dark: '#3730A3', soft: '#EEF2FF', border: '#C7D2FE' },
  interview: { primary: '#DB2777', dark: '#BE185D', soft: '#FDF2F8', border: '#FBCFE8' },
  placementPrep: { primary: '#9333EA', dark: '#7E22CE', soft: '#FAF5FF', border: '#E9D5FF' },
  placementOpportunities: { primary: '#0284C7', dark: '#0369A1', soft: '#F0F9FF', border: '#BAE6FD' },
  jobTracker: { primary: '#CA8A04', dark: '#A16207', soft: '#FEFCE8', border: '#FEF08A' },
  notifications: { primary: '#E11D48', dark: '#BE123C', soft: '#FFF1F2', border: '#FECDD3' },
  hackathons: { primary: '#0E7490', dark: '#155E75', soft: '#ECFEFF', border: '#A5F3FC' },
  progress: { primary: '#059669', dark: '#047857', soft: '#ECFDF5', border: '#A7F3D0' },
  profile: { primary: '#475569', dark: '#334155', soft: '#F8FAFC', border: '#CBD5E1' },
} satisfies Record<string, FeatureTheme>;
