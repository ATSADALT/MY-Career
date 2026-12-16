import { featureThemes } from '../lib/featureThemes';

import { router, useFocusEffect } from 'expo-router';
import { signOut } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';
import { useCallback, useState } from 'react';
import {
  Alert, Platform, ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { auth, db } from '../lib/firebase';

type StudyTask = {
  id: string;
  subject: string;
  topic: string;
  date: string;
  time: string;
  completed: boolean;
};

const localDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const previousDate = (value: string) => {
  const date = new Date(`${value}T12:00:00`);
  date.setDate(date.getDate() - 1);
  return localDate(date);
};

function calculateStreak(dates: string[]) {
  const unique = [...new Set(dates)].sort();

  let best = 0;
  let running = 0;

  unique.forEach((date, index) => {
    if (index > 0 && previousDate(date) === unique[index - 1]) {
      running += 1;
    } else {
      running = 1;
    }
    best = Math.max(best, running);
  });

  const today = localDate(new Date());
  const yesterday = previousDate(today);
  const latest = unique[unique.length - 1];

  let current = 0;

  if (latest === today || latest === yesterday) {
    current = 1;
    let expected = latest;

    for (let i = unique.length - 2; i >= 0; i--) {
      if (previousDate(expected) === unique[i]) {
        current += 1;
        expected = unique[i];
      } else {
        break;
      }
    }
  }

  return { current, best, unique };
}

export default function ProfileScreen() {
  const [tasks, setTasks] = useState<StudyTask[]>([]);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  // Logout handler for both website and Android
  const handleLogout = async () => {
    const performLogout = async () => {
      try {
        await signOut(auth);
        setTasks([]);
        router.replace('/login');
      } catch (error) {
        console.error('Logout error:', error);
        Alert.alert('Logout failed', 'Please try again.');
      }
    };

    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        'Are you sure you want to log out?'
      );

      if (confirmed) {
        await performLogout();
      }

      return;
    }

    Alert.alert(
      'Log out',
      'Are you sure you want to log out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log out',
          style: 'destructive',
          onPress: () => {
            void performLogout();
          },
        },
      ]
    );
  };

  const loadTasks = useCallback(async () => {
    try {
      const user = auth.currentUser;

      if (!user || !user.emailVerified) {
        setTasks([]);
        return;
      }

      const snapshot = await getDocs(
        collection(db, 'users', user.uid, 'studyTasks')
      );

      setTasks(
        snapshot.docs.map(
          item => ({ id: item.id, ...item.data() } as StudyTask)
        )
      );
    } catch (error) {
      console.error('Could not load study tasks:', error);
      setTasks([]);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [loadTasks])
  );

  const completedTasks = tasks.filter(task => task.completed);

  const completedDates = completedTasks
    .map(task => task.date)
    .filter(
      date =>
        typeof date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(date)
    );

  const streak = calculateStreak(completedDates);
  const today = localDate(new Date());

  const weekly = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const dateString = localDate(date);

    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      active: completedDates.includes(dateString),
      isToday: dateString === today,
    };
  });

  const achievements = [
    {
      title: 'First Steps',
      description: '3-day streak',
      days: 3,
      icon: '🌱',
    },
    {
      title: 'Consistency Star',
      description: '7-day streak',
      days: 7,
      icon: '🥇',
    },
    {
      title: 'Study Champion',
      description: '30-day streak',
      days: 30,
      icon: '🏆',
    },
  ];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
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

      <Text style={styles.logo}>MY CAREER 🚀</Text>

      <Text style={styles.heading}>My Profile</Text>

      <Text style={styles.subtitle}>
        Your personal space for learning and career growth.
      </Text>

      <TouchableOpacity
        style={styles.infoButton}
        onPress={() => router.push('/personal-information' as never)}
      >
        <View style={styles.infoIcon}>
          <Text style={{ fontSize: 25 }}>👤</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.infoTitle}>Personal Information</Text>
          <Text style={styles.infoDescription}>
            View and edit your personal and education details
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <View style={styles.streakCard}>
        <Text style={styles.streakHeading}>🔥 Your Study Streak</Text>

        <Text style={styles.streakNumber}>
          {streak.current} {streak.current === 1 ? 'Day' : 'Days'}
        </Text>

        <Text style={styles.streakDescription}>
          {streak.current > 0
            ? 'Amazing! Keep learning every day.'
            : 'Complete a study task today to start your streak!'}
        </Text>

        <View style={styles.streakStats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{streak.best}</Text>
            <Text style={styles.statLabel}>Best Streak</Text>
          </View>

          <View style={styles.verticalDivider} />

          <View style={styles.stat}>
            <Text style={styles.statNumber}>
              {completedTasks.length}
            </Text>
            <Text style={styles.statLabel}>Tasks Completed</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          📅 Weekly Study Activity
        </Text>

        <Text style={styles.description}>
          Days when you completed at least one study task.
        </Text>

        <View style={styles.weekRow}>
          {weekly.map((day, index) => (
            <View key={`${day.day}-${index}`} style={styles.weekDay}>
              <View
                style={[
                  styles.dayCircle,
                  day.active && styles.activeDay,
                  day.isToday && styles.todayCircle,
                ]}
              >
                <Text
                  style={[
                    styles.dayText,
                    day.active && styles.activeDayText,
                  ]}
                >
                  {day.active ? '✓' : '·'}
                </Text>
              </View>

              <Text style={styles.dayLabel}>{day.day}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🏆 My Achievements</Text>

        <Text style={styles.description}>
          Unlock badges by building your best study streak.
        </Text>

        {achievements.map(item => {
          const unlocked = streak.best >= item.days;

          return (
            <View key={item.title} style={styles.achievement}>
              <View
                style={[
                  styles.badgeIcon,
                  !unlocked && styles.lockedIcon,
                ]}
              >
                <Text style={{ fontSize: 22 }}>{item.icon}</Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.achievementTitle}>
                  {item.title}
                </Text>

                <Text style={styles.description}>
                  {item.description}
                </Text>
              </View>

              <Text
                style={[
                  styles.status,
                  unlocked ? styles.unlocked : styles.locked,
                ]}
              >
                {unlocked ? 'Unlocked' : 'Locked'}
              </Text>
            </View>
          );
        })}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          📊 Learning Statistics
        </Text>

        <View style={styles.statRow}>
          <Text style={styles.statLabelDark}>
            Completed study tasks
          </Text>
          <Text style={styles.value}>{completedTasks.length}</Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statLabelDark}>
            Study days recorded
          </Text>
          <Text style={styles.value}>{streak.unique.length}</Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statLabelDark}>
            Best study streak
          </Text>
          <Text style={styles.value}>{streak.best} days</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => router.push('/personal-information' as never)}
      >
        <Text style={styles.logoutText}>
          Manage Account & Personal Information
        </Text>
      </TouchableOpacity>

      {/* Logout button */}
      <TouchableOpacity
        style={[styles.logoutButton, styles.signOutButton]}
        onPress={handleLogout}
        accessibilityRole="button"
        accessibilityLabel="Log out"
      >
        <Text style={styles.signOutText}>Log Out</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        MY CAREER • Learn. Grow. Succeed.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 42,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginTop: 4,
    marginBottom: 8,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  backButtonText: {
    color: '#1E293B',
    fontSize: 16,
    fontWeight: '600',
  },
  logo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: featureThemes.profile.primary,
    textAlign: 'center',
    marginTop: 20,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#172554',
    textAlign: 'center',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  infoButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },
  infoIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: featureThemes.profile.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#172554',
  },
  infoDescription: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5,
  },
  arrow: {
    fontSize: 30,
    color: featureThemes.profile.primary,
  },
  streakCard: {
    backgroundColor: '#172554',
    borderRadius: 18,
    padding: 22,
    marginBottom: 16,
  },
  streakHeading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  streakNumber: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#FBBF24',
    marginTop: 15,
  },
  streakDescription: {
    fontSize: 13,
    color: '#DBEAFE',
    marginTop: 5,
  },
  streakStats: {
    flexDirection: 'row',
    marginTop: 22,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#475569',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statLabel: {
    color: '#CBD5E1',
    fontSize: 12,
    marginTop: 5,
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#475569',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 10,
  },
  description: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  weekDay: {
    alignItems: 'center',
    gap: 7,
  },
  dayCircle: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeDay: {
    backgroundColor: '#16A34A',
  },
  todayCircle: {
    borderWidth: 2,
    borderColor: featureThemes.profile.primary,
  },
  dayText: {
    fontSize: 18,
    color: '#64748B',
    fontWeight: 'bold',
  },
  activeDayText: {
    color: '#FFFFFF',
  },
  dayLabel: {
    color: '#64748B',
    fontSize: 11,
  },
  achievement: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 12,
  },
  badgeIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedIcon: {
    backgroundColor: '#E2E8F0',
    opacity: 0.55,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#172554',
  },
  status: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  unlocked: {
    color: '#16A34A',
  },
  locked: {
    color: '#94A3B8',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  statLabelDark: {
    color: '#64748B',
    fontSize: 13,
  },
  value: {
    color: '#172554',
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: featureThemes.profile.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: featureThemes.profile.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  signOutButton: {
    marginTop: 12,
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
  },
  signOutText: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 14,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 25,
  },
});