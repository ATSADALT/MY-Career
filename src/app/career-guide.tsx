import { featureThemes } from '../lib/featureThemes';

import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

const careers = [
  {
    title: 'Software Developer',
    icon: '💻',
    description: 'Build websites, applications and software.',
    keywords: ['coding', 'programming', 'software', 'python', 'java', 'javascript', 'computer', 'technology', 'web development'],
    skills: ['Python or JavaScript', 'Problem solving', 'Data structures', 'Git and GitHub'],
    roadmap: ['Learn programming fundamentals', 'Build small coding projects', 'Learn data structures', 'Create a portfolio'],
  },
  {
    title: 'Data Analyst',
    icon: '📊',
    description: 'Analyze information and discover useful insights.',
    keywords: ['data', 'excel', 'statistics', 'analysis', 'numbers', 'math', 'sql', 'business intelligence'],
    skills: ['Advanced Excel', 'SQL', 'Python', 'Data visualization'],
    roadmap: ['Learn Excel', 'Practice SQL', 'Learn Python basics', 'Build data analysis projects'],
  },
  {
    title: 'AI and Machine Learning Engineer',
    icon: '🤖',
    description: 'Develop intelligent systems and machine learning solutions.',
    keywords: ['ai', 'artificial intelligence', 'machine learning', 'python', 'math', 'technology', 'robotics'],
    skills: ['Python', 'Mathematics', 'Statistics', 'Machine learning'],
    roadmap: ['Learn Python', 'Study mathematics and statistics', 'Understand machine learning', 'Build AI projects'],
  },
  {
    title: 'UI/UX Designer',
    icon: '🎨',
    description: 'Design attractive and easy-to-use digital experiences.',
    keywords: ['design', 'creative', 'creativity', 'drawing', 'art', 'ui', 'ux', 'figma', 'visual'],
    skills: ['Figma', 'Design principles', 'User research', 'Prototyping'],
    roadmap: ['Learn design fundamentals', 'Practice Figma', 'Study user experience', 'Create a design portfolio'],
  },
  {
    title: 'Digital Marketer',
    icon: '📱',
    description: 'Help businesses grow through online marketing.',
    keywords: ['marketing', 'social media', 'content', 'communication', 'business', 'advertising', 'seo'],
    skills: ['SEO', 'Social media marketing', 'Content creation', 'Analytics'],
    roadmap: ['Learn digital marketing basics', 'Practice SEO', 'Create sample campaigns', 'Build a portfolio'],
  },
  {
    title: 'Business Analyst',
    icon: '📈',
    description: 'Understand business problems and recommend solutions.',
    keywords: ['business', 'management', 'analysis', 'communication', 'finance', 'excel', 'planning'],
    skills: ['Excel', 'Communication', 'Business analysis', 'Problem solving'],
    roadmap: ['Learn business fundamentals', 'Improve Excel skills', 'Study business analysis', 'Complete a case study'],
  },
  {
    title: 'Financial Analyst',
    icon: '💰',
    description: 'Study financial information and support business decisions.',
    keywords: ['finance', 'accounting', 'commerce', 'economics', 'math', 'numbers', 'investment'],
    skills: ['Financial accounting', 'Excel', 'Financial modelling', 'Analytical thinking'],
    roadmap: ['Learn accounting basics', 'Improve Excel skills', 'Study financial analysis', 'Create a sample financial report'],
  },
  {
    title: 'Human Resources Specialist',
    icon: '🤝',
    description: 'Support employees, recruitment and workplace development.',
    keywords: ['hr', 'human resources', 'people', 'communication', 'psychology', 'management', 'leadership'],
    skills: ['Communication', 'Recruitment', 'Teamwork', 'HR fundamentals'],
    roadmap: ['Learn HR fundamentals', 'Understand recruitment', 'Develop communication skills', 'Practice interview techniques'],
  },
];

export default function CareerGuide() {
  const router = useRouter();

  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');
  const [interests, setInterests] = useState('');
  const [skills, setSkills] = useState('');
  const [goal, setGoal] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!course.trim() || !interests.trim() || !goal.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter your course, interests and career goal.'
      );
      return;
    }

    const studentText = [
      course,
      interests,
      skills,
      goal,
    ].join(' ').toLowerCase();

    const matched = careers
      .map((career) => {
        const matches = career.keywords.filter((keyword) =>
          studentText.includes(keyword)
        );

        return {
          ...career,
          score: matches.length,
          reasons: matches.slice(0, 4),
        };
      })
      .filter((career) => career.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);

    setResults(matched);
    setSubmitted(true);
  };

  const resetAssessment = () => {
    setResults([]);
    setSubmitted(false);
    setCourse('');
    setYear('');
    setInterests('');
    setSkills('');
    setGoal('');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>← Back</Text>
        </Pressable>

        <Text style={styles.heading}>Career Guide 🤖</Text>

        <Text style={styles.subtitle}>
          Discover career paths that match your education, interests and skills.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Tell us about yourself
        </Text>

        <Text style={styles.label}>Your Course / Degree *</Text>
        <TextInput
          style={styles.input}
          placeholder="Example: B.Tech Computer Science"
          placeholderTextColor="#94A3B8"
          value={course}
          onChangeText={setCourse}
        />

        <Text style={styles.label}>Current Study Year</Text>
        <TextInput
          style={styles.input}
          placeholder="Example: 2nd Year"
          placeholderTextColor="#94A3B8"
          value={year}
          onChangeText={setYear}
        />

        <Text style={styles.label}>Your Interests *</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          placeholder="Example: Coding, AI, designing, business..."
          placeholderTextColor="#94A3B8"
          value={interests}
          onChangeText={setInterests}
          multiline
        />

        <Text style={styles.label}>Your Existing Skills</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          placeholder="Example: Python, HTML, Excel, communication..."
          placeholderTextColor="#94A3B8"
          value={skills}
          onChangeText={setSkills}
          multiline
        />

        <Text style={styles.label}>Your Career Goal *</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          placeholder="Example: Become a software developer"
          placeholderTextColor="#94A3B8"
          value={goal}
          onChangeText={setGoal}
          multiline
        />

        <Pressable
          style={styles.button}
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>
            Discover My Career Path →
          </Text>
        </Pressable>
      </View>

      {submitted && (
        <View style={styles.resultsSection}>
          <Text style={styles.resultsTitle}>
            🎯 Your Career Recommendations
          </Text>

          <Text style={styles.resultsSubtitle}>
            These suggestions are based on keyword matches in the information you provided.
          </Text>

          {results.length === 0 ? (
            <View style={styles.resultCard}>
              <Text style={styles.resultsTitle}>
                No direct matches found yet.
              </Text>

              <Text style={styles.description}>
                Try adding more specific interests and skills, such as Python, finance, design or marketing.
              </Text>
            </View>
          ) : (
            results.map((career, index) => (
              <View key={career.title} style={styles.resultCard}>
                <Text style={styles.rank}>
                  RECOMMENDATION #{index + 1}
                </Text>

                <Text style={styles.careerTitle}>
                  {career.icon} {career.title}
                </Text>

                <Text style={styles.description}>
                  {career.description}
                </Text>

                <Text style={styles.match}>
                  Matched keywords: {career.reasons.join(', ')}
                </Text>

                <Text style={styles.resultHeading}>
                  Skills to develop
                </Text>

                {career.skills.map((skill: string) => (
                  <Text key={skill} style={styles.listItem}>
                    ✓ {skill}
                  </Text>
                ))}

                <Text style={styles.resultHeading}>
                  Your learning roadmap
                </Text>

                {career.roadmap.map((step: string, i: number) => (
                  <Text key={step} style={styles.listItem}>
                    {i + 1}. {step}
                  </Text>
                ))}
              </View>
            ))
          )}

          <Pressable
            style={styles.resetButton}
            onPress={resetAssessment}
          >
            <Text style={styles.resetText}>
              Take Assessment Again
            </Text>
          </Pressable>
        </View>
      )}

      <Text style={styles.footer}>
        MY CAREER • Your future starts here.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFF',
  },
  content: {
    paddingBottom: 30,
  },
  header: {
    paddingTop: 55,
    paddingHorizontal: 22,
    paddingBottom: 25,
  },
  back: {
    fontSize: 16,
    color: featureThemes.careerGuide.primary,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#172554',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 10,
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    padding: 20,
    borderRadius: 20,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 9,
    marginTop: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    borderRadius: 11,
    padding: 14,
    fontSize: 14,
    color: '#172554',
  },
  multiline: {
    minHeight: 75,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: featureThemes.careerGuide.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  resultsSection: {
    marginHorizontal: 18,
    marginTop: 28,
  },
  resultsTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#172554',
  },
  resultsSubtitle: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 20,
    marginTop: 7,
    marginBottom: 16,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 18,
    marginBottom: 15,
    elevation: 2,
  },
  rank: {
    color: featureThemes.careerGuide.primary,
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 9,
  },
  careerTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#172554',
  },
  description: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  match: {
    color: featureThemes.careerGuide.primary,
    fontSize: 12,
    marginTop: 12,
    lineHeight: 19,
  },
  resultHeading: {
    color: '#172554',
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 18,
    marginBottom: 9,
  },
  listItem: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 23,
  },
  resetButton: {
    borderWidth: 1,
    borderColor: featureThemes.careerGuide.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 5,
  },
  resetText: {
    color: featureThemes.careerGuide.primary,
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 25,
  },
});
