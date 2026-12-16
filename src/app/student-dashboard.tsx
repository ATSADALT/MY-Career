import { featureThemes } from '../lib/featureThemes';

import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '../lib/userStorage';

const SKILLS_KEY = '@my_career_skill_progress';
const JOBS_KEY = '@my_career_saved_jobs';
const INTERVIEW_KEY = '@my_career_interview_progress';
const REMINDERS_KEY = '@my_career_reminders';

type DashboardStats = {
  completedSkills: number;
  savedJobs: number;
  completedInterviews: number;
  upcomingReminders: number;
};

const initialStats: DashboardStats = {
  completedSkills: 0,
  savedJobs: 0,
  completedInterviews: 0,
  upcomingReminders: 0,
};

export default function StudentDashboard() {
  const router = useRouter();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };
  const [stats, setStats] = useState(initialStats);
  const [loading, setLoading] = useState(true);

  const loadDashboard = useCallback(async () => {
    try {
      const [skillsData, jobsData, interviewData, remindersData] =
        await Promise.all([
          AsyncStorage.getItem(SKILLS_KEY),
          AsyncStorage.getItem(JOBS_KEY),
          AsyncStorage.getItem(INTERVIEW_KEY),
          AsyncStorage.getItem(REMINDERS_KEY),
        ]);

      const skills = skillsData ? JSON.parse(skillsData) : [];
      const jobs = jobsData ? JSON.parse(jobsData) : [];
      const interviews = interviewData
        ? JSON.parse(interviewData)
        : { completed: [], saved: [] };
      const reminders = remindersData
        ? JSON.parse(remindersData)
        : [];

      const upcoming = Array.isArray(reminders)
        ? reminders.filter((item: any) => {
            if (!item.date || !item.time) return false;

            const reminderDate = new Date(
              `${item.date}T${item.time}:00`
            );

            return reminderDate.getTime() > Date.now();
          }).length
        : 0;

      setStats({
        completedSkills: Array.isArray(skills) ? skills.length : 0,
        savedJobs: Array.isArray(jobs) ? jobs.length : 0,
        completedInterviews: Array.isArray(interviews.completed)
          ? interviews.completed.length
          : 0,
        upcomingReminders: upcoming,
      });
    } catch (error) {
      console.log('Dashboard loading error:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadDashboard();
    }, [loadDashboard])
  );

  const progressPercentage = Math.min(
    100,
    Math.round((stats.completedSkills / 32) * 100)
  );

  const dashboardCards = [
    {
      icon: '🎯',
      title: 'Skills Completed',
      value: stats.completedSkills,
      color: '#EDE9FE',
      textColor: '#5B21B6',
      route: '/skill-development',
    },
    {
      icon: '💼',
      title: 'Saved Jobs',
      value: stats.savedJobs,
      color: featureThemes.home.soft,
      textColor: featureThemes.home.dark,
      route: '/find-jobs',
    },
    {
      icon: '🎤',
      title: 'Interview Completed',
      value: stats.completedInterviews,
      color: '#FCE7F3',
      textColor: '#BE185D',
      route: '/interview-prep',
    },
    {
      icon: '🔔',
      title: 'Upcoming Reminders',
      value: stats.upcomingReminders,
      color: '#FEF3C7',
      textColor: '#92400E',
      route: '/notifications',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.eyebrow}>YOUR PERSONAL OVERVIEW</Text>

          <Text style={styles.title}>Student Dashboard</Text>

          <Text style={styles.subtitle}>
            Keep track of your career journey and achievements.
          </Text>
        </View>

        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeEmoji}>🚀</Text>
          <Text style={styles.welcomeTitle}>
            Keep Moving Forward!
          </Text>
          <Text style={styles.welcomeDescription}>
            Every skill you learn and every step you take brings
            you closer to your career goals.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Your Activity</Text>

        <View style={styles.grid}>
          {dashboardCards.map((item) => (
            <TouchableOpacity
              key={item.title}
              activeOpacity={0.8}
              style={[
                styles.statCard,
                { backgroundColor: item.color },
              ]}
              onPress={() => router.push(item.route as never)}
            >
              <Text style={styles.cardIcon}>{item.icon}</Text>

              <Text
                style={[
                  styles.statNumber,
                  { color: item.textColor },
                ]}
              >
                {loading ? '...' : item.value}
              </Text>

              <Text
                style={[
                  styles.statLabel,
                  { color: item.textColor },
                ]}
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.sectionTitle}>
            Learning Progress
          </Text>

          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>
              Completed skill lessons
            </Text>

            <Text style={styles.progressPercentage}>
              {loading ? '...' : `${progressPercentage}%`}
            </Text>
          </View>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                { width: `${progressPercentage}%` },
              ]}
            />
          </View>

          <Text style={styles.progressHint}>
            {stats.completedSkills} of 32 lessons completed
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/skill-development')}
          >
            <Text style={styles.primaryButtonText}>
              Continue Learning →
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <View style={styles.actionsCard}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/resume-builder')}
          >
            <Text style={styles.actionIcon}>📄</Text>
            <Text style={styles.actionText}>Build My Resume</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/career-guide')}
          >
            <Text style={styles.actionIcon}>🤖</Text>
            <Text style={styles.actionText}>Explore Careers</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/job-tracker')}
          >
            <Text style={styles.actionIcon}>📋</Text>
            <Text style={styles.actionText}>Track Applications</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/notifications' as never)}
          >
            <Text style={styles.actionIcon}>🔔</Text>
            <Text style={styles.actionText}>Manage Reminders</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.refreshButton}
          onPress={loadDashboard}
        >
          <Text style={styles.refreshText}>↻ Refresh Dashboard</Text>
        </TouchableOpacity>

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
    backgroundColor: '#F5F7FC',
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  header: {
    marginBottom: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 42,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 18,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  backText: {
    color: '#1E293B',
    fontSize: 16,
    fontWeight: '600',
  },
  eyebrow: {
    color: '#6366F1',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.3,
  },
  title: {
    color: '#172554',
    fontSize: 27,
    fontWeight: '900',
    marginTop: 8,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 7,
  },
  welcomeCard: {
    backgroundColor: '#243B80',
    borderRadius: 18,
    padding: 20,
    marginBottom: 25,
  },
  welcomeEmoji: {
    fontSize: 30,
  },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
    marginTop: 10,
  },
  welcomeDescription: {
    color: '#E0E7FF',
    fontSize: 12,
    lineHeight: 20,
    marginTop: 7,
  },
  sectionTitle: {
    color: '#172554',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    minHeight: 145,
    borderRadius: 16,
    padding: 16,
    marginBottom: 13,
    justifyContent: 'center',
  },
  cardIcon: {
    fontSize: 25,
    marginBottom: 9,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 5,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 18,
    marginTop: 10,
    marginBottom: 25,
    elevation: 2,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressLabel: {
    color: '#64748B',
    fontSize: 12,
  },
  progressPercentage: {
    color: '#4338CA',
    fontSize: 13,
    fontWeight: '900',
  },
  progressBackground: {
    height: 10,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: 10,
    backgroundColor: '#4F46E5',
    borderRadius: 10,
  },
  progressHint: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 9,
  },
  primaryButton: {
    backgroundColor: '#4338CA',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 17,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  actionsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 15,
    elevation: 2,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  actionIcon: {
    fontSize: 21,
    width: 40,
  },
  actionText: {
    flex: 1,
    color: '#25334D',
    fontSize: 13,
    fontWeight: '700',
  },
  arrow: {
    color: '#94A3B8',
    fontSize: 25,
  },
  separator: {
    height: 1,
    backgroundColor: '#EEF0F5',
  },
  refreshButton: {
    alignItems: 'center',
    padding: 15,
    marginTop: 15,
  },
  refreshText: {
    color: '#4338CA',
    fontSize: 13,
    fontWeight: '800',
  },
  footer: {
    color: '#94A3B8',
    textAlign: 'center',
    fontSize: 11,
    marginTop: 15,
  },
});
