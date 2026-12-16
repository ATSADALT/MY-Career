import { featureThemes } from '../lib/featureThemes';
import AsyncStorage from '../lib/userStorage';

import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';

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

const SKILLS_KEY = '@my_career_skill_progress';
const JOBS_KEY = '@my_career_saved_jobs';
const INTERVIEW_KEY = '@my_career_interview_progress';

const TOTAL_SKILL_LESSONS = 32;

export default function MyProgressScreen() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [completedLessons, setCompletedLessons] = useState(0);
  const [savedJobs, setSavedJobs] = useState(0);
  const [completedQuestions, setCompletedQuestions] = useState(0);
  const [savedQuestions, setSavedQuestions] = useState(0);

  // Load all progress information
  const loadProgress = useCallback(async () => {
    try {
      const [skillsData, jobsData, interviewData] =
        await Promise.all([
          AsyncStorage.getItem(SKILLS_KEY),
          AsyncStorage.getItem(JOBS_KEY),
          AsyncStorage.getItem(INTERVIEW_KEY),
        ]);

      // Skills Development progress
      if (skillsData) {
        const skills = JSON.parse(skillsData);

        setCompletedLessons(
          Array.isArray(skills) ? skills.length : 0
        );
      } else {
        setCompletedLessons(0);
      }

      // Saved jobs
      if (jobsData) {
        const jobs = JSON.parse(jobsData);

        if (Array.isArray(jobs)) {
          setSavedJobs(jobs.length);
        } else {
          setSavedJobs(0);
        }
      } else {
        setSavedJobs(0);
      }

      // Interview Preparation progress
      if (interviewData) {
        const interview = JSON.parse(interviewData);

        setCompletedQuestions(
          Array.isArray(interview.completed)
            ? interview.completed.length
            : 0
        );

        setSavedQuestions(
          Array.isArray(interview.saved)
            ? interview.saved.length
            : 0
        );
      } else {
        setCompletedQuestions(0);
        setSavedQuestions(0);
      }
    } catch (error) {
      console.log('Could not load progress:', error);

      Alert.alert(
        'Progress unavailable',
        'Some progress information could not be loaded.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Refresh dashboard whenever the screen becomes active
  useFocusEffect(
    useCallback(() => {
      loadProgress();
    }, [loadProgress])
  );

  // Calculate percentages
  const skillPercentage = Math.min(
    100,
    Math.round(
      (completedLessons / TOTAL_SKILL_LESSONS) * 100
    )
  );

  const interviewPercentage = Math.min(
    100,
    Math.round((completedQuestions / 12) * 100)
  );

  // Return to the previous screen, or Home when no history exists.
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  

  // Loading screen
  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#4338CA"
        />

        <Text style={styles.loadingText}>
          Loading your progress...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Header */}
        <View style={styles.header}>

          {/* Updated Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.7}
           
          
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.eyebrow}>
            MY CAREER
          </Text>

          <Text style={styles.title}>
            My Progress 📈
          </Text>

          <Text style={styles.subtitle}>
            Keep track of your learning and career preparation journey.
          </Text>

        </View>

        {/* Main Summary */}
        <View style={styles.heroCard}>

          <Text style={styles.heroLabel}>
            YOUR LEARNING JOURNEY
          </Text>

          <Text style={styles.heroTitle}>
            Keep moving forward!
          </Text>

          <Text style={styles.heroDescription}>
            Every lesson and every practice session brings you closer
            to your career goals.
          </Text>

          <View style={styles.heroStats}>

            <View>
              <Text style={styles.heroNumber}>
                {completedLessons}
              </Text>

              <Text style={styles.heroStatLabel}>
                Lessons done
              </Text>
            </View>

            <View>
              <Text style={styles.heroNumber}>
                {savedJobs}
              </Text>

              <Text style={styles.heroStatLabel}>
                Saved jobs
              </Text>
            </View>

            <View>
              <Text style={styles.heroNumber}>
                {completedQuestions}
              </Text>

              <Text style={styles.heroStatLabel}>
                Questions done
              </Text>
            </View>

          </View>
        </View>

        {/* Skills Progress */}
        <Text style={styles.sectionTitle}>
          Learning Progress
        </Text>

        <View style={styles.card}>

          <View style={styles.cardHeader}>

            <View
              style={[
                styles.iconBox,
                { backgroundColor: '#EDE9FE' },
              ]}
            >
              <Text style={styles.icon}>
                🎯
              </Text>
            </View>

            <View style={styles.cardHeading}>

              <Text style={styles.cardTitle}>
                Skills Development
              </Text>

              <Text style={styles.cardSubtitle}>
                Your completed learning lessons
              </Text>

            </View>

            <Text style={styles.percentage}>
              {skillPercentage}%
            </Text>

          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${skillPercentage}%`,
                  backgroundColor: '#7C3AED',
                },
              ]}
            />
          </View>

          <Text style={styles.cardFooter}>
            {completedLessons} of {TOTAL_SKILL_LESSONS} lessons completed
          </Text>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/skill-development')}
            activeOpacity={0.7}
          >
            <Text style={styles.actionButtonText}>
              Continue Learning →
            </Text>
          </TouchableOpacity>

        </View>

        {/* Interview Progress */}
        <Text style={styles.sectionTitle}>
          Interview Preparation
        </Text>

        <View style={styles.card}>

          <View style={styles.cardHeader}>

            <View
              style={[
                styles.iconBox,
                { backgroundColor: '#FCE7F3' },
              ]}
            >
              <Text style={styles.icon}>
                🎤
              </Text>
            </View>

            <View style={styles.cardHeading}>

              <Text style={styles.cardTitle}>
                Interview Practice
              </Text>

              <Text style={styles.cardSubtitle}>
                Your interview preparation activity
              </Text>

            </View>

          </View>

          <View style={styles.interviewStats}>

            <View style={styles.smallStat}>
              <Text style={styles.smallStatNumber}>
                {completedQuestions}
              </Text>

              <Text style={styles.smallStatLabel}>
                Completed
              </Text>
            </View>

            <View style={styles.smallStat}>
              <Text style={styles.smallStatNumber}>
                {savedQuestions}
              </Text>

              <Text style={styles.smallStatLabel}>
                Saved
              </Text>
            </View>

          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${interviewPercentage}%`,
                  backgroundColor: '#DB2777',
                },
              ]}
            />
          </View>

          <Text style={styles.cardFooter}>
            {completedQuestions} of 12 practice questions completed
          </Text>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/interview-prep')}
            activeOpacity={0.7}
          >
            <Text style={styles.actionButtonText}>
              Practise Interviews →
            </Text>
          </TouchableOpacity>

        </View>

        {/* Saved Jobs */}
        <Text style={styles.sectionTitle}>
          Job Search Activity
        </Text>

        <View style={styles.card}>

          <View style={styles.cardHeader}>

            <View
              style={[
                styles.iconBox,
                { backgroundColor: '#D1FAE5' },
              ]}
            >
              <Text style={styles.icon}>
                💼
              </Text>
            </View>

            <View style={styles.cardHeading}>

              <Text style={styles.cardTitle}>
                Saved Jobs
              </Text>

              <Text style={styles.cardSubtitle}>
                Opportunities you have bookmarked
              </Text>

            </View>

            <Text style={styles.percentage}>
              {savedJobs}
            </Text>

          </View>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/find-jobs')}
            activeOpacity={0.7}
          >
            <Text style={styles.actionButtonText}>
              Explore Jobs →
            </Text>
          </TouchableOpacity>

        </View>

        {/* Resume Activity */}
        <Text style={styles.sectionTitle}>
          Resume Preparation
        </Text>

        <View style={styles.card}>

          <View style={styles.cardHeader}>

            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor: featureThemes.progress.soft,
                },
              ]}
            >
              <Text style={styles.icon}>
                📄
              </Text>
            </View>

            <View style={styles.cardHeading}>

              <Text style={styles.cardTitle}>
                Resume Builder
              </Text>

              <Text style={styles.cardSubtitle}>
                Create and improve your professional resume.
              </Text>

            </View>

          </View>

          <Text style={styles.cardFooter}>
            Resume creation activity is not tracked in this dashboard yet.
          </Text>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/resume-builder')}
            activeOpacity={0.7}
          >
            <Text style={styles.actionButtonText}>
              Open Resume Builder →
            </Text>
          </TouchableOpacity>

        </View>

        {/* Motivation */}
        <View style={styles.tipCard}>

          <Text style={styles.tipTitle}>
            💡 Remember
          </Text>

          <Text style={styles.tipDescription}>
            Progress takes time. Keep learning, practising and
            exploring new opportunities. Small improvements every
            day can create a big difference.
          </Text>

        </View>

        {/* Refresh */}
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={loadProgress}
          activeOpacity={0.7}
        >
          <Text style={styles.refreshText}>
            ↻ Refresh My Progress
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          MY CAREER • Your future, your journey.
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

// Styles
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F7FB',
  },

  loadingText: {
    color: '#64748B',
    marginTop: 12,
    fontSize: 14,
  },

  scrollContent: {
    paddingBottom: 35,
  },

  header: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 20,
  },

  // Updated grey rounded Back button
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    marginBottom: 22,
  },

  // Dark Back button text
  backText: {
    color: '#1F2937',
    fontSize: 15,
    fontWeight: '700',
  },

  eyebrow: {
    color: '#4F46E5',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  title: {
    fontSize: 29,
    fontWeight: '800',
    color: '#172554',
    marginTop: 9,
  },

  subtitle: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
  },

  heroCard: {
    backgroundColor: '#4338CA',
    marginHorizontal: 20,
    borderRadius: 22,
    padding: 21,
    marginBottom: 27,
  },

  heroLabel: {
    color: '#C7D2FE',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    marginTop: 12,
  },

  heroDescription: {
    color: '#E0E7FF',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },

  heroStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: '#6366F1',
  },

  heroNumber: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
  },

  heroStatLabel: {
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
    marginTop: 4,
  },

  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 17,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#E8EDF5',
    marginBottom: 23,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 23,
  },

  cardHeading: {
    flex: 1,
  },

  cardTitle: {
    color: '#172554',
    fontSize: 15,
    fontWeight: '800',
  },

  cardSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 4,
    lineHeight: 17,
  },

  percentage: {
    color: '#4338CA',
    fontSize: 19,
    fontWeight: '800',
  },

  progressTrack: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 19,
  },

  progressFill: {
    height: '100%',
    borderRadius: 10,
  },

  cardFooter: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10,
  },

  actionButton: {
    backgroundColor: '#EEF2FF',
    borderRadius: 11,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 16,
  },

  actionButtonText: {
    color: '#4338CA',
    fontWeight: '800',
    fontSize: 13,
  },

  interviewStats: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },

  smallStat: {
    flex: 1,
    backgroundColor: '#FDF2F8',
    borderRadius: 12,
    padding: 13,
  },

  smallStatNumber: {
    color: '#BE185D',
    fontSize: 22,
    fontWeight: '800',
  },

  smallStatLabel: {
    color: '#9D174D',
    fontSize: 11,
    marginTop: 4,
  },

  tipCard: {
    backgroundColor: '#FFF7E8',
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#FDECC8',
    marginTop: 3,
  },

  tipTitle: {
    color: '#92400E',
    fontSize: 16,
    fontWeight: '800',
  },

  tipDescription: {
    color: '#92400E',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 9,
  },

  refreshButton: {
    alignSelf: 'center',
    padding: 15,
    marginTop: 12,
  },

  refreshText: {
    color: '#4338CA',
    fontSize: 14,
    fontWeight: '800',
  },

  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 10,
  },

});