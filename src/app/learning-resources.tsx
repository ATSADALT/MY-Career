import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const STORAGE_KEY = '@my_career_learning_resources';

type Resource = {
  id: string;
  title: string;
  provider: string;
  category: string;
  description: string;
  level: string;
  url: string;
};

const CATEGORIES = [
  'All',
  'Programming',
  'Data Skills',
  'Soft Skills',
  'Career',
  'Business',
];

const RESOURCES: Resource[] = [
  {
    id: 'r1',
    title: 'Responsive Web Design',
    provider: 'freeCodeCamp',
    category: 'Programming',
    description: 'Learn HTML and CSS by completing practical web design lessons and projects.',
    level: 'Beginner',
    url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
  },
  {
    id: 'r2',
    title: 'MDN Learn Web Development',
    provider: 'MDN Web Docs',
    category: 'Programming',
    description: 'Study HTML, CSS and JavaScript with guides and learning exercises.',
    level: 'Beginner',
    url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
  },
  {
    id: 'r3',
    title: 'CS50 Introduction to Computer Science',
    provider: 'Harvard University',
    category: 'Programming',
    description: 'Explore computer science concepts, programming and problem-solving.',
    level: 'Beginner',
    url: 'https://cs50.harvard.edu/x/',
  },
  {
    id: 'r4',
    title: 'Python Tutorial',
    provider: 'Python',
    category: 'Programming',
    description: 'Learn Python using the official language tutorial and documentation.',
    level: 'Beginner',
    url: 'https://docs.python.org/3/tutorial/',
  },
  {
    id: 'r5',
    title: 'Kaggle Learn',
    provider: 'Kaggle',
    category: 'Data Skills',
    description: 'Practise Python, data visualisation, SQL and machine learning through short lessons.',
    level: 'Beginner',
    url: 'https://www.kaggle.com/learn',
  },
  {
    id: 'r6',
    title: 'SQLBolt',
    provider: 'SQLBolt',
    category: 'Data Skills',
    description: 'Learn SQL basics through interactive lessons and exercises.',
    level: 'Beginner',
    url: 'https://sqlbolt.com/',
  },
  {
    id: 'r7',
    title: 'Microsoft Learn',
    provider: 'Microsoft',
    category: 'Data Skills',
    description: 'Explore learning modules on Excel-related tools, Power BI, cloud and technology.',
    level: 'Beginner to Intermediate',
    url: 'https://learn.microsoft.com/training/',
  },
  {
    id: 'r8',
    title: 'Learning How to Learn',
    provider: 'Coursera',
    category: 'Soft Skills',
    description: 'Explore techniques for learning effectively, managing focus and remembering information.',
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/learning-how-to-learn',
  },
  {
    id: 'r9',
    title: 'Communication Skills',
    provider: 'MindTools',
    category: 'Soft Skills',
    description: 'Read practical guides about communication, listening and working with others.',
    level: 'Beginner',
    url: 'https://www.mindtools.com/',
  },
  {
    id: 'r10',
    title: 'Career Exploration',
    provider: 'National Careers Service',
    category: 'Career',
    description: 'Explore career ideas, skills and guidance for making career decisions.',
    level: 'Beginner',
    url: 'https://nationalcareers.service.gov.uk/',
  },
  {
    id: 'r11',
    title: 'NPTEL Online Courses',
    provider: 'NPTEL',
    category: 'Career',
    description: 'Explore courses from IITs and IISc across technology, science and management. Learning access is generally free; optional certification exams may have a fee.',
    level: 'Beginner to Advanced',
    url: 'https://nptel.ac.in/',
  },
  {
    id: 'r12',
    title: 'HubSpot Academy',
    provider: 'HubSpot',
    category: 'Business',
    description: 'Explore free learning courses about digital marketing, sales and business.',
    level: 'Beginner',
    url: 'https://academy.hubspot.com/',
  },
];

export default function LearningResourcesScreen() {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [saved, setSaved] = useState<string[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);

      if (stored) {
        const data = JSON.parse(stored);
        setSaved(Array.isArray(data.saved) ? data.saved : []);
        setCompleted(Array.isArray(data.completed) ? data.completed : []);
      }
    } catch (error) {
      console.log('Could not load learning resource progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveProgress = async (
    nextSaved: string[],
    nextCompleted: string[],
  ) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          saved: nextSaved,
          completed: nextCompleted,
        }),
      );
    } catch (error) {
      Alert.alert('Error', 'Your learning progress could not be saved.');
    }
  };

  const toggleSaved = (id: string) => {
    const nextSaved = saved.includes(id)
      ? saved.filter((item) => item !== id)
      : [...saved, id];

    setSaved(nextSaved);
    saveProgress(nextSaved, completed);
  };

  const toggleCompleted = (id: string) => {
    const nextCompleted = completed.includes(id)
      ? completed.filter((item) => item !== id)
      : [...completed, id];

    setCompleted(nextCompleted);
    saveProgress(saved, nextCompleted);
  };

  const filteredResources = useMemo(() => {
    return RESOURCES.filter((resource) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        resource.category === selectedCategory;

      const matchesSearch =
        resource.title.toLowerCase().includes(search.toLowerCase()) ||
        resource.provider.toLowerCase().includes(search.toLowerCase()) ||
        resource.description.toLowerCase().includes(search.toLowerCase());

      const matchesSaved = !showSavedOnly || saved.includes(resource.id);

      return matchesCategory && matchesSearch && matchesSaved;
    });
  }, [search, selectedCategory, showSavedOnly, saved]);

  const openResource = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Unable to open link', 'Please try again later.');
    }
  };

  const resetProgress = () => {
    Alert.alert(
      'Reset learning progress?',
      'This will remove all saved resources and completed items.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            setSaved([]);
            setCompleted([]);
            setShowSavedOnly(false);
            await saveProgress([], []);
          },
        },
      ],
    );
  };

  const progress = Math.round(
    (completed.length / RESOURCES.length) * 100,
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#173B78" />
        <Text style={styles.loadingText}>Loading learning resources...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.headerEyebrow}>GROW YOUR FUTURE</Text>
          <Text style={styles.headerTitle}>Learning Resources</Text>
          <Text style={styles.headerSubtitle}>
            Discover useful courses and resources to build your skills.
          </Text>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <View>
              <Text style={styles.progressTitle}>Your learning progress</Text>
              <Text style={styles.progressSubtitle}>
                {completed.length} of {RESOURCES.length} resources completed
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
            <Text style={styles.statText}>★ {saved.length} saved</Text>
            <Text style={styles.statText}>✓ {completed.length} completed</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Find resources</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search courses, skills or websites..."
          placeholderTextColor="#8993A4"
          value={search}
          onChangeText={setSearch}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {CATEGORIES.map((category) => (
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

        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[
              styles.savedFilter,
              showSavedOnly && styles.savedFilterActive,
            ]}
            onPress={() => setShowSavedOnly(!showSavedOnly)}
          >
            <Text
              style={[
                styles.savedFilterText,
                showSavedOnly && styles.savedFilterTextActive,
              ]}
            >
              ★ {showSavedOnly ? 'Showing saved' : 'Show saved only'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.resultCount}>
            {filteredResources.length} resources
          </Text>
        </View>

        {filteredResources.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No resources found</Text>
            <Text style={styles.emptyText}>
              Try another search or category.
            </Text>
            <TouchableOpacity
              onPress={() => {
                setSearch('');
                setSelectedCategory('All');
                setShowSavedOnly(false);
              }}
            >
              <Text style={styles.clearText}>Clear filters</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredResources.map((resource) => {
            const isSaved = saved.includes(resource.id);
            const isCompleted = completed.includes(resource.id);

            return (
              <View key={resource.id} style={styles.resourceCard}>
                <View style={styles.resourceTop}>
                  <View style={styles.resourceCategory}>
                    <Text style={styles.resourceCategoryText}>
                      {resource.category}
                    </Text>
                  </View>

                  <TouchableOpacity
                    onPress={() => toggleSaved(resource.id)}
                    style={styles.saveButton}
                  >
                    <Text style={styles.saveIcon}>
                      {isSaved ? '★' : '☆'}
                    </Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.resourceTitle}>{resource.title}</Text>
                <Text style={styles.provider}>{resource.provider}</Text>
                <Text style={styles.description}>
                  {resource.description}
                </Text>

                <Text style={styles.level}>Level: {resource.level}</Text>

                <TouchableOpacity
                  style={styles.openButton}
                  onPress={() => openResource(resource.url)}
                >
                  <Text style={styles.openButtonText}>
                    Open learning resource ↗
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.completeButton,
                    isCompleted && styles.completeButtonDone,
                  ]}
                  onPress={() => toggleCompleted(resource.id)}
                >
                  <Text
                    style={[
                      styles.completeButtonText,
                      isCompleted && styles.completeButtonTextDone,
                    ]}
                  >
                    {isCompleted
                      ? '✓ Completed — tap to undo'
                      : 'Mark as completed'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })
        )}

        <TouchableOpacity
          style={styles.resetButton}
          onPress={resetProgress}
        >
          <Text style={styles.resetButtonText}>Reset learning progress</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          My Career • Keep learning, keep growing.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 14,
  },
  backButtonText: {
    color: '#172554',
    fontSize: 16,
    fontWeight: '600',
  },
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#657087',
    fontSize: 14,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    backgroundColor: '#102B5C',
    borderRadius: 20,
    padding: 22,
    marginBottom: 20,
  },
  headerEyebrow: {
    color: '#F5C75E',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    marginTop: 9,
  },
  headerSubtitle: {
    color: '#DCE5F5',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginBottom: 24,
    elevation: 2,
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTitle: {
    color: '#17243A',
    fontSize: 16,
    fontWeight: '800',
  },
  progressSubtitle: {
    color: '#778196',
    fontSize: 12,
    marginTop: 5,
  },
  progressPercent: {
    color: '#173B78',
    fontSize: 23,
    fontWeight: '800',
  },
  progressTrack: {
    height: 9,
    backgroundColor: '#E8ECF3',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 17,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#D5A83F',
    borderRadius: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  statText: {
    color: '#657087',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    color: '#17243A',
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E7EF',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    color: '#17243A',
    fontSize: 14,
  },
  categoryList: {
    paddingVertical: 15,
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E7EF',
  },
  categoryButtonActive: {
    backgroundColor: '#173B78',
    borderColor: '#173B78',
  },
  categoryText: {
    color: '#59657A',
    fontSize: 12,
    fontWeight: '700',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },
  savedFilter: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E7EF',
  },
  savedFilterActive: {
    backgroundColor: '#FFF3D5',
    borderColor: '#E4B64D',
  },
  savedFilterText: {
    color: '#59657A',
    fontSize: 12,
    fontWeight: '700',
  },
  savedFilterTextActive: {
    color: '#805B0B',
  },
  resultCount: {
    color: '#7A8496',
    fontSize: 12,
  },
  resourceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E9EDF3',
    elevation: 1,
  },
  resourceTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resourceCategory: {
    backgroundColor: '#EDF2FB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  resourceCategoryText: {
    color: '#24477F',
    fontSize: 11,
    fontWeight: '800',
  },
  saveButton: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  saveIcon: {
    color: '#D19B25',
    fontSize: 27,
  },
  resourceTitle: {
    color: '#17243A',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 12,
  },
  provider: {
    color: '#24477F',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  description: {
    color: '#657087',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 10,
  },
  level: {
    color: '#7A8496',
    fontSize: 11,
    marginTop: 10,
  },
  openButton: {
    backgroundColor: '#173B78',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  openButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  completeButton: {
    backgroundColor: '#F0F3F8',
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 9,
  },
  completeButtonDone: {
    backgroundColor: '#E5F5EB',
  },
  completeButtonText: {
    color: '#46536A',
    fontSize: 12,
    fontWeight: '700',
  },
  completeButtonTextDone: {
    color: '#237444',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
  },
  emptyTitle: {
    color: '#17243A',
    fontSize: 17,
    fontWeight: '800',
  },
  emptyText: {
    color: '#778196',
    marginTop: 7,
    fontSize: 13,
  },
  clearText: {
    color: '#24477F',
    fontWeight: '800',
    marginTop: 15,
  },
  resetButton: {
    alignItems: 'center',
    padding: 14,
    marginTop: 10,
  },
  resetButtonText: {
    color: '#B34A4A',
    fontSize: 12,
    fontWeight: '700',
  },
  footerText: {
    color: '#8993A4',
    textAlign: 'center',
    fontSize: 11,
    marginTop: 8,
  },
});