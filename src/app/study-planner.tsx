import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  ActivityIndicator,
  FlatList,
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
import { auth, db } from '../lib/firebase';
import { featureThemes } from '../lib/featureThemes';

type StudyTask = {
  id: string;
  subject: string;
  topic: string;
  date: string;
  time: string;
  completed: boolean;
};

const tasksCollection = () => {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) throw new Error('Please log in with a verified account.');
  return collection(db, 'users', user.uid, 'studyTasks');
};

export default function StudyPlannerScreen() {
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [filter, setFilter] = useState('All');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadTasks = async () => {
    try {
      const snapshot = await getDocs(query(tasksCollection(), orderBy('date', 'asc')));
      setTasks(snapshot.docs.map(item => ({ id: item.id, ...item.data() } as StudyTask)));
    } catch (error) {
      console.error('Study planner load failed:', error);
      Alert.alert('Could not load tasks', 'Check your internet connection and Firebase security rules, then try again.');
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
    setDate('');
    setTime('');
    setEditingId(null);
  };

  const addOrUpdateTask = async () => {
    if (!subject.trim() || !topic.trim() || !date.trim()) {
      Alert.alert('Missing details', 'Please enter a subject, topic and date.');
      return;
    }
    const dateValue = date.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
      Alert.alert('Invalid date', 'Use YYYY-MM-DD format, for example 2026-12-15.');
      return;
    }
    const [year, month, day] = dateValue.split('-').map(Number);
    const calendarDate = new Date(year, month - 1, day);
    if (calendarDate.getFullYear() !== year || calendarDate.getMonth() !== month - 1 || calendarDate.getDate() !== day) {
      Alert.alert('Invalid date', 'Please enter a real calendar date.');
      return;
    }
    const timeValue = time.trim();
    if (timeValue && !/^([01]\d|2[0-3]):[0-5]\d$/.test(timeValue)) {
      Alert.alert('Invalid time', 'Use 24-hour format, for example 14:30.');
      return;
    }

    setSaving(true);
    try {
      const data = {
        subject: subject.trim(),
        topic: topic.trim(),
        date: dateValue,
        time: timeValue,
        ...(editingId ? {} : { completed: false }),
      };
      if (editingId) {
        await updateDoc(doc(tasksCollection(), editingId), data);
      } else {
        await addDoc(tasksCollection(), data);
      }
      await loadTasks();
      clearForm();
      Alert.alert('Saved!', editingId ? 'Your task was updated.' : 'Your study task was added to your account.');
    } catch (error) {
      console.error('Study planner save failed:', error);
      Alert.alert('Could not save task', 'Please check your internet connection and Firebase security rules, then try again.');
    } finally {
      setSaving(false);
    }
  };

  const editTask = (task: StudyTask) => {
    setEditingId(task.id);
    setSubject(task.subject);
    setTopic(task.topic);
    setDate(task.date);
    setTime(task.time);
  };

  const deleteTask = (id: string) => {
    Alert.alert('Delete task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteDoc(doc(tasksCollection(), id));
            setTasks(current => current.filter(task => task.id !== id));
            if (editingId === id) clearForm();
          } catch (error) {
            console.error('Study planner delete failed:', error);
            Alert.alert('Could not delete task', 'Please try again.');
          }
        },
      },
    ]);
  };

  const toggleTask = async (task: StudyTask) => {
    try {
      await updateDoc(doc(tasksCollection(), task.id), { completed: !task.completed });
      setTasks(current => current.map(item => item.id === task.id ? { ...item, completed: !item.completed } : item));
    } catch (error) {
      console.error('Study planner update failed:', error);
      Alert.alert('Could not update task', 'Please check your connection and try again.');
    }
  };

  const today = new Date();
  const todayString = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
  const weekEnd = new Date(today);
  weekEnd.setDate(today.getDate() + 6);
  const weekEndString = [weekEnd.getFullYear(), String(weekEnd.getMonth() + 1).padStart(2, '0'), String(weekEnd.getDate()).padStart(2, '0')].join('-');

  const filteredTasks = useMemo(() => tasks.filter(task => {
    if (filter === 'Today') return task.date === todayString;
    if (filter === 'This Week') return task.date >= todayString && task.date <= weekEndString;
    if (filter === 'Pending') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  }), [tasks, filter, todayString, weekEndString]);

  const completedCount = tasks.filter(task => task.completed).length;
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  const renderTask = ({ item }: { item: StudyTask }) => (
    <View style={styles.taskCard}>
      <TouchableOpacity style={[styles.check, item.completed && styles.checked]} onPress={() => toggleTask(item)}>
        <Text style={styles.checkText}>{item.completed ? '✓' : ''}</Text>
      </TouchableOpacity>
      <View style={styles.taskInfo}>
        <Text style={[styles.taskSubject, item.completed && styles.doneText]}>{item.subject}</Text>
        <Text style={[styles.topic, item.completed && styles.doneText]}>{item.topic}</Text>
        <Text style={styles.taskDate}>📅 {item.date} {item.time ? `• ${item.time}` : ''}</Text>
        <Text style={styles.status}>{item.completed ? 'Completed' : 'Pending'}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => editTask(item)}><Text style={styles.edit}>Edit</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => deleteTask(item.id)}><Text style={styles.delete}>Delete</Text></TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.headerTitle}>📚 Study Planner</Text>
            <Text style={styles.headerSubtitle}>Your study plan is saved securely to your account.</Text>
          </View>
          <View style={styles.progressCard}>
            <Text style={styles.sectionTitle}>Your Study Progress</Text>
            <Text style={styles.progressNumber}>{progress}%</Text>
            <View style={styles.progressBackground}><View style={[styles.progressFill, { width: `${progress}%` }]} /></View>
            <Text style={styles.progressCaption}>{completedCount} of {tasks.length} tasks completed</Text>
          </View>
          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>{editingId ? '✏️ Edit Study Task' : '➕ Add Study Task'}</Text>
            <Text style={styles.label}>Subject</Text>
            <TextInput style={styles.input} placeholder="e.g. Mathematics" value={subject} onChangeText={setSubject} />
            <Text style={styles.label}>Topic or Task</Text>
            <TextInput style={styles.input} placeholder="e.g. Complete Chapter 3" value={topic} onChangeText={setTopic} />
            <Text style={styles.label}>Study Date (YYYY-MM-DD)</Text>
            <TextInput style={styles.input} placeholder="2026-12-15" value={date} onChangeText={setDate} autoCapitalize="none" />
            <Text style={styles.label}>Study Time (optional, 24-hour format)</Text>
            <TextInput style={styles.input} placeholder="e.g. 14:30" value={time} onChangeText={setTime} />
            <TouchableOpacity style={[styles.addButton, saving && styles.disabled]} onPress={addOrUpdateTask} disabled={saving}>
              {saving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.addButtonText}>{editingId ? 'Update Task' : 'Add to Study Plan'}</Text>}
            </TouchableOpacity>
            {editingId && <TouchableOpacity style={styles.cancelButton} onPress={clearForm}><Text style={styles.cancelText}>Cancel Editing</Text></TouchableOpacity>}
          </View>
          <View style={styles.listSection}>
            <Text style={styles.sectionTitle}>My Study Schedule</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {['All', 'Today', 'This Week', 'Pending', 'Completed'].map(item => (
                <TouchableOpacity key={item} style={[styles.filter, filter === item && styles.activeFilter]} onPress={() => setFilter(item)}>
                  <Text style={[styles.filterText, filter === item && styles.activeFilterText]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {loading ? <ActivityIndicator style={{ padding: 24 }} color="#2563EB" /> : filteredTasks.length === 0 ? (
              <Text style={styles.empty}>No study tasks here yet. Add your first task above!</Text>
            ) : (
              <FlatList data={filteredTasks} renderItem={renderTask} keyExtractor={item => item.id} scrollEnabled={false} />
            )}
          </View>
          <View style={styles.tipCard}>
            <Text style={styles.tipTitle}>💡 Study Tip</Text>
            <Text style={styles.tipText}>Break big topics into smaller tasks. A little progress every day can make a big difference!</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6FB' },
  header: { backgroundColor: featureThemes.studyPlanner.dark, padding: 24, paddingTop: 30 },
  headerTitle: { color: '#FFFFFF', fontSize: 26, fontWeight: 'bold' },
  headerSubtitle: { color: '#DCE5FF', marginTop: 7, fontSize: 14 },
  progressCard: { backgroundColor: '#FFFFFF', margin: 16, padding: 18, borderRadius: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#172554', marginBottom: 14 },
  progressNumber: { fontSize: 30, fontWeight: 'bold', color: featureThemes.studyPlanner.primary, marginBottom: 10 },
  progressBackground: { height: 10, backgroundColor: '#E5E7EB', borderRadius: 10, overflow: 'hidden' },
  progressFill: { height: 10, backgroundColor: '#16A34A', borderRadius: 10 },
  progressCaption: { color: '#64748B', marginTop: 9 },
  formCard: { backgroundColor: '#FFFFFF', marginHorizontal: 16, padding: 18, borderRadius: 16 },
  label: { color: '#334155', fontWeight: '600', marginBottom: 7, marginTop: 10 },
  input: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 13, fontSize: 15, color: '#172554' },
  addButton: { backgroundColor: featureThemes.studyPlanner.primary, padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 18 },
  disabled: { opacity: 0.65 },
  addButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
  cancelButton: { alignItems: 'center', padding: 12 },
  cancelText: { color: '#64748B', fontWeight: '600' },
  listSection: { margin: 16, marginTop: 22 },
  filter: { paddingVertical: 9, paddingHorizontal: 13, backgroundColor: '#E2E8F0', borderRadius: 20, marginRight: 8, marginBottom: 14 },
  activeFilter: { backgroundColor: featureThemes.studyPlanner.primary },
  filterText: { color: '#334155', fontWeight: '600' },
  activeFilterText: { color: '#FFFFFF' },
  taskCard: { backgroundColor: '#FFFFFF', padding: 14, borderRadius: 13, marginBottom: 10, flexDirection: 'row', alignItems: 'flex-start' },
  check: { width: 25, height: 25, borderWidth: 2, borderColor: featureThemes.studyPlanner.primary, borderRadius: 7, marginRight: 12, alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: '#16A34A', borderColor: '#16A34A' },
  checkText: { color: '#FFFFFF', fontWeight: 'bold' },
  taskInfo: { flex: 1 },
  taskSubject: { fontWeight: 'bold', fontSize: 16, color: '#172554' },
  topic: { color: '#475569', marginTop: 4 },
  taskDate: { color: '#64748B', fontSize: 12, marginTop: 7 },
  status: { color: featureThemes.studyPlanner.dark, fontSize: 12, fontWeight: 'bold', marginTop: 5 },
  doneText: { textDecorationLine: 'line-through', color: '#94A3B8' },
  actions: { gap: 12, marginLeft: 8 },
  edit: { color: featureThemes.studyPlanner.dark, fontWeight: 'bold' },
  delete: { color: '#DC2626', fontWeight: 'bold' },
  empty: { color: '#64748B', textAlign: 'center', padding: 25, backgroundColor: '#FFFFFF', borderRadius: 12 },
  tipCard: { backgroundColor: featureThemes.studyPlanner.soft, margin: 16, padding: 16, borderRadius: 13, marginBottom: 30 },
  tipTitle: { color: featureThemes.studyPlanner.dark, fontWeight: 'bold', fontSize: 16, marginBottom: 7 },
  tipText: { color: featureThemes.studyPlanner.dark, lineHeight: 21 },
});