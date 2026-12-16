import { featureThemes } from '../lib/featureThemes';

import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '../lib/userStorage';

const STORAGE_KEY = '@my_career_interview_progress';

type Question = {
  id: string;
  category: string;
  question: string;
  answer: string;
  tip: string;
};

const QUESTIONS: Question[] = [
  {
    id: 'hr1',
    category: 'HR',
    question: 'Tell me about yourself.',
    answer:
      'I am a student with an interest in learning and developing my professional skills. I enjoy solving problems, working with others and taking on new challenges. I am looking for an opportunity where I can apply what I have learned and grow professionally.',
    tip: 'Keep your introduction short. Mention your education, key skills, interests and career goal.',
  },
  {
    id: 'hr2',
    category: 'HR',
    question: 'What are your strengths?',
    answer:
      'My strengths include being adaptable, willing to learn and responsible. I try to manage my time well and stay focused on completing tasks. I also enjoy working with people and learning from feedback.',
    tip: 'Choose two or three genuine strengths and support them with a small example.',
  },
  {
    id: 'hr3',
    category: 'HR',
    question: 'What is your weakness?',
    answer:
      'Sometimes I spend too much time checking my work because I want it to be accurate. I am improving by setting time limits and prioritising tasks.',
    tip: 'Be honest. Choose a weakness you are actively working to improve.',
  },
  {
    id: 'hr4',
    category: 'HR',
    question: 'Why should we hire you?',
    answer:
      'As a fresher, I bring enthusiasm, a willingness to learn and a positive attitude. I am ready to work hard, accept feedback and develop the skills needed to contribute to the team.',
    tip: 'Connect your skills and attitude to what the role requires.',
  },
  {
    id: 'tech1',
    category: 'Technical',
    question: 'What is the difference between frontend and backend development?',
    answer:
      'Frontend development focuses on the parts of an application users see and interact with. Backend development handles server-side logic, databases and communication between systems.',
    tip: 'Give a simple example, such as a login page and the server that checks the login details.',
  },
  {
    id: 'tech2',
    category: 'Technical',
    question: 'What is a database?',
    answer:
      'A database is an organised collection of information that can be stored, accessed, managed and updated. Applications use databases to manage information such as users, products and orders.',
    tip: 'If possible, mention a database you have studied or used.',
  },
  {
    id: 'tech3',
    category: 'Technical',
    question: 'What is the purpose of HTML?',
    answer:
      'HTML stands for HyperText Markup Language. It is used to structure content on web pages, including headings, paragraphs, images, links and forms.',
    tip: 'Explain the purpose first, then give a simple example of an HTML element.',
  },
  {
    id: 'comm1',
    category: 'Communication',
    question: 'How do you handle disagreements in a team?',
    answer:
      'I listen to the other person’s point of view, explain my thoughts respectfully and focus on finding a solution that supports the team goal. If needed, I ask for guidance.',
    tip: 'Show that you listen, communicate respectfully and focus on solutions.',
  },
  {
    id: 'comm2',
    category: 'Communication',
    question: 'How would you explain a difficult topic to someone?',
    answer:
      'I would first understand what the person already knows. Then I would explain the topic in smaller steps, use simple examples and ask questions to check their understanding.',
    tip: 'Clarity matters more than using complicated words.',
  },
  {
    id: 'general1',
    category: 'General',
    question: 'Where do you see yourself in five years?',
    answer:
      'I hope to have developed strong professional skills, gained practical experience and become someone who can take responsibility for important tasks. I also want to continue learning in my field.',
    tip: 'Show ambition while keeping your answer realistic and relevant to the role.',
  },
  {
    id: 'general2',
    category: 'General',
    question: 'How do you manage your time?',
    answer:
      'I list my tasks, identify the most important deadlines and divide larger tasks into smaller steps. I review my progress regularly and adjust my plan when necessary.',
    tip: 'Mention a real method you use, such as a calendar or task list.',
  },
  {
    id: 'general3',
    category: 'General',
    question: 'Do you have any questions for us?',
    answer:
      'Yes. I would like to know what a typical day looks like in this role and what learning opportunities are available for someone starting their career.',
    tip: 'Always prepare one or two thoughtful questions about the role or team.',
  },
];

const CATEGORIES = ['All', 'HR', 'Technical', 'Communication', 'General'];

export default function InterviewPrepScreen() {
  const router = useRouter();

  const [category, setCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [completed, setCompleted] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [savedOnly, setSavedOnly] = useState(false);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        setCompleted(Array.isArray(data.completed) ? data.completed : []);
        setSaved(Array.isArray(data.saved) ? data.saved : []);
      }
    } catch {
      Alert.alert('Notice', 'Your previous practice progress could not be loaded.');
    } finally {
      setLoading(false);
    }
  };

  const saveProgress = async (
    nextCompleted: string[],
    nextSaved: string[],
  ) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completed: nextCompleted,
          saved: nextSaved,
        }),
      );
    } catch {
      Alert.alert('Error', 'Could not save your progress. Please try again.');
    }
  };

  const filteredQuestions = useMemo(() => {
    let result =
      category === 'All'
        ? QUESTIONS
        : QUESTIONS.filter((item) => item.category === category);

    if (savedOnly) {
      result = result.filter((item) => saved.includes(item.id));
    }

    return result;
  }, [category, savedOnly, saved]);

  const question = filteredQuestions[currentIndex];

  const selectCategory = (value: string) => {
    setCategory(value);
    setCurrentIndex(0);
    setShowAnswer(false);
    setSavedOnly(false);
  };

  const goToQuestion = (index: number) => {
    if (index < 0 || index >= filteredQuestions.length) return;
    setCurrentIndex(index);
    setShowAnswer(false);
  };

  const toggleCompleted = () => {
    if (!question) return;

    const next = completed.includes(question.id)
      ? completed.filter((id) => id !== question.id)
      : [...completed, question.id];

    setCompleted(next);
    saveProgress(next, saved);
  };

  const toggleSaved = () => {
    if (!question) return;

    const next = saved.includes(question.id)
      ? saved.filter((id) => id !== question.id)
      : [...saved, question.id];

    setSaved(next);
    saveProgress(completed, next);
  };

  const resetProgress = () => {
    Alert.alert(
      'Reset practice progress?',
      'This will clear completed questions and saved questions.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setCompleted([]);
            setSaved([]);
            setCategory('All');
            setSavedOnly(false);
            setCurrentIndex(0);
            setShowAnswer(false);
            saveProgress([], []);
          },
        },
      ],
    );
  };

  const progress = Math.round(
    (completed.length / QUESTIONS.length) * 100,
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Loading your practice...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => {
              if (router.canGoBack()) router.back();
              else router.replace('/');
            }}
            style={styles.backButton}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.eyebrow}>BUILD YOUR CONFIDENCE</Text>
          <Text style={styles.title}>Interview Preparation</Text>
          <Text style={styles.subtitle}>
            Practise common interview questions and get ready for your next opportunity.
          </Text>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <View>
              <Text style={styles.progressTitle}>Your practice progress</Text>
              <Text style={styles.progressSub}>
                {completed.length} of {QUESTIONS.length} questions completed
              </Text>
            </View>
            <Text style={styles.progressPercent}>{progress}%</Text>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${progress}%` }]}
            />
          </View>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{completed.length}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{saved.length}</Text>
              <Text style={styles.statLabel}>Saved</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>
                {QUESTIONS.length - completed.length}
              </Text>
              <Text style={styles.statLabel}>Remaining</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Choose a category</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {CATEGORIES.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => selectCategory(item)}
              style={[
                styles.categoryButton,
                category === item && !savedOnly && styles.categoryActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item && !savedOnly && styles.categoryTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={[styles.savedFilter, savedOnly && styles.savedFilterActive]}
          onPress={() => {
            setSavedOnly(!savedOnly);
            setCurrentIndex(0);
            setShowAnswer(false);
          }}
        >
          <Text
            style={[
              styles.savedFilterText,
              savedOnly && styles.savedFilterTextActive,
            ]}
          >
            ★ {savedOnly ? 'Showing saved questions' : 'View saved questions'}
          </Text>
        </TouchableOpacity>

        <View style={styles.practiceHeading}>
          <Text style={styles.sectionTitle}>Practice question</Text>
          {question && (
            <Text style={styles.questionCount}>
              {currentIndex + 1} / {filteredQuestions.length}
            </Text>
          )}
        </View>

        {question ? (
          <View style={styles.questionCard}>
            <View style={styles.questionTop}>
              <Text style={styles.questionCategory}>{question.category}</Text>
              <TouchableOpacity onPress={toggleSaved}>
                <Text style={styles.saveIcon}>
                  {saved.includes(question.id) ? '★ Saved' : '☆ Save'}
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.questionLabel}>QUESTION</Text>
            <Text style={styles.questionText}>{question.question}</Text>

            {!showAnswer ? (
              <TouchableOpacity
                style={styles.answerButton}
                onPress={() => setShowAnswer(true)}
              >
                <Text style={styles.answerButtonText}>Show sample answer</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.answerBox}>
                <Text style={styles.answerTitle}>Sample answer</Text>
                <Text style={styles.answerText}>{question.answer}</Text>

                <View style={styles.tipBox}>
                  <Text style={styles.tipTitle}>Interview tip</Text>
                  <Text style={styles.tipText}>{question.tip}</Text>
                </View>
              </View>
            )}

            <TouchableOpacity
              style={[
                styles.completeButton,
                completed.includes(question.id) && styles.completedButton,
              ]}
              onPress={toggleCompleted}
            >
              <Text style={styles.completeButtonText}>
                {completed.includes(question.id)
                  ? '✓ Completed — Undo'
                  : '✓ Mark as completed'}
              </Text>
            </TouchableOpacity>

            <View style={styles.navigationRow}>
              <TouchableOpacity
                style={[
                  styles.navButton,
                  currentIndex === 0 && styles.disabledButton,
                ]}
                disabled={currentIndex === 0}
                onPress={() => goToQuestion(currentIndex - 1)}
              >
                <Text style={styles.navText}>← Previous</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.navButton,
                  currentIndex === filteredQuestions.length - 1 &&
                    styles.disabledButton,
                ]}
                disabled={currentIndex === filteredQuestions.length - 1}
                onPress={() => goToQuestion(currentIndex + 1)}
              >
                <Text style={styles.navText}>Next →</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>
              {savedOnly ? 'No saved questions yet' : 'No questions available'}
            </Text>
            <Text style={styles.emptyText}>
              {savedOnly
                ? 'Save questions while practising and they will appear here.'
                : 'Choose another category to continue practising.'}
            </Text>
            <TouchableOpacity
              style={styles.answerButton}
              onPress={() => {
                setSavedOnly(false);
                setCategory('All');
                setCurrentIndex(0);
              }}
            >
              <Text style={styles.answerButtonText}>View all questions</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.tipsCard}>
          <Text style={styles.tipsHeading}>Quick interview tips</Text>
          <Text style={styles.quickTip}>• Research the company before the interview.</Text>
          <Text style={styles.quickTip}>• Practise speaking clearly and confidently.</Text>
          <Text style={styles.quickTip}>• Use real examples from your studies or projects.</Text>
          <Text style={styles.quickTip}>• Be honest when you do not know an answer.</Text>
          <Text style={styles.quickTip}>• Prepare questions to ask the interviewer.</Text>
        </View>

        <TouchableOpacity style={styles.resetButton} onPress={resetProgress}>
          <Text style={styles.resetText}>Reset practice progress</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F7FB',
  },
  loadingText: {
    marginTop: 12,
    color: '#64748B',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 22,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginBottom: 22,
  },
  backText: { color: '#1F2937', fontSize: 15, fontWeight: '700' },
  eyebrow: {
    color: featureThemes.interview.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  title: {
    fontSize: 29,
    fontWeight: '800',
    color: '#172554',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    marginBottom: 26,
    borderWidth: 1,
    borderColor: '#E8EDF5',
  },
  progressTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172554',
  },
  progressSub: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 5,
  },
  progressPercent: {
    fontSize: 23,
    fontWeight: '800',
    color: featureThemes.interview.primary,
  },
  progressTrack: {
    height: 9,
    backgroundColor: '#E8EEF8',
    borderRadius: 20,
    marginTop: 17,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: featureThemes.interview.primary,
    borderRadius: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 19,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#172554',
    fontWeight: '800',
    fontSize: 20,
  },
  statLabel: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 3,
  },
  sectionTitle: {
    color: '#172554',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 13,
  },
  categoryList: {
    gap: 9,
    paddingBottom: 12,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 22,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  categoryActive: {
    backgroundColor: featureThemes.interview.primary,
    borderColor: featureThemes.interview.primary,
  },
  categoryText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '700',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  savedFilter: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginTop: 5,
    marginBottom: 25,
  },
  savedFilterActive: {
    backgroundColor: '#FFF7DB',
    borderColor: '#EAB308',
  },
  savedFilterText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '700',
  },
  savedFilterTextActive: {
    color: '#92400E',
  },
  practiceHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  questionCount: {
    color: '#64748B',
    fontSize: 13,
    marginBottom: 13,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E8EDF5',
    padding: 18,
  },
  questionTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  questionCategory: {
    color: featureThemes.interview.primary,
    backgroundColor: featureThemes.interview.soft,
    overflow: 'hidden',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 12,
    fontWeight: '800',
  },
  saveIcon: {
    color: '#B7791F',
    fontSize: 13,
    fontWeight: '800',
  },
  questionLabel: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginTop: 25,
  },
  questionText: {
    color: '#172554',
    fontSize: 21,
    fontWeight: '800',
    lineHeight: 29,
    marginTop: 9,
    marginBottom: 22,
  },
  answerButton: {
    backgroundColor: featureThemes.interview.primary,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  answerButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  answerBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 13,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  answerTitle: {
    color: '#172554',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 8,
  },
  answerText: {
    color: '#475569',
    fontSize: 14,
    lineHeight: 22,
  },
  tipBox: {
    backgroundColor: featureThemes.interview.soft,
    borderRadius: 10,
    padding: 12,
    marginTop: 15,
  },
  tipTitle: {
    color: featureThemes.interview.primary,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 5,
  },
  tipText: {
    color: '#334155',
    fontSize: 13,
    lineHeight: 20,
  },
  completeButton: {
    backgroundColor: featureThemes.interview.soft,
    borderRadius: 12,
    padding: 13,
    alignItems: 'center',
    marginTop: 16,
  },
  completedButton: {
    backgroundColor: '#DCFCE7',
  },
  completeButtonText: {
    color: featureThemes.interview.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  navigationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    gap: 12,
  },
  navButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 11,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.35,
  },
  navText: {
    color: '#334155',
    fontWeight: '700',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8EDF5',
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#172554',
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    lineHeight: 21,
    marginVertical: 10,
  },
  tipsCard: {
    backgroundColor: featureThemes.interview.soft,
    borderRadius: 16,
    padding: 18,
    marginTop: 25,
  },
  tipsHeading: {
    color: '#172554',
    fontWeight: '800',
    fontSize: 16,
    marginBottom: 12,
  },
  quickTip: {
    color: '#334155',
    fontSize: 13,
    lineHeight: 23,
  },
  resetButton: {
    alignSelf: 'center',
    padding: 14,
    marginTop: 12,
  },
  resetText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '700',
  },
});
