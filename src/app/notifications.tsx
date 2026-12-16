import { router } from 'expo-router';

import * as Notifications from 'expo-notifications';
import { useEffect, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '../lib/userStorage';

const STORAGE_KEY = '@my_career_reminders';

type Reminder = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  notificationId: string;
};

const CATEGORIES = [
  'Study',
  'Interview',
  'Job Application',
  'Assignment',
  'Other',
];

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function NotificationsScreen() {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [category, setCategory] = useState('Study');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReminders();
    setupNotifications();
  }, []);

  const setupNotifications = async () => {
    try {
      if (process.env.EXPO_OS === 'android') {
        await Notifications.setNotificationChannelAsync('career-reminders', {
          name: 'Career Reminders',
          importance: Notifications.AndroidImportance.HIGH,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#4338CA',
        });
      }

      const permissions = await Notifications.getPermissionsAsync();

      if (!permissions.granted) {
        await Notifications.requestPermissionsAsync();
      }
    } catch (error) {
      console.log('Notification setup error:', error);
    }
  };

  const loadReminders = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);

      if (stored) {
        setReminders(JSON.parse(stored));
      }
    } catch (error) {
      Alert.alert('Error', 'Could not load your reminders.');
    } finally {
      setLoading(false);
    }
  };

  const saveReminders = async (updated: Reminder[]) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated),
      );
      setReminders(updated);
    } catch (error) {
      Alert.alert('Error', 'Could not save your reminders.');
    }
  };

  const getScheduledDate = () => {
    const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.trim());
    const timeMatch = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time.trim());

    if (!dateMatch || !timeMatch) {
      return null;
    }

    const year = Number(dateMatch[1]);
    const month = Number(dateMatch[2]);
    const day = Number(dateMatch[3]);
    const hour = Number(timeMatch[1]);
    const minute = Number(timeMatch[2]);

    const scheduledDate = new Date(
      year,
      month - 1,
      day,
      hour,
      minute,
      0,
      0,
    );

    if (
      scheduledDate.getFullYear() !== year ||
      scheduledDate.getMonth() !== month - 1 ||
      scheduledDate.getDate() !== day ||
      scheduledDate.getHours() !== hour ||
      scheduledDate.getMinutes() !== minute
    ) {
      return null;
    }

    return scheduledDate;
  };

  const addReminder = async () => {
    if (!title.trim()) {
      Alert.alert('Missing title', 'Please enter a reminder title.');
      return;
    }

    const scheduledDate = getScheduledDate();

    if (!scheduledDate) {
      Alert.alert(
        'Invalid date or time',
        'Enter the date as YYYY-MM-DD and time as HH:MM.',
      );
      return;
    }

    if (scheduledDate.getTime() <= Date.now()) {
      Alert.alert(
        'Choose a future time',
        'Your reminder date and time must be in the future.',
      );
      return;
    }

    try {
      const permission = await Notifications.requestPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Notifications disabled',
          'Please allow notifications for My Career in your phone settings.',
        );
        return;
      }

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: `My Career: ${title.trim()}`,
          body: description.trim() || 'You have a scheduled reminder.',
          sound: 'default',
          data: { category },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: scheduledDate,
          channelId: 'career-reminders',
        },
      });

      const newReminder: Reminder = {
        id: `${Date.now()}`,
        title: title.trim(),
        description: description.trim(),
        date: date.trim(),
        time: time.trim(),
        notificationId,
      };

      await saveReminders([...reminders, newReminder]);

      setTitle('');
      setDescription('');
      setDate('');
      setTime('');
      setCategory('Study');

      Alert.alert(
        'Reminder created!',
        'Your reminder has been saved and scheduled.',
      );
    } catch (error) {
      Alert.alert(
        'Unable to schedule',
        'Something went wrong while creating your reminder. Please try again.',
      );
      console.log('Schedule error:', error);
    }
  };

  const cancelReminder = (reminder: Reminder) => {
    Alert.alert(
      'Cancel reminder?',
      `Do you want to cancel "${reminder.title}"?`,
      [
        { text: 'Keep it', style: 'cancel' },
        {
          text: 'Cancel reminder',
          style: 'destructive',
          onPress: async () => {
            try {
              await Notifications.cancelScheduledNotificationAsync(
                reminder.notificationId,
              );

              const updated = reminders.filter(
                (item) => item.id !== reminder.id,
              );

              await saveReminders(updated);
            } catch (error) {
              Alert.alert('Error', 'Could not cancel this reminder.');
            }
          },
        },
      ],
    );
  };

  const formatDate = (value: string) => {
    const [year, month, day] = value.split('-');
    return `${day}-${month}-${year}`;
  };

  const formatTime = (value: string) => {
    const [hourString, minute] = value.split(':');
    const hour = Number(hourString);
    const suffix = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;

    return `${displayHour}:${minute} ${suffix}`;
  };

  const sortedReminders = [...reminders].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}:00`).getTime();
    const dateB = new Date(`${b.date}T${b.time}:00`).getTime();
    return dateA - dateB;
  });

  const upcomingCount = reminders.filter((item) => {
    return new Date(`${item.date}T${item.time}:00`).getTime() > Date.now();
  }).length;

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading your reminders...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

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
          <Text style={styles.eyebrow}>STAY ORGANIZED</Text>
          <Text style={styles.headerTitle}>Notifications & Reminders</Text>
          <Text style={styles.headerSubtitle}>
            Plan your learning, interviews and career activities.
          </Text>
        </View>

        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{reminders.length}</Text>
            <Text style={styles.statLabel}>Total reminders</Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{upcomingCount}</Text>
            <Text style={styles.statLabel}>Upcoming</Text>
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Create a reminder</Text>
          <Text style={styles.sectionSubtitle}>
            Choose what you want to remember.
          </Text>

          <Text style={styles.inputLabel}>Reminder title *</Text>
          <TextInput
            style={styles.input}
            placeholder="Example: Study Python"
            placeholderTextColor="#9AA3B2"
            value={title}
            onChangeText={setTitle}
            maxLength={60}
          />

          <Text style={styles.inputLabel}>Description</Text>
          <TextInput
            style={[styles.input, styles.descriptionInput]}
            placeholder="Add some details..."
            placeholderTextColor="#9AA3B2"
            value={description}
            onChangeText={setDescription}
            multiline
            maxLength={180}
          />

          <Text style={styles.inputLabel}>Reminder category</Text>

          <View style={styles.categoryContainer}>
            {CATEGORIES.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.categoryButton,
                  category === item && styles.categoryButtonActive,
                ]}
                onPress={() => setCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    category === item && styles.categoryTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.inputLabel}>Date *</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD (Example: 2027-01-15)"
            placeholderTextColor="#9AA3B2"
            value={date}
            onChangeText={setDate}
            keyboardType="numbers-and-punctuation"
            maxLength={10}
          />

          <Text style={styles.inputLabel}>Time *</Text>
          <TextInput
            style={styles.input}
            placeholder="HH:MM in 24-hour format (Example: 14:30)"
            placeholderTextColor="#9AA3B2"
            value={time}
            onChangeText={setTime}
            keyboardType="numbers-and-punctuation"
            maxLength={5}
          />

          <Text style={styles.helperText}>
            Enter your phone's local date and time. Example: 14:30 means 2:30 PM.
          </Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={addReminder}
          >
            <Text style={styles.addButtonText}>＋ Schedule Reminder</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.remindersHeader}>
          <View>
            <Text style={styles.sectionTitle}>Your reminders</Text>
            <Text style={styles.sectionSubtitle}>
              Your scheduled activities.
            </Text>
          </View>
        </View>

        {sortedReminders.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🔔</Text>
            <Text style={styles.emptyTitle}>No reminders yet</Text>
            <Text style={styles.emptyText}>
              Create your first reminder to stay on track with your career goals.
            </Text>
          </View>
        ) : (
          sortedReminders.map((reminder) => {
            const isUpcoming =
              new Date(`${reminder.date}T${reminder.time}:00`).getTime() >
              Date.now();

            return (
              <View key={reminder.id} style={styles.reminderCard}>
                <View style={styles.reminderTop}>
                  <View style={styles.reminderCategory}>
                    <Text style={styles.reminderCategoryText}>
                      {reminder.title ? reminder.title.length > 0 ? '🔔' : '' : ''}
                      {' '}{reminder.title}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.statusBadge,
                      !isUpcoming && styles.pastBadge,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        !isUpcoming && styles.pastStatusText,
                      ]}
                    >
                      {isUpcoming ? 'Upcoming' : 'Past'}
                    </Text>
                  </View>
                </View>

                <Text style={styles.reminderDescription}>
                  {reminder.description || 'No additional details.'}
                </Text>

                <View style={styles.dateTimeRow}>
                  <Text style={styles.dateTimeText}>
                    📅 {formatDate(reminder.date)}
                  </Text>
                  <Text style={styles.dateTimeText}>
                    🕒 {formatTime(reminder.time)}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => cancelReminder(reminder)}
                >
                  <Text style={styles.cancelButtonText}>
                    Cancel reminder
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })
        )}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Reminder tip</Text>
          <Text style={styles.infoText}>
            Set reminders a little before important activities so you have
            enough time to prepare.
          </Text>
        </View>

        <Text style={styles.footer}>
          MY CAREER • Stay focused on your future.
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
    backgroundColor: '#F4F6FC',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#F4F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: '#526078',
    fontSize: 14,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    backgroundColor: '#172E63',
    borderRadius: 20,
    padding: 22,
    marginBottom: 17,
  },
  eyebrow: {
    color: '#F5C75E',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 10,
  },
  headerSubtitle: {
    color: '#DCE5F5',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 17,
    flexDirection: 'row',
    marginBottom: 20,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    color: '#173B78',
    fontSize: 25,
    fontWeight: '900',
  },
  statLabel: {
    color: '#778196',
    fontSize: 12,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E5E9F0',
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 18,
    elevation: 2,
  },
  sectionTitle: {
    color: '#17243A',
    fontSize: 19,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: '#778196',
    fontSize: 12,
    marginTop: 5,
    marginBottom: 17,
  },
  inputLabel: {
    color: '#34425A',
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 7,
    marginTop: 13,
  },
  input: {
    backgroundColor: '#F7F8FC',
    borderWidth: 1,
    borderColor: '#E2E7EF',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 13,
    color: '#17243A',
    fontSize: 13,
  },
  descriptionInput: {
    minHeight: 75,
    textAlignVertical: 'top',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    borderWidth: 1,
    borderColor: '#E2E7EF',
    backgroundColor: '#F7F8FC',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 20,
  },
  categoryButtonActive: {
    backgroundColor: '#173B78',
    borderColor: '#173B78',
  },
  categoryText: {
    color: '#59657A',
    fontSize: 11,
    fontWeight: '700',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  helperText: {
    color: '#8993A4',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 8,
  },
  addButton: {
    backgroundColor: '#173B78',
    padding: 15,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 20,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  remindersHeader: {
    marginTop: 26,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 34,
  },
  emptyTitle: {
    color: '#17243A',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 10,
  },
  emptyText: {
    color: '#778196',
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 7,
  },
  reminderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
  },
  reminderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  reminderCategory: {
    flex: 1,
  },
  reminderCategoryText: {
    color: '#17243A',
    fontSize: 15,
    fontWeight: '800',
  },
  statusBadge: {
    backgroundColor: '#E5F5EB',
    borderRadius: 15,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  pastBadge: {
    backgroundColor: '#EEF0F4',
  },
  statusText: {
    color: '#237444',
    fontSize: 10,
    fontWeight: '800',
  },
  pastStatusText: {
    color: '#697386',
  },
  reminderDescription: {
    color: '#657087',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10,
  },
  dateTimeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginTop: 13,
  },
  dateTimeText: {
    color: '#46536A',
    fontSize: 11,
    fontWeight: '700',
  },
  cancelButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF0F0',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 8,
    marginTop: 14,
  },
  cancelButtonText: {
    color: '#B34A4A',
    fontSize: 11,
    fontWeight: '800',
  },
  infoCard: {
    backgroundColor: '#FFF6E5',
    borderRadius: 13,
    padding: 16,
    marginTop: 15,
  },
  infoTitle: {
    color: '#805B0B',
    fontSize: 13,
    fontWeight: '800',
  },
  infoText: {
    color: '#805B0B',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 6,
  },
  footer: {
    color: '#929BAA',
    textAlign: 'center',
    fontSize: 11,
    marginTop: 25,
  },
});
