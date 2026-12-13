
import AsyncStorage from '@react-native-async-storage/async-storage';

const RESUME_STORAGE_KEY = '@my_career_saved_resumes';

export type SavedResume = {
  id: string;
  title: string;
  resumeType: string;
  design: string;
  details: Record<string, string>;
  updatedAt: string;
};

export async function getSavedResumes(): Promise<SavedResume[]> {
  try {
    const data = await AsyncStorage.getItem(RESUME_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Could not load resumes:', error);
    return [];
  }
}

export async function saveResume(resume: SavedResume): Promise<void> {
  const resumes = await getSavedResumes();

  const updatedResumes = [
    resume,
    ...resumes.filter(item => item.id !== resume.id),
  ];

  await AsyncStorage.setItem(
    RESUME_STORAGE_KEY,
    JSON.stringify(updatedResumes)
  );
}

export async function deleteResume(id: string): Promise<void> {
  const resumes = await getSavedResumes();

  const updatedResumes = resumes.filter(item => item.id !== id);

  await AsyncStorage.setItem(
    RESUME_STORAGE_KEY,
    JSON.stringify(updatedResumes)
  );
}
