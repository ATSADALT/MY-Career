
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
    Alert,
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

const STORAGE_KEY = '@my_career_saved_jobs';

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  category: string;
  salary: string;
  icon: string;
  color: string;
  description: string;
  skills: string[];
  requirements: string[];
};

const jobs: Job[] = [
  {
    id: 'job1',
    title: 'Frontend Developer Intern',
    company: 'TechStart Solutions',
    location: 'Hyderabad',
    type: 'Internship',
    category: 'Technology',
    salary: 'Stipend varies',
    icon: '💻',
    color: '#EDE9FE',
    description:
      'Learn to build modern websites and user interfaces while working with an experienced development team.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React basics'],
    requirements: [
      'Basic knowledge of HTML and CSS',
      'Interest in web development',
      'Willingness to learn',
    ],
  },
  {
    id: 'job2',
    title: 'Python Developer Intern',
    company: 'CodeBridge',
    location: 'Remote',
    type: 'Internship',
    category: 'Technology',
    salary: 'Stipend varies',
    icon: '🐍',
    color: '#DBEAFE',
    description:
      'Get practical exposure to Python programming and beginner-level software projects.',
    skills: ['Python', 'Problem solving', 'Programming basics'],
    requirements: [
      'Basic Python knowledge',
      'Good logical thinking',
      'Interest in software development',
    ],
  },
  {
    id: 'job3',
    title: 'Digital Marketing Trainee',
    company: 'Bright Media',
    location: 'Hyderabad',
    type: 'Entry Level',
    category: 'Marketing',
    salary: 'Salary varies',
    icon: '📱',
    color: '#FFEDD5',
    description:
      'Learn social media marketing, content planning and digital campaign basics.',
    skills: ['Communication', 'Social media', 'Content writing'],
    requirements: [
      'Good communication skills',
      'Interest in digital marketing',
      'Basic computer knowledge',
    ],
  },
  {
    id: 'job4',
    title: 'Data Analyst Intern',
    company: 'DataSpark',
    location: 'Remote',
    type: 'Internship',
    category: 'Data',
    salary: 'Stipend varies',
    icon: '📊',
    color: '#DCFCE7',
    description:
      'Work with spreadsheets and learn how to organise, analyse and present data.',
    skills: ['Excel', 'Data analysis', 'Basic statistics'],
    requirements: [
      'Basic Excel knowledge',
      'Attention to detail',
      'Interest in working with data',
    ],
  },
  {
    id: 'job5',
    title: 'Human Resources Assistant',
    company: 'PeopleFirst',
    location: 'Bengaluru',
    type: 'Entry Level',
    category: 'Business',
    salary: 'Salary varies',
    icon: '🤝',
    color: '#FCE7F3',
    description:
      'Support recruitment activities, communication and basic HR administration.',
    skills: ['Communication', 'Organisation', 'Teamwork'],
    requirements: [
      'Good communication skills',
      'Basic computer knowledge',
      'Interest in human resources',
    ],
  },
  {
    id: 'job6',
    title: 'UI/UX Design Intern',
    company: 'Pixel Studio',
    location: 'Remote',
    type: 'Internship',
    category: 'Design',
    salary: 'Stipend varies',
    icon: '🎨',
    color: '#F3E8FF',
    description:
      'Explore user interface design and create simple, user-friendly digital experiences.',
    skills: ['Creativity', 'Figma basics', 'Design thinking'],
    requirements: [
      'Interest in design',
      'Creative problem solving',
      'Willingness to build a portfolio',
    ],
  },
  {
    id: 'job7',
    title: 'Business Development Trainee',
    company: 'GrowthWorks',
    location: 'Hyderabad',
    type: 'Entry Level',
    category: 'Business',
    salary: 'Salary varies',
    icon: '📈',
    color: '#FEF3C7',
    description:
      'Learn about customer relationships, business research and sales support.',
    skills: ['Communication', 'Research', 'Teamwork'],
    requirements: [
      'Good communication skills',
      'Confidence speaking with people',
      'Interest in business',
    ],
  },
  {
    id: 'job8',
    title: 'Content Writing Intern',
    company: 'WordCraft',
    location: 'Remote',
    type: 'Internship',
    category: 'Marketing',
    salary: 'Stipend varies',
    icon: '✍️',
    color: '#E0F2FE',
    description:
      'Create simple articles, website content and social media captions.',
    skills: ['Writing', 'Grammar', 'Research'],
    requirements: [
      'Good written communication',
      'Basic research skills',
      'Interest in content creation',
    ],
  },
];

const categories = [
  'All',
  'Technology',
  'Marketing',
  'Data',
  'Business',
  'Design',
];

export default function FindJobsScreen() {
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  useEffect(() => {
    const loadSavedJobs = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          setSavedJobs(JSON.parse(saved));
        }
      } catch (error) {
        console.log('Could not load saved jobs:', error);
      }
    };

    loadSavedJobs();
  }, []);

  const toggleSave = async (jobId: string) => {
    const updated = savedJobs.includes(jobId)
      ? savedJobs.filter(id => id !== jobId)
      : [...savedJobs, jobId];

    setSavedJobs(updated);

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );
    } catch (error) {
      console.log('Could not save jobs:', error);
      Alert.alert('Error', 'Your saved jobs could not be stored.');
    }
  };

  const filteredJobs = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return jobs.filter(job => {
      const matchesCategory =
        category === 'All' || job.category === category;

      const matchesSearch =
        !searchText ||
        job.title.toLowerCase().includes(searchText) ||
        job.company.toLowerCase().includes(searchText) ||
        job.location.toLowerCase().includes(searchText) ||
        job.skills.some(skill =>
          skill.toLowerCase().includes(searchText)
        );

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  const renderJobCard = (job: Job) => {
    const isSaved = savedJobs.includes(job.id);

    return (
      <View key={job.id} style={styles.jobCard}>
        <View style={styles.jobTop}>
          <View style={[styles.jobIcon, { backgroundColor: job.color }]}>
            <Text style={styles.jobEmoji}>{job.icon}</Text>
          </View>

          <Pressable
            onPress={() => toggleSave(job.id)}
            style={styles.saveButton}
          >
            <Text style={styles.saveIcon}>
              {isSaved ? '❤️' : '🤍'}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.jobTitle}>{job.title}</Text>
        <Text style={styles.company}>{job.company}</Text>

        <View style={styles.jobInfoRow}>
          <Text style={styles.jobInfo}>📍 {job.location}</Text>
          <Text style={styles.jobInfo}>🕒 {job.type}</Text>
        </View>

        <View style={styles.jobBottom}>
          <View>
            <Text style={styles.salaryLabel}>Compensation</Text>
            <Text style={styles.salary}>{job.salary}</Text>
          </View>

          <Pressable
            style={styles.detailsButton}
            onPress={() => setSelectedJob(job)}
          >
            <Text style={styles.detailsButtonText}>View Details →</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  if (selectedJob) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.detailHeader}>
            <Pressable
              onPress={() => setSelectedJob(null)}
              style={styles.backButton}
            >
              <Text style={styles.backText}>‹  Back to Jobs</Text>
            </Pressable>

            <View
              style={[
                styles.detailIcon,
                { backgroundColor: selectedJob.color },
              ]}
            >
              <Text style={styles.detailEmoji}>
                {selectedJob.icon}
              </Text>
            </View>

            <Text style={styles.detailTitle}>
              {selectedJob.title}
            </Text>
            <Text style={styles.detailCompany}>
              {selectedJob.company}
            </Text>
          </View>

          <View style={styles.detailCard}>
            <Text style={styles.detailSectionTitle}>
              Job Information
            </Text>

            <Text style={styles.detailInfo}>
              📍 Location: {selectedJob.location}
            </Text>
            <Text style={styles.detailInfo}>
              🕒 Type: {selectedJob.type}
            </Text>
            <Text style={styles.detailInfo}>
              💰 Compensation: {selectedJob.salary}
            </Text>
            <Text style={styles.detailInfo}>
              🏷️ Category: {selectedJob.category}
            </Text>

            <Text style={styles.detailSectionTitle}>
              About This Opportunity
            </Text>
            <Text style={styles.detailParagraph}>
              {selectedJob.description}
            </Text>

            <Text style={styles.detailSectionTitle}>
              Skills to Develop
            </Text>
            {selectedJob.skills.map(skill => (
              <Text key={skill} style={styles.bulletText}>
                • {skill}
              </Text>
            ))}

            <Text style={styles.detailSectionTitle}>
              Requirements
            </Text>
            {selectedJob.requirements.map(requirement => (
              <Text key={requirement} style={styles.bulletText}>
                • {requirement}
              </Text>
            ))}

            <View style={styles.noticeBox}>
              <Text style={styles.noticeText}>
                This is a sample opportunity for demonstration.
                It is not a verified live vacancy. No application
                will be submitted from this screen.
              </Text>
            </View>

            <Pressable
              style={styles.applyButton}
              onPress={() =>
                Alert.alert(
                  'Sample Job',
                  'This is a demonstration listing. A verified employer application link will be available when live job listings are added.'
                )
              }
            >
              <Text style={styles.applyButtonText}>
                Application Link Coming Soon
              </Text>
            </Pressable>

            <Pressable
              style={styles.saveDetailButton}
              onPress={() => toggleSave(selectedJob.id)}
            >
              <Text style={styles.saveDetailText}>
                {savedJobs.includes(selectedJob.id)
                  ? '❤️ Remove from Saved Jobs'
                  : '🤍 Save This Job'}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.backText}>‹  Back</Text>
          </Pressable>

          <Text style={styles.smallHeading}>MY CAREER</Text>
          <Text style={styles.pageTitle}>Find Jobs 💼</Text>
          <Text style={styles.subtitle}>
            Discover opportunities and take the next step in your career.
          </Text>
        </View>

        <View style={styles.searchCard}>
          <Text style={styles.searchLabel}>Search opportunities</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Job title, company, location or skill..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
            returnKeyType="search"
          />
        </View>

        <View style={styles.statsCard}>
          <View>
            <Text style={styles.statsNumber}>{filteredJobs.length}</Text>
            <Text style={styles.statsLabel}>Opportunities shown</Text>
          </View>
          <View>
            <Text style={styles.statsNumber}>{savedJobs.length}</Text>
            <Text style={styles.statsLabel}>Saved jobs</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Browse Categories</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map(item => (
            <Pressable
              key={item}
              onPress={() => setCategory(item)}
              style={[
                styles.categoryButton,
                category === item && styles.categoryActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item && styles.categoryTextActive,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.listHeading}>
          <Text style={styles.sectionTitle}>Explore Opportunities</Text>
          <Text style={styles.demoLabel}>SAMPLE LISTINGS</Text>
        </View>

        {filteredJobs.length > 0 ? (
          filteredJobs.map(renderJobCard)
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyTitle}>No jobs found</Text>
            <Text style={styles.emptyText}>
              Try another search or choose a different category.
            </Text>
            <Pressable
              style={styles.clearButton}
              onPress={() => {
                setSearch('');
                setCategory('All');
              }}
            >
              <Text style={styles.clearButtonText}>Clear Filters</Text>
            </Pressable>
          </View>
        )}

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>💡 Job Search Tip</Text>
          <Text style={styles.tipText}>
            Build your skills, prepare your resume and research
            employers before applying for opportunities.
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
    backgroundColor: '#F8FAFF',
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 22,
  },
  backText: {
    color: '#4338CA',
    fontSize: 15,
    fontWeight: '700',
  },
  smallHeading: {
    color: '#4F46E5',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 18,
    marginBottom: 8,
  },
  pageTitle: {
    color: '#172554',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 7,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 20,
  },
  searchCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#EEF2FF',
  },
  searchLabel: {
    color: '#172554',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontSize: 13,
    color: '#172554',
  },
  statsCard: {
    backgroundColor: '#4338CA',
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 25,
    padding: 20,
    borderRadius: 17,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statsNumber: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
  },
  statsLabel: {
    color: '#DDD6FE',
    fontSize: 11,
    marginTop: 5,
  },
  sectionTitle: {
    color: '#172554',
    fontSize: 19,
    fontWeight: '800',
    marginHorizontal: 20,
    marginBottom: 12,
  },
  categoryList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 8,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  categoryActive: {
    backgroundColor: '#4338CA',
    borderColor: '#4338CA',
  },
  categoryText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '700',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  listHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  demoLabel: {
    color: '#64748B',
    backgroundColor: '#E2E8F0',
    fontSize: 9,
    fontWeight: '800',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    marginRight: 20,
  },
  jobCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 14,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EEF2FF',
  },
  jobTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  jobIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  jobEmoji: {
    fontSize: 25,
  },
  saveButton: {
    padding: 8,
  },
  saveIcon: {
    fontSize: 21,
  },
  jobTitle: {
    color: '#172554',
    fontSize: 16,
    fontWeight: '800',
  },
  company: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 5,
  },
  jobInfoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 13,
    marginTop: 13,
  },
  jobInfo: {
    color: '#64748B',
    fontSize: 11,
  },
  jobBottom: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    marginTop: 15,
    paddingTop: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  salaryLabel: {
    color: '#94A3B8',
    fontSize: 10,
  },
  salary: {
    color: '#172554',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 3,
  },
  detailsButton: {
    backgroundColor: '#4338CA',
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderRadius: 10,
  },
  detailsButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  emptyCard: {
    marginHorizontal: 20,
    padding: 25,
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 35,
    marginBottom: 10,
  },
  emptyTitle: {
    color: '#172554',
    fontSize: 17,
    fontWeight: '800',
  },
  emptyText: {
    color: '#64748B',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 7,
  },
  clearButton: {
    backgroundColor: '#4338CA',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 15,
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
  },
  tipCard: {
    backgroundColor: '#FFF7ED',
    marginHorizontal: 20,
    marginTop: 8,
    padding: 18,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#FFEDD5',
  },
  tipTitle: {
    color: '#9A3412',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 8,
  },
  tipText: {
    color: '#9A3412',
    fontSize: 12,
    lineHeight: 20,
  },
  footer: {
    color: '#94A3B8',
    textAlign: 'center',
    fontSize: 11,
    marginTop: 25,
    marginBottom: 25,
  },
  detailHeader: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 20,
  },
  detailIcon: {
    width: 65,
    height: 65,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    marginTop: 5,
  },
  detailEmoji: {
    fontSize: 34,
  },
  detailTitle: {
    color: '#172554',
    fontSize: 25,
    fontWeight: '800',
  },
  detailCompany: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 7,
  },
  detailCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 25,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EEF2FF',
  },
  detailSectionTitle: {
    color: '#172554',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 17,
    marginBottom: 10,
  },
  detailInfo: {
    color: '#475569',
    fontSize: 13,
    marginBottom: 9,
  },
  detailParagraph: {
    color: '#475569',
    fontSize: 13,
    lineHeight: 21,
  },
  bulletText: {
    color: '#475569',
    fontSize: 13,
    lineHeight: 22,
  },
  noticeBox: {
    backgroundColor: '#FFF7ED',
    padding: 13,
    borderRadius: 12,
    marginTop: 20,
  },
  noticeText: {
    color: '#9A3412',
    fontSize: 12,
    lineHeight: 19,
  },
  applyButton: {
    backgroundColor: '#4338CA',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 18,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  saveDetailButton: {
    padding: 14,
    alignItems: 'center',
    marginTop: 5,
  },
  saveDetailText: {
    color: '#4338CA',
    fontSize: 13,
    fontWeight: '800',
  },
});
