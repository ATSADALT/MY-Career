import { featureThemes } from '../lib/featureThemes';

import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '../lib/userStorage';

const STORAGE_KEY = '@my_career_skill_progress';

type Lesson = {
  id: string;
  title: string;
  description: string;
  task: string;
};

type LearningPath = {
  id: string;
  title: string;
  category: string;
  icon: string;
  color: string;
  description: string;
  lessons: Lesson[];
};

const learningPaths: LearningPath[] = [
  {
    id: 'web',
    title: 'Web Development',
    category: 'Technology',
    icon: '💻',
    color: featureThemes.skills.soft,
    description: 'Learn how to build websites from scratch.',
    lessons: [
      {
        id: 'web1',
        title: 'Introduction to HTML',
        description: 'Understand the structure of a webpage and common HTML elements.',
        task: 'Create a simple webpage with a heading, paragraph and image.',
      },
      {
        id: 'web2',
        title: 'Learn CSS',
        description: 'Learn how to style webpages using colors, fonts and layouts.',
        task: 'Style your webpage with a background color and custom fonts.',
      },
      {
        id: 'web3',
        title: 'JavaScript Basics',
        description: 'Understand variables, functions and basic programming logic.',
        task: 'Write a small program that displays a welcome message.',
      },
      {
        id: 'web4',
        title: 'Build Your First Website',
        description: 'Combine HTML, CSS and JavaScript into a small project.',
        task: 'Build a personal portfolio webpage.',
      },
    ],
  },
  {
    id: 'python',
    title: 'Python Programming',
    category: 'Technology',
    icon: '🐍',
    color: '#DBEAFE',
    description: 'Start programming with beginner-friendly Python.',
    lessons: [
      {
        id: 'py1',
        title: 'Introduction to Python',
        description: 'Understand Python and where it is used.',
        task: 'Install Python or open an online Python editor.',
      },
      {
        id: 'py2',
        title: 'Variables and Data Types',
        description: 'Learn strings, numbers, booleans and variables.',
        task: 'Create variables for your name, age and favourite subject.',
      },
      {
        id: 'py3',
        title: 'Conditions and Loops',
        description: 'Learn if statements, for loops and while loops.',
        task: 'Write a program that prints numbers from 1 to 10.',
      },
      {
        id: 'py4',
        title: 'Python Mini Project',
        description: 'Use your knowledge to create a simple program.',
        task: 'Create a basic calculator using Python.',
      },
    ],
  },
  {
    id: 'excel',
    title: 'Excel and Data Skills',
    category: 'Business',
    icon: '📊',
    color: '#DCFCE7',
    description: 'Learn spreadsheets and useful data skills.',
    lessons: [
      {
        id: 'ex1',
        title: 'Excel Basics',
        description: 'Understand workbooks, worksheets, rows and columns.',
        task: 'Create a spreadsheet with your weekly study timetable.',
      },
      {
        id: 'ex2',
        title: 'Formulas and Functions',
        description: 'Learn SUM, AVERAGE, MIN and MAX.',
        task: 'Calculate the average of five subject marks.',
      },
      {
        id: 'ex3',
        title: 'Charts and Tables',
        description: 'Organise data and create simple charts.',
        task: 'Create a chart showing your subject marks.',
      },
      {
        id: 'ex4',
        title: 'Data Analysis',
        description: 'Learn how to sort, filter and understand data.',
        task: 'Sort a list of students by their marks.',
      },
    ],
  },
  {
    id: 'communication',
    title: 'Communication Skills',
    category: 'Communication',
    icon: '🗣️',
    color: '#FCE7F3',
    description: 'Improve speaking, listening and writing.',
    lessons: [
      {
        id: 'com1',
        title: 'Effective Communication',
        description: 'Understand clear and respectful communication.',
        task: 'Introduce yourself in one minute.',
      },
      {
        id: 'com2',
        title: 'Public Speaking',
        description: 'Learn how to speak confidently in front of others.',
        task: 'Prepare and deliver a two-minute speech.',
      },
      {
        id: 'com3',
        title: 'Active Listening',
        description: 'Learn how to listen carefully and respond appropriately.',
        task: 'Have a conversation and summarise what the other person said.',
      },
      {
        id: 'com4',
        title: 'Professional Writing',
        description: 'Learn the basics of professional emails and messages.',
        task: 'Write a polite email requesting information about an opportunity.',
      },
    ],
  },
  {
    id: 'leadership',
    title: 'Leadership and Teamwork',
    category: 'Communication',
    icon: '🤝',
    color: '#FEF3C7',
    description: 'Develop teamwork and leadership abilities.',
    lessons: [
      {
        id: 'lead1',
        title: 'Understanding Leadership',
        description: 'Learn what makes a responsible and supportive leader.',
        task: 'Write down three qualities of a good leader.',
      },
      {
        id: 'lead2',
        title: 'Team Collaboration',
        description: 'Learn how to work effectively with a team.',
        task: 'Complete a small group activity with classmates.',
      },
      {
        id: 'lead3',
        title: 'Problem Solving',
        description: 'Learn how to identify problems and consider solutions.',
        task: 'Write three possible solutions to a common student problem.',
      },
      {
        id: 'lead4',
        title: 'Time Management',
        description: 'Learn how to plan and prioritise your work.',
        task: 'Create a daily timetable with study and break times.',
      },
    ],
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    category: 'Business',
    icon: '📱',
    color: '#FFEDD5',
    description: 'Explore social media and online marketing.',
    lessons: [
      {
        id: 'dm1',
        title: 'Digital Marketing Basics',
        description: 'Understand how businesses promote products online.',
        task: 'Find three examples of online advertisements.',
      },
      {
        id: 'dm2',
        title: 'Social Media Marketing',
        description: 'Learn how businesses use social media platforms.',
        task: 'Plan one week of social media posts for a small business.',
      },
      {
        id: 'dm3',
        title: 'Content Creation',
        description: 'Understand useful and engaging content.',
        task: 'Write a short promotional post for a product.',
      },
      {
        id: 'dm4',
        title: 'Marketing Strategy',
        description: 'Learn how to identify an audience and set goals.',
        task: 'Create a simple marketing plan for a student business idea.',
      },
    ],
  },
  {
    id: 'finance',
    title: 'Financial Literacy',
    category: 'Business',
    icon: '💰',
    color: '#D1FAE5',
    description: 'Understand saving, budgeting and money management.',
    lessons: [
      {
        id: 'fin1',
        title: 'Money Management',
        description: 'Understand income, expenses and responsible spending.',
        task: 'List your regular expenses for one week.',
      },
      {
        id: 'fin2',
        title: 'Creating a Budget',
        description: 'Learn how to plan your spending.',
        task: 'Create a monthly budget using estimated amounts.',
      },
      {
        id: 'fin3',
        title: 'Saving Money',
        description: 'Understand saving habits and financial goals.',
        task: 'Set one realistic savings goal.',
      },
      {
        id: 'fin4',
        title: 'Financial Planning',
        description: 'Learn the basics of planning for future expenses.',
        task: 'Write a simple plan for saving towards a future purchase.',
      },
    ],
  },
  {
    id: 'career',
    title: 'Resume and Interview Skills',
    category: 'Career Basics',
    icon: '🎯',
    color: '#E0F2FE',
    description: 'Prepare for job applications and interviews.',
    lessons: [
      {
        id: 'car1',
        title: 'Resume Essentials',
        description: 'Understand the important sections of a student resume.',
        task: 'Make a list of your education, skills and achievements.',
      },
      {
        id: 'car2',
        title: 'Interview Preparation',
        description: 'Learn how to prepare for common interview questions.',
        task: 'Practise answering: Tell me about yourself.',
      },
      {
        id: 'car3',
        title: 'Professional Behaviour',
        description: 'Learn about punctuality, confidence and workplace etiquette.',
        task: 'Write five examples of professional behaviour.',
      },
      {
        id: 'car4',
        title: 'Job Search Skills',
        description: 'Understand how to search and apply for opportunities.',
        task: 'Find three opportunities that match your interests.',
      },
    ],
  },
];

const categories = [
  'All',
  'Technology',
  'Communication',
  'Business',
  'Career Basics',
];

export default function SkillsDevelopmentScreen() {
  const router = useRouter();

  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [expandedLesson, setExpandedLesson] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          setCompletedLessons(JSON.parse(saved));
        }
      } catch (error) {
        console.log('Could not load skill progress:', error);
      } finally {
        setLoaded(true);
      }
    };

    loadProgress();
  }, []);

  useEffect(() => {
    if (!loaded) return;

    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(completedLessons)
    ).catch(error => {
      console.log('Could not save skill progress:', error);
    });
  }, [completedLessons, loaded]);

  const totalLessons = learningPaths.reduce(
    (total, path) => total + path.lessons.length,
    0
  );

  const overallProgress =
    totalLessons === 0
      ? 0
      : Math.round((completedLessons.length / totalLessons) * 100);

  const filteredPaths =
    selectedCategory === 'All'
      ? learningPaths
      : learningPaths.filter(
          path => path.category === selectedCategory
        );

  const getPathProgress = (path: LearningPath) => {
    const completed = path.lessons.filter(lesson =>
      completedLessons.includes(lesson.id)
    ).length;

    return Math.round((completed / path.lessons.length) * 100);
  };

  const toggleLesson = (lessonId: string) => {
    setCompletedLessons(previous =>
      previous.includes(lessonId)
        ? previous.filter(id => id !== lessonId)
        : [...previous, lessonId]
    );
  };

  const resetPath = (path: LearningPath) => {
    Alert.alert(
      'Reset Learning Path',
      `Are you sure you want to reset your progress in ${path.title}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setCompletedLessons(previous =>
              previous.filter(
                id => !path.lessons.some(lesson => lesson.id === id)
              )
            );
            setExpandedLesson(null);
          },
        },
      ]
    );
  };

  const renderProgress = (progress: number) => (
    <View style={styles.progressTrack}>
      <View
        style={[styles.progressFill, { width: `${progress}%` }]}
      />
    </View>
  );

  const activePath = learningPaths.find(
    path => path.id === selectedPath
  );

  if (activePath) {
    const pathCompleted = activePath.lessons.filter(lesson =>
      completedLessons.includes(lesson.id)
    ).length;

    const pathProgress = getPathProgress(activePath);

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => {
                setSelectedPath(null);
                setExpandedLesson(null);
              }}
            >
              <Text style={styles.backText}>‹  Back to Skills</Text>
            </TouchableOpacity>

            <Text style={styles.smallHeading}>LEARNING PATH</Text>
            <View style={styles.pathTitleRow}>
              <View
                style={[
                  styles.pathIcon,
                  { backgroundColor: activePath.color },
                ]}
              >
                <Text style={styles.pathIconText}>
                  {activePath.icon}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.pageTitle}>
                  {activePath.title}
                </Text>
                <Text style={styles.subtitle}>
                  {activePath.description}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.progressCard}>
            <View style={styles.progressTopRow}>
              <Text style={styles.cardHeading}>Your Progress</Text>
              <Text style={styles.progressPercent}>
                {pathProgress}%
              </Text>
            </View>
            {renderProgress(pathProgress)}
            <Text style={styles.mutedText}>
              {pathCompleted} of {activePath.lessons.length} lessons completed
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Your Lessons</Text>

          {activePath.lessons.map((lesson, index) => {
            const isCompleted = completedLessons.includes(lesson.id);
            const isExpanded = expandedLesson === lesson.id;

            return (
              <View key={lesson.id} style={styles.lessonCard}>
                <TouchableOpacity
                  style={styles.lessonHeader}
                  onPress={() =>
                    setExpandedLesson(isExpanded ? null : lesson.id)
                  }
                >
                  <View
                    style={[
                      styles.lessonNumber,
                      isCompleted && styles.lessonNumberDone,
                    ]}
                  >
                    <Text style={styles.lessonNumberText}>
                      {isCompleted ? '✓' : index + 1}
                    </Text>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.lessonTitle}>
                      {lesson.title}
                    </Text>
                    <Text style={styles.lessonStatus}>
                      {isCompleted ? 'Completed' : 'Tap to learn more'}
                    </Text>
                  </View>

                  <Text style={styles.expandIcon}>
                    {isExpanded ? '−' : '+'}
                  </Text>
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.lessonDetails}>
                    <Text style={styles.detailLabel}>ABOUT THIS LESSON</Text>
                    <Text style={styles.detailText}>
                      {lesson.description}
                    </Text>

                    <View style={styles.taskBox}>
                      <Text style={styles.taskHeading}>
                        📝 PRACTICAL TASK
                      </Text>
                      <Text style={styles.taskText}>
                        {lesson.task}
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={[
                        styles.completeButton,
                        isCompleted && styles.undoButton,
                      ]}
                      onPress={() => toggleLesson(lesson.id)}
                    >
                      <Text style={styles.completeButtonText}>
                        {isCompleted
                          ? 'Undo Completion'
                          : '✓ Mark as Completed'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })}

          <TouchableOpacity
            style={styles.resetButton}
            onPress={() => resetPath(activePath)}
          >
            <Text style={styles.resetButtonText}>
              Reset this learning path
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              if (router.canGoBack()) router.back();
              else router.replace('/');
            }}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.smallHeading}>MY CAREER</Text>
          <Text style={styles.pageTitle}>Skills Development 🎯</Text>
          <Text style={styles.subtitle}>
            Learn new skills and build a brighter future.
          </Text>
        </View>

        <View style={styles.overallCard}>
          <Text style={styles.overallLabel}>YOUR LEARNING JOURNEY</Text>
          <Text style={styles.overallPercent}>
            {overallProgress}%
          </Text>
          {renderProgress(overallProgress)}
          <View style={styles.statsRow}>
            <View>
              <Text style={styles.statNumber}>
                {completedLessons.length}
              </Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View>
              <Text style={styles.statNumber}>{totalLessons}</Text>
              <Text style={styles.statLabel}>Total Lessons</Text>
            </View>
            <View>
              <Text style={styles.statNumber}>
                {learningPaths.length}
              </Text>
              <Text style={styles.statLabel}>Learning Paths</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Explore Skills</Text>
        <Text style={styles.sectionSubtitle}>
          Choose an area you want to improve.
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category &&
                  styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category &&
                    styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {filteredPaths.map(path => {
          const progress = getPathProgress(path);

          return (
            <TouchableOpacity
              key={path.id}
              style={styles.pathCard}
              activeOpacity={0.8}
              onPress={() => setSelectedPath(path.id)}
            >
              <View
                style={[
                  styles.pathIcon,
                  { backgroundColor: path.color },
                ]}
              >
                <Text style={styles.pathIconText}>{path.icon}</Text>
              </View>

              <View style={styles.pathContent}>
                <View style={styles.pathCardTop}>
                  <Text style={styles.pathCardTitle}>
                    {path.title}
                  </Text>
                  <Text style={styles.pathArrow}>›</Text>
                </View>

                <Text style={styles.pathDescription}>
                  {path.description}
                </Text>

                <View style={styles.pathMeta}>
                  <Text style={styles.pathCategory}>
                    {path.category}
                  </Text>
                  <Text style={styles.pathLessonCount}>
                    {path.lessons.length} lessons
                  </Text>
                </View>

                {renderProgress(progress)}
                <Text style={styles.pathProgressText}>
                  {progress}% completed
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>💡 Daily Learning Tip</Text>
          <Text style={styles.tipText}>
            Spend at least 30 minutes every day learning something new.
            Small steps can lead to big achievements!
          </Text>
        </View>

        <Text style={styles.footer}>
          MY CAREER • Your future, your journey.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FC',
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 20,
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
  smallHeading: {
    color: featureThemes.skills.primary,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  pageTitle: {
    fontSize: 27,
    fontWeight: '800',
    color: '#172554',
    marginBottom: 7,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 21,
  },
  overallCard: {
    backgroundColor: featureThemes.skills.primary,
    marginHorizontal: 20,
    padding: 22,
    borderRadius: 22,
    marginBottom: 28,
  },
  overallLabel: {
    color: '#DDD6FE',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  overallPercent: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 12,
  },
  progressTrack: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 9,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#22C55E',
    borderRadius: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
  },
  statLabel: {
    color: '#DDD6FE',
    fontSize: 11,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#172554',
    marginHorizontal: 20,
    marginBottom: 5,
  },
  sectionSubtitle: {
    color: '#64748B',
    fontSize: 13,
    marginHorizontal: 20,
    marginBottom: 14,
  },
  categoryList: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  categoryButtonActive: {
    backgroundColor: featureThemes.skills.primary,
    borderColor: featureThemes.skills.primary,
  },
  categoryText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  pathCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 13,
    padding: 16,
    borderRadius: 18,
    flexDirection: 'row',
    gap: 13,
    borderWidth: 1,
    borderColor: '#EEF0F5',
  },
  pathIcon: {
    width: 51,
    height: 51,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pathIconText: {
    fontSize: 26,
  },
  pathContent: {
    flex: 1,
  },
  pathCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pathCardTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '800',
    color: '#172554',
  },
  pathArrow: {
    fontSize: 25,
    color: featureThemes.skills.primary,
  },
  pathDescription: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
    marginTop: 4,
  },
  pathMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  pathCategory: {
    color: featureThemes.skills.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  pathLessonCount: {
    color: '#64748B',
    fontSize: 11,
  },
  pathProgressText: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 5,
  },
  tipCard: {
    backgroundColor: '#FFF7E8',
    margin: 20,
    padding: 19,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#FDECC8',
  },
  tipTitle: {
    color: '#92400E',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 9,
  },
  tipText: {
    color: '#92400E',
    fontSize: 13,
    lineHeight: 21,
  },
  footer: {
    color: '#94A3B8',
    textAlign: 'center',
    fontSize: 11,
    marginBottom: 25,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 25,
    padding: 18,
    borderRadius: 17,
  },
  progressTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardHeading: {
    color: '#172554',
    fontSize: 16,
    fontWeight: '800',
  },
  progressPercent: {
    color: featureThemes.skills.primary,
    fontSize: 20,
    fontWeight: '800',
  },
  mutedText: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 9,
  },
  pathTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginTop: 8,
  },
  lessonCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEF0F5',
    overflow: 'hidden',
  },
  lessonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    gap: 12,
  },
  lessonNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: featureThemes.skills.soft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lessonNumberDone: {
    backgroundColor: '#DCFCE7',
  },
  lessonNumberText: {
    color: featureThemes.skills.primary,
    fontWeight: '800',
    fontSize: 14,
  },
  lessonTitle: {
    color: '#172554',
    fontSize: 14,
    fontWeight: '800',
  },
  lessonStatus: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 4,
  },
  expandIcon: {
    color: featureThemes.skills.primary,
    fontSize: 24,
    fontWeight: '600',
  },
  lessonDetails: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  detailLabel: {
    color: featureThemes.skills.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 15,
  },
  detailText: {
    color: '#475569',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },
  taskBox: {
    backgroundColor: featureThemes.skills.soft,
    padding: 13,
    borderRadius: 12,
    marginTop: 14,
  },
  taskHeading: {
    color: featureThemes.skills.primary,
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 6,
  },
  taskText: {
    color: '#334155',
    fontSize: 13,
    lineHeight: 20,
  },
  completeButton: {
    backgroundColor: featureThemes.skills.primary,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  undoButton: {
    backgroundColor: '#64748B',
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  resetButton: {
    alignSelf: 'center',
    padding: 14,
    marginTop: 12,
    marginBottom: 25,
  },
  resetButtonText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '700',
  },
});
