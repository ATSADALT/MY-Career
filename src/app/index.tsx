import { useRouter } from 'expo-router';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { auth, db } from '../lib/firebase';
import { featureThemes } from '../lib/featureThemes';

const features = [
  {
    icon: '📝',
    title: 'Technical Branches',
    description: 'Explore Civil, Mechanical, EEE and ECE subjects',
    color: featureThemes.studyPlanner.soft,
    accent: featureThemes.studyPlanner.primary,
  },
  {
    icon: '🤖',
    title: 'AI Career Guide',
    description: 'Discover your career path',
    color: featureThemes.careerGuide.soft,
    accent: featureThemes.careerGuide.primary,
  },
  {
    icon: '📄',
    title: 'Resume Builder',
    description: 'Create your professional resume',
    color: featureThemes.resume.soft,
    accent: featureThemes.resume.primary,
  },
  {
    icon: '💼',
    title: 'Career Opportunities',
    description: 'Explore jobs, placements and internships',
    color: featureThemes.careerOpportunities.soft,
    accent: featureThemes.careerOpportunities.primary,
  },
  {
    icon: '🎯',
    title: 'Learn Skills',
    description: 'Improve your skills',
    color: featureThemes.skills.soft,
    accent: featureThemes.skills.primary,
  },
  {
    icon: '🎓',
    title: 'Skill Assessments',
    description: 'Test your skills and earn certificates',
    color: featureThemes.skills.soft,
    accent: featureThemes.skills.primary,
  },
  {
    icon: '🎤',
    title: 'Interview Prep',
    description: 'Practice for interviews',
    color: featureThemes.interview.soft,
    accent: featureThemes.interview.primary,
  },
  {
    icon: '🎓',
    title: 'Placement Preparation',
    description: 'Prepare for campus placements',
    color: featureThemes.placementPrep.soft,
    accent: featureThemes.placementPrep.primary,
  },
  {
    icon: '🏆',
    title: 'Hackathons & Events',
    description: 'Discover hackathons and tech events',
    color: featureThemes.hackathons.soft,
    accent: featureThemes.hackathons.primary,
  },
  {
    icon: '⌨️',
    title: 'Coding Lab',
    description: 'Write code and prepare for coding challenges',
    color: featureThemes.coding.soft,
    accent: featureThemes.coding.primary,
  },
  {
    icon: '💻',
    title: 'Coding Practice',
    description: 'Solve programming questions',
    color: featureThemes.coding.soft,
    accent: featureThemes.coding.primary,
  },
  {
    icon: '📈',
    title: 'My Progress',
    description: 'Track your development',
    color: featureThemes.progress.soft,
    accent: featureThemes.progress.primary,
  },
  {
    icon: '📋',
    title: 'Job Application Tracker',
    description: 'Track applications and interviews',
    color: featureThemes.jobTracker.soft,
    accent: featureThemes.jobTracker.primary,
  },
  {
    icon: '📚',
    title: 'Learning Resources',
    description: 'Explore free courses and tutorials',
    color: featureThemes.skills.soft,
    accent: featureThemes.skills.primary,
  },
  {
    icon: '🧭',
    title: 'Career Aptitude Test',
    description: 'Discover your strengths and interests',
    color: featureThemes.careerGuide.soft,
    accent: featureThemes.careerGuide.primary,
  },
  {
    icon: '🔔',
    title: 'Notifications & Reminders',
    description: 'Never miss important activities',
    color: featureThemes.notifications.soft,
    accent: featureThemes.notifications.primary,
  },
  {
    icon: '📊',
    title: 'Student Dashboard',
    description: 'View your overall career progress',
    color: featureThemes.home.soft,
    accent: featureThemes.home.primary,
  },
  {
    icon: '📅',
    title: 'Study Planner',
    description: 'Organize your daily learning',
    color: featureThemes.studyPlanner.soft,
    accent: featureThemes.studyPlanner.primary,
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const [studentName, setStudentName] = useState('Student');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace('/login');
        return;
      }

      try {
        const profile = await getDoc(doc(db, 'users', user.uid));

        if (profile.exists()) {
          setStudentName(
            profile.data().name || user.displayName || 'Student'
          );
        } else {
          setStudentName(user.displayName || 'Student');
        }
      } catch {
        setStudentName(user.displayName || 'Student');
      }
    });

    return unsubscribe;
  }, [router]);

  const handleFeaturePress = (title: string) => {
    if (title === 'Technical Branches') {\n      router.push('/technical-branches' as never);\n    } else if (title === 'AI Career Guide') {
      router.push('/career-guide');
    } else if (title === 'Resume Builder') {
      router.push('/resume-builder');
    } else if (title === 'Learn Skills') {
      router.push('/skill-development');
    } else if (title === 'Career Opportunities') {
      router.push('/career-opportunities' as never);
    } else if (title === 'Skill Assessments') {
      router.push('/skill-assessments' as never);
    } else if (title === 'Interview Prep') {
      router.push('/interview-prep');
    } else if (title === 'Placement Preparation') {
      router.push('/placement-preparation' as never);
    } else if (title === 'Hackathons & Events') {
      router.push('/hackathons-events' as never);
    } else if (title === 'Coding Lab') {
      router.push('/coding-lab' as never);
    } else if (title === 'Coding Practice') {
      router.push('/coding-practice' as never);
    } else if (title === 'My Progress') {
      router.push('/my-progress');
    } else if (title === 'Job Application Tracker') {
      router.push('/job-tracker');
    } else if (title === 'Learning Resources') {
      router.push('/learning-resources');
    } else if (title === 'Career Aptitude Test') {
      router.push('/career-aptitude');
    } else if (title === 'Notifications & Reminders') {
      router.push('/notifications' as never);
    } else if (title === 'Student Dashboard') {
      router.push('/student-dashboard' as never);
    } else if (title === 'Study Planner') {
      router.push('/study-planner' as never);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>MY CAREER 🚀</Text>

            <Text style={styles.greeting}>
              Hello, {studentName}!
            </Text>

            <Text style={styles.subtitle}>
              Build your future with confidence.
            </Text>
          </View>

          <Pressable
            style={styles.profile}
            onPress={() => router.push('/profile')}
          >
            <Text style={styles.profileText}>👤</Text>
          </Pressable>
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerTag}>
            YOUR CAREER PARTNER
          </Text>

          <Text style={styles.bannerTitle}>
            Your Future Starts Here!
          </Text>

          <Text style={styles.bannerDescription}>
            Discover your potential, learn new skills
            and prepare for your dream career.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.bannerButton,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push('/career-guide')}
          >
            <Text style={styles.bannerButtonText}>
              Explore Your Career →
            </Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Explore Features
          </Text>

          <Text style={styles.sectionSubtitle}>
            Everything you need to grow
          </Text>

          <View style={styles.grid}>
            {features.map((item) => (
              <Pressable
                key={item.title}
                style={({ pressed }) => [
                  styles.featureCard,
                  { borderTopColor: item.accent, borderColor: item.accent },
                  pressed && styles.pressedCard,
                ]}
                onPress={() => handleFeaturePress(item.title)}
              >
                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: item.color },
                    { borderColor: item.accent },
                  ]}
                >
                  <Text style={styles.icon}>
                    {item.icon}
                  </Text>
                </View>

                <Text style={[styles.featureTitle, { color: item.accent }]}>
                  {item.title}
                </Text>

                <Text style={styles.featureDescription}>
                  {item.description}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>
            💡 Career Tip of the Day
          </Text>

          <Text style={styles.tipDescription}>
            Don't stop learning. Spend at least 30 minutes
            every day developing a new skill.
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
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    paddingTop: 20,
    paddingHorizontal: 22,
    paddingBottom: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: 15,
    fontWeight: '900',
    color: '#4F46E5',
    letterSpacing: 1,
  },
  greeting: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#172554',
    marginTop: 13,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
  },
  profile: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    fontSize: 25,
  },
  banner: {
    marginHorizontal: 20,
    padding: 23,
    borderRadius: 22,
    backgroundColor: '#4338CA',
  },
  bannerTag: {
    color: '#C7D2FE',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 15,
  },
  bannerDescription: {
    color: '#E0E7FF',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
  },
  bannerButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    paddingHorizontal: 17,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 20,
  },
  bannerButtonText: {
    color: '#4338CA',
    fontWeight: 'bold',
    fontSize: 13,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#172554',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
    marginBottom: 17,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 17,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#EEF2FF',
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 13,
  },
  icon: {
    fontSize: 23,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#172554',
  },
  featureDescription: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 6,
    lineHeight: 17,
  },
  pressed: {
    opacity: 0.8,
  },
  pressedCard: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
  tipCard: {
    backgroundColor: '#FFF7ED',
    marginHorizontal: 20,
    marginTop: 13,
    padding: 18,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#FFEDD5',
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#9A3412',
  },
  tipDescription: {
    fontSize: 13,
    color: '#9A3412',
    marginTop: 9,
    lineHeight: 21,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 25,
    marginBottom: 15,
  },
});