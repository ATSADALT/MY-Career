import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';

import { featureThemes } from '../lib/featureThemes';
import { auth, db } from '../lib/firebase';

type StudyTask = {
  id: string;
  subject: string;
  topic: string;
  date: string;
  time: string;
  completed: boolean;
};

const theme = featureThemes.studyPlanner;

const getLocalDate = () => {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');
};

const formatDate = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);

  return new Date(year, month - 1, day).toLocaleDateString(
    undefined,
    {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }
  );
};

const tasksCollection = () => {
  const user = auth.currentUser;

  if (!user || !user.emailVerified) {
    throw new Error('Please log in with a verified account.');
  }

  return collection(db, 'users', user.uid, 'studyTasks');
};

export default function StudyPlannerScreen() {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const [tasks, setTasks] = useState<StudyTask[]>([]);

  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [date, setDate] = useState(getLocalDate());
  const [time, setTime] = useState('');

  const [filter, setFilter] = useState('All');
  const [editingId, setEditingId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadTasks = async () => {
    try {
      const snapshot = await getDocs(
        query(tasksCollection(), orderBy('date', 'asc'))
      );

      setTasks(
        snapshot.docs.map(item => ({
          id: item.id,
          ...item.data(),
        } as StudyTask))
      );
    } catch (error) {
      console.error('Study Planner loading error:', error);

      Alert.alert(
        'Unable to load tasks',
        'Please check your internet connection, email verification and Firebase security rules.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const clearForm = () => {
    setSubject('');
    setTopic('');
    setDate(getLocalDate());
    setTime('');
    setEditingId(null);
  };

  const saveTask = async () => {
    if (!subject.trim() || !topic.trim() || !date.trim()) {
      Alert.alert(
        'Missing details',
        'Please enter subject, topic and date.'
      );
      return;
    }

    const dateValue = date.trim();

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
      Alert.alert(
        'Invalid date',
        'Please use YYYY-MM-DD format.'
      );
      return;
    }

    const [year, month, day] = dateValue.split('-').map(Number);
    const checkDate = new Date(year, month - 1, day);

    if (
      checkDate.getFullYear() !== year ||
      checkDate.getMonth() !== month - 1 ||
      checkDate.getDate() !== day
    ) {
      Alert.alert('Invalid date', 'Please enter a valid calendar date.');
      return;
    }

    const timeValue = time.trim();

    if (
      timeValue &&
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(timeValue)
    ) {
      Alert.alert(
        'Invalid time',
        'Use 24-hour format, for example 14:30.'
      );
      return;
    }

    setSaving(true);

    try {
      const taskData = {
        subject: subject.trim(),
        topic: topic.trim(),
        date: dateValue,
        time: timeValue,
      };

      if (editingId) {
        await updateDoc(
          doc(tasksCollection(), editingId),
          taskData
        );
      } else {
        await addDoc(tasksCollection(), {
          ...taskData,
          completed: false,
        });
      }

      await loadTasks();
      clearForm();

      Alert.alert(
        'Success',
        editingId
          ? 'Your study task has been updated.'
          : 'Your new study task has been saved.'
      );
    } catch (error) {
      console.error('Study Planner save error:', error);

      Alert.alert(
        'Unable to save',
        'Please check your connection and Firebase permissions.'
      );
    } finally {
      setSaving(false);
    }
  };

  const editTask = (task: StudyTask) => {
    setEditingId(task.id);
    setSubject(task.subject);
    setTopic(task.topic);
    setDate(task.date);
    setTime(task.time || '');
  };

  const deleteTask = (id: string) => {
    Alert.alert(
      'Delete task',
      'Are you sure you want to delete this study task?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(tasksCollection(), id));

              setTasks(current =>
                current.filter(task => task.id !== id)
              );

              if (editingId === id) {
                clearForm();
              }
            } catch (error) {
              console.error('Delete task error:', error);

              Alert.alert(
                'Unable to delete',
                'Please try again.'
              );
            }
          },
        },
      ]
    );
  };

  const toggleTask = async (task: StudyTask) => {
    try {
      await updateDoc(
        doc(tasksCollection(), task.id),
        { completed: !task.completed }
      );

      setTasks(current =>
        current.map(item =>
          item.id === task.id
            ? { ...item, completed: !item.completed }
            : item
        )
      );
    } catch (error) {
      console.error('Update task error:', error);

      Alert.alert(
        'Unable to update',
        'Please check your internet connection.'
      );
    }
  };

  const todayString = getLocalDate();

  const weekEnd = new Date();
  weekEnd.setDate(weekEnd.getDate() + 6);

  const weekEndString = [
    weekEnd.getFullYear(),
    String(weekEnd.getMonth() + 1).padStart(2, '0'),
    String(weekEnd.getDate()).padStart(2, '0'),
  ].join('-');

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filter === 'Today') {
        return task.date === todayString;
      }

      if (filter === 'This Week') {
        return (
          task.date >= todayString &&
          task.date <= weekEndString
        );
      }

      if (filter === 'Pending') {
        return !task.completed;
      }

      if (filter === 'Completed') {
        return task.completed;
      }

      return true;
    });
  }, [tasks, filter, todayString, weekEndString]);

  const completedCount = tasks.filter(
    task => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const renderTask = (task: StudyTask) => (
    <View
      key={task.id}
      style={[
        styles.taskCard,
        task.completed && styles.completedCard,
      ]}
    >
      <TouchableOpacity
        style={[
          styles.checkButton,
          task.completed && styles.checkedButton,
        ]}
        onPress={() => toggleTask(task)}
      >
        <Text style={styles.checkText}>
          {task.completed ? '✓' : ''}
        </Text>
      </TouchableOpacity>

      <View style={styles.taskInfo}>
        <View style={styles.taskHeading}>
          <Text
            style={[
              styles.taskSubject,
              task.completed && styles.doneText,
            ]}
          >
            {task.subject}
          </Text>

          <View
            style={[
              styles.statusBadge,
              task.completed
                ? styles.completedBadge
                : styles.pendingBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                task.completed
                  ? styles.completedStatus
                  : styles.pendingStatus,
              ]}
            >
              {task.completed ? 'COMPLETED' : 'PENDING'}
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.taskTopic,
            task.completed && styles.doneText,
          ]}
        >
          {task.topic}
        </Text>

        <Text style={styles.taskDate}>
          📅 {formatDate(task.date)}
        </Text>

        {task.time ? (
          <Text style={styles.taskTime}>
            🕒 {task.time}
          </Text>
        ) : null}

        <View style={styles.taskActions}>
          <TouchableOpacity
            onPress={() => editTask(task)}
            style={styles.actionButton}
          >
            <Text style={styles.editText}>✏ Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => deleteTask(task.id)}
            style={styles.actionButton}
          >
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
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

          {/* HEADER */}

          <View style={styles.hero}>
            <View style={styles.heroTop}>
              <View style={styles.heroIcon}>
                <Text style={styles.heroIconText}>📚</Text>
              </View>

              <Text style={styles.heroTag}>
                MY LEARNING SPACE
              </Text>
            </View>

            <Text style={styles.heroTitle}>
              Study Planner
            </Text>

            <Text style={styles.heroSubtitle}>
              Plan smarter. Stay consistent. Achieve more.
            </Text>

            <View style={styles.dateBadge}>
              <Text style={styles.dateBadgeText}>
                {new Date().toLocaleDateString(undefined, {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                })}
              </Text>
            </View>
          </View>

          {/* STATISTICS */}

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>📚</Text>
              <Text style={styles.statNumber}>
                {tasks.length}
              </Text>
              <Text style={styles.statLabel}>
                Total Tasks
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>⏳</Text>
              <Text style={[styles.statNumber, styles.orangeNumber]}>
                {pendingCount}
              </Text>
              <Text style={styles.statLabel}>
                Pending
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statIcon}>✅</Text>
              <Text style={[styles.statNumber, styles.greenNumber]}>
                {completedCount}
              </Text>
              <Text style={styles.statLabel}>
                Completed
              </Text>
            </View>
          </View>

          {/* PROGRESS */}

          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <View>
                <Text style={styles.cardTitle}>
                  Your Progress
                </Text>
                <Text style={styles.muted}>
                  Keep moving towards your goals.
                </Text>
              </View>

              <Text style={styles.progressPercent}>
                {progress}%
              </Text>
            </View>

            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress}%` },
                ]}
              />
            </View>

            <Text style={styles.progressCaption}>
              {completedCount} of {tasks.length} tasks completed
            </Text>
          </View>

          {/* ADD TASK FORM */}

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>
                {editingId ? 'Edit Study Task' : 'Plan Your Study'}
              </Text>

              <Text style={styles.sectionSubtitle}>
                Add your next learning goal.
              </Text>
            </View>

            <View style={styles.plusIcon}>
              <Text style={styles.plusText}>＋</Text>
            </View>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.label}>SUBJECT</Text>

            <TextInput
              style={styles.input}
              placeholder="e.g. Mathematics"
              placeholderTextColor="#9CA3AF"
              value={subject}
              onChangeText={setSubject}
            />

            <Text style={styles.label}>TOPIC OR TASK</Text>

            <TextInput
              style={styles.input}
              placeholder="e.g. Complete Chapter 3"
              placeholderTextColor="#9CA3AF"
              value={topic}
              onChangeText={setTopic}
            />

            <View style={styles.formRow}>
              <View style={styles.formHalf}>
                <Text style={styles.label}>STUDY DATE</Text>

                <TextInput
                  style={styles.input}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor="#9CA3AF"
                  value={date}
                  onChangeText={setDate}
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.formHalf}>
                <Text style={styles.label}>TIME</Text>

                <TextInput
                  style={styles.input}
                  placeholder="14:30"
                  placeholderTextColor="#9CA3AF"
                  value={time}
                  onChangeText={setTime}
                />
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.saveButton,
                saving && styles.disabledButton,
              ]}
              onPress={saveTask}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.saveButtonText}>
                  {editingId
                    ? 'Save Changes'
                    : '＋  Add to My Study Plan'}
                </Text>
              )}
            </TouchableOpacity>

            {editingId && (
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={clearForm}
              >
                <Text style={styles.cancelText}>
                  Cancel Editing
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* STUDY SCHEDULE */}

          <View style={styles.scheduleHeading}>
            <View>
              <Text style={styles.sectionTitle}>
                My Study Schedule
              </Text>

              <Text style={styles.sectionSubtitle}>
                {filteredTasks.length} tasks displayed
              </Text>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filters}
          >
            {[
              'All',
              'Today',
              'This Week',
              'Pending',
              'Completed',
            ].map(item => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.filterButton,
                  filter === item && styles.activeFilter,
                ]}
                onPress={() => setFilter(item)}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === item && styles.activeFilterText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* TASK LIST */}

          {loading ? (
            <View style={styles.loadingCard}>
              <ActivityIndicator
                size="large"
                color={theme.primary}
              />

              <Text style={styles.loadingText}>
                Loading your study plan...
              </Text>
            </View>
          ) : filteredTasks.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>📖</Text>

              <Text style={styles.emptyTitle}>
                No study tasks found
              </Text>

              <Text style={styles.emptySubtitle}>
                Add your first study task and start building your learning routine.
              </Text>
            </View>
          ) : (
            <View style={styles.taskList}>
              {filteredTasks.map(renderTask)}
            </View>
          )}

          {/* STUDY TIP */}

          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>💡</Text>

            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>
                Daily Study Tip
              </Text>

              <Text style={styles.tipText}>
                Break large chapters into smaller tasks. Consistent
                progress every day creates excellent results.
              </Text>
            </View>
          </View>

          <Text style={styles.footer}>
            MY CAREER • YOUR FUTURE, YOUR JOURNEY
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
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
    backgroundColor: '#F7F8FC',
  },

  keyboard: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 35,
  },

  hero: {
    backgroundColor: theme.dark,
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 28,
    borderBottomLeftRadius: 27,
    borderBottomRightRadius: 27,
  },

  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  heroIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.17)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  heroIconText: {
    fontSize: 23,
  },

  heroTag: {
    color: '#FFEDD5',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
  },

  heroSubtitle: {
    color: '#FFEDD5',
    fontSize: 14,
    marginTop: 8,
    lineHeight: 21,
  },

  dateBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 18,
  },

  dateBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },

  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 13,
    marginTop: 16,
    gap: 9,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 7,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEF0F5',
    elevation: 2,
  },

  statIcon: {
    fontSize: 19,
  },

  statNumber: {
    color: '#202938',
    fontSize: 25,
    fontWeight: '800',
    marginTop: 5,
  },

  orangeNumber: {
    color: '#D97706',
  },

  greenNumber: {
    color: '#16A34A',
  },

  statLabel: {
    color: '#8992A3',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 3,
  },

  progressCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EEF0F5',
  },

  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cardTitle: {
    color: '#202938',
    fontSize: 17,
    fontWeight: '800',
  },

  muted: {
    color: '#929AAA',
    fontSize: 11,
    marginTop: 5,
  },

  progressPercent: {
    color: theme.primary,
    fontSize: 26,
    fontWeight: '800',
  },

  progressTrack: {
    height: 9,
    backgroundColor: '#F1E8E2',
    borderRadius: 10,
    marginTop: 17,
    overflow: 'hidden',
  },

  progressFill: {
    height: 9,
    backgroundColor: '#16A34A',
    borderRadius: 10,
  },

  progressCaption: {
    color: '#929AAA',
    fontSize: 11,
    marginTop: 9,
  },

  sectionHeading: {
    marginHorizontal: 18,
    marginTop: 27,
    marginBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionTitle: {
    color: '#202938',
    fontSize: 19,
    fontWeight: '800',
  },

  sectionSubtitle: {
    color: '#929AAA',
    fontSize: 11,
    marginTop: 5,
  },

  plusIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: theme.soft,
    justifyContent: 'center',
    alignItems: 'center',
  },

  plusText: {
    color: theme.primary,
    fontSize: 25,
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    padding: 17,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EEF0F5',
  },

  label: {
    color: '#667085',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 7,
    marginTop: 10,
  },

  input: {
    backgroundColor: '#FAFBFD',
    borderWidth: 1,
    borderColor: '#E7EAF0',
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 13,
    color: '#202938',
    fontSize: 14,
  },

  formRow: {
    flexDirection: 'row',
    gap: 10,
  },

  formHalf: {
    flex: 1,
  },

  saveButton: {
    backgroundColor: theme.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },

  disabledButton: {
    opacity: 0.65,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  cancelButton: {
    alignItems: 'center',
    padding: 13,
  },

  cancelText: {
    color: '#64748B',
    fontWeight: '700',
  },

  scheduleHeading: {
    marginHorizontal: 18,
    marginTop: 28,
    marginBottom: 12,
  },

  filters: {
    paddingHorizontal: 16,
    paddingBottom: 13,
  },

  filterButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7EAF0',
    borderRadius: 22,
    paddingHorizontal: 15,
    paddingVertical: 9,
    marginRight: 8,
  },

  activeFilter: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },

  filterText: {
    color: '#64748B',
    fontWeight: '700',
    fontSize: 12,
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  taskList: {
    paddingHorizontal: 16,
  },

  taskCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EEF0F5',
  },

  completedCard: {
    backgroundColor: '#FAFFFC',
  },

  checkButton: {
    width: 27,
    height: 27,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },

  checkedButton: {
    backgroundColor: '#16A34A',
    borderColor: '#16A34A',
  },

  checkText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },

  taskInfo: {
    flex: 1,
  },

  taskHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 6,
  },

  taskSubject: {
    color: '#202938',
    fontSize: 16,
    fontWeight: '800',
    flexShrink: 1,
  },

  statusBadge: {
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },

  pendingBadge: {
    backgroundColor: '#FFF7ED',
  },

  completedBadge: {
    backgroundColor: '#DCFCE7',
  },

  statusText: {
    fontSize: 9,
    fontWeight: '800',
  },

  pendingStatus: {
    color: '#D97706',
  },

  completedStatus: {
    color: '#15803D',
  },

  taskTopic: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 7,
  },

  taskDate: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 9,
  },

  taskTime: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 5,
  },

  doneText: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },

  taskActions: {
    flexDirection: 'row',
    marginTop: 13,
    gap: 18,
  },

  actionButton: {
    paddingVertical: 4,
  },

  editText: {
    color: theme.dark,
    fontSize: 12,
    fontWeight: '800',
  },

  deleteText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '800',
  },

  loadingCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    padding: 30,
    borderRadius: 16,
    alignItems: 'center',
  },

  loadingText: {
    color: '#64748B',
    marginTop: 12,
    fontSize: 13,
  },

  emptyCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    padding: 27,
    borderRadius: 17,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEF0F5',
  },

  emptyIcon: {
    fontSize: 35,
    marginBottom: 10,
  },

  emptyTitle: {
    color: '#202938',
    fontSize: 17,
    fontWeight: '800',
  },

  emptySubtitle: {
    color: '#929AAA',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 8,
  },

  tipCard: {
    backgroundColor: theme.soft,
    marginHorizontal: 16,
    marginTop: 22,
    padding: 17,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: theme.border,
  },

  tipIcon: {
    fontSize: 23,
    marginRight: 12,
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    color: theme.dark,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 6,
  },

  tipText: {
    color: theme.dark,
    fontSize: 12,
    lineHeight: 19,
  },

  footer: {
    textAlign: 'center',
    color: '#A0A7B4',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 25,
  },
});
