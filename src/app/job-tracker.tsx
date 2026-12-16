import { featureThemes } from '../lib/featureThemes';

import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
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
import AsyncStorage from '../lib/userStorage';

const STORAGE_KEY = '@my_career_application_tracker';

const statuses = ['Applied', 'Shortlisted', 'Interview', 'Rejected', 'Selected'];

type Application = {
  id: string;
  title: string;
  company: string;
  location: string;
  date: string;
  status: string;
  interviewDate: string;
  notes: string;
};

const getLocalDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const emptyForm = {
  title: '',
  company: '',
  location: '',
  date: getLocalDate(),
  status: 'Applied',
  interviewDate: '',
  notes: '',
};

export default function JobTrackerScreen() {
  const router = useRouter();

  const [applications, setApplications] = useState<Application[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setApplications(JSON.parse(stored));
        }
      } catch {
        Alert.alert('Error', 'Could not load your applications.');
      } finally {
        setLoading(false);
      }
    };

    loadApplications();
  }, []);

  const saveApplications = async (updated: Application[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setApplications(updated);
    } catch {
      Alert.alert('Error', 'Could not save your applications.');
    }
  };

  const updateField = (key: keyof typeof emptyForm, value: string) => {
    setForm(previous => ({ ...previous, [key]: value }));
  };

  const openNewForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (application: Application) => {
    setForm({
      title: application.title,
      company: application.company,
      location: application.location,
      date: application.date,
      status: application.status,
      interviewDate: application.interviewDate,
      notes: application.notes,
    });
    setEditingId(application.id);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.title.trim() || !form.company.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter the job title and company name.'
      );
      return;
    }

    const application: Application = {
      ...form,
      title: form.title.trim(),
      company: form.company.trim(),
      id: editingId || Date.now().toString(),
    };

    const updated = editingId
      ? applications.map(item =>
          item.id === editingId ? application : item
        )
      : [application, ...applications];

    saveApplications(updated);
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const deleteApplication = (id: string) => {
    Alert.alert(
      'Delete application',
      'Are you sure you want to delete this record?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () =>
            saveApplications(
              applications.filter(item => item.id !== id)
            ),
        },
      ]
    );
  };

  const changeStatus = (id: string, status: string) => {
    const updated = applications.map(item =>
      item.id === id ? { ...item, status } : item
    );
    saveApplications(updated);
  };

  const filtered =
    filter === 'All'
      ? applications
      : applications.filter(item => item.status === filter);

  const countStatus = (status: string) =>
    applications.filter(item => item.status === status).length;

  const statusColor = (status: string) => {
    switch (status) {
      case 'Applied':
        return '#2563EB';
      case 'Shortlisted':
        return '#D97706';
      case 'Interview':
        return '#7C3AED';
      case 'Rejected':
        return '#DC2626';
      case 'Selected':
        return '#16A34A';
      default:
        return '#64748B';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Pressable
            onPress={() => {
              if (showForm) {
                setShowForm(false);
              } else if (router.canGoBack()) {
                router.back();
              } else {
                router.replace('/');
              }
            }}
          >
            <Text style={styles.back}>← Back</Text>
          </Pressable>

          <Text style={styles.smallTitle}>MY CAREER</Text>
          <Text style={styles.heading}>Job Application Tracker</Text>
          <Text style={styles.subtitle}>
            Keep track of every opportunity and move closer to your dream job.
          </Text>
        </View>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{applications.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>
              {countStatus('Interview')}
            </Text>
            <Text style={styles.statLabel}>Interviews</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>
              {countStatus('Selected')}
            </Text>
            <Text style={styles.statLabel}>Selected</Text>
          </View>
        </View>

        <Pressable style={styles.addButton} onPress={openNewForm}>
          <Text style={styles.addButtonText}>＋ Add Job Application</Text>
        </Pressable>

        {showForm && (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>
              {editingId ? 'Edit Application' : 'New Application'}
            </Text>

            <Text style={styles.label}>Job Title *</Text>
            <TextInput
              style={styles.input}
              placeholder="Example: Software Developer"
              value={form.title}
              onChangeText={value => updateField('title', value)}
            />

            <Text style={styles.label}>Company Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Example: Google"
              value={form.company}
              onChangeText={value => updateField('company', value)}
            />

            <Text style={styles.label}>Location</Text>
            <TextInput
              style={styles.input}
              placeholder="Example: Hyderabad or Remote"
              value={form.location}
              onChangeText={value => updateField('location', value)}
            />

            <Text style={styles.label}>Application Date (YYYY-MM-DD)</Text>
            <TextInput
              style={styles.input}
              placeholder="2026-12-12"
              value={form.date}
              onChangeText={value => updateField('date', value)}
            />

            <Text style={styles.label}>Application Status</Text>
            <View style={styles.statusOptions}>
              {statuses.map(status => (
                <Pressable
                  key={status}
                  onPress={() => updateField('status', status)}
                  style={[
                    styles.statusOption,
                    form.status === status && {
                      backgroundColor: statusColor(status),
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusOptionText,
                      form.status === status && styles.selectedStatusText,
                    ]}
                  >
                    {status}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.label}>Interview Date (if any)</Text>
            <TextInput
              style={styles.input}
              placeholder="Example: 2026-12-20"
              value={form.interviewDate}
              onChangeText={value =>
                updateField('interviewDate', value)
              }
            />

            <Text style={styles.label}>Notes</Text>
            <TextInput
              style={[styles.input, styles.multiline]}
              placeholder="Add interview details, contact information or reminders..."
              value={form.notes}
              onChangeText={value => updateField('notes', value)}
              multiline
            />

            <Pressable style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>
                {editingId ? 'Update Application' : 'Save Application'}
              </Text>
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              onPress={() => setShowForm(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>
        )}

        <Text style={styles.sectionTitle}>Your Applications</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {['All', ...statuses].map(status => (
            <Pressable
              key={status}
              onPress={() => setFilter(status)}
              style={[
                styles.filterButton,
                filter === status && styles.activeFilter,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === status && styles.activeFilterText,
                ]}
              >
                {status}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {loading ? (
          <Text style={styles.emptyText}>Loading applications...</Text>
        ) : filtered.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyEmoji}>📋</Text>
            <Text style={styles.emptyTitle}>No applications yet</Text>
            <Text style={styles.emptyText}>
              Add your first job application to start tracking your career journey.
            </Text>
          </View>
        ) : (
          filtered.map(application => (
            <View key={application.id} style={styles.applicationCard}>
              <View style={styles.cardTop}>
                <View style={styles.cardInfo}>
                  <Text style={styles.jobTitle}>
                    {application.title}
                  </Text>
                  <Text style={styles.company}>
                    {application.company}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: statusColor(application.status) },
                  ]}
                >
                  <Text style={styles.statusBadgeText}>
                    {application.status}
                  </Text>
                </View>
              </View>

              {!!application.location && (
                <Text style={styles.detail}>
                  📍 {application.location}
                </Text>
              )}

              <Text style={styles.detail}>
                📅 Applied: {application.date || 'Not specified'}
              </Text>

              {!!application.interviewDate && (
                <Text style={styles.detail}>
                  🎤 Interview: {application.interviewDate}
                </Text>
              )}

              {!!application.notes && (
                <Text style={styles.notes}>
                  Notes: {application.notes}
                </Text>
              )}

              <Text style={styles.label}>Update Status</Text>

              <View style={styles.statusOptions}>
                {statuses.map(status => (
                  <Pressable
                    key={status}
                    onPress={() => changeStatus(application.id, status)}
                    style={[
                      styles.miniStatus,
                      application.status === status && {
                        backgroundColor: statusColor(status),
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.miniStatusText,
                        application.status === status &&
                          styles.selectedStatusText,
                      ]}
                    >
                      {status}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <View style={styles.actions}>
                <Pressable onPress={() => openEditForm(application)}>
                  <Text style={styles.editText}>✏️ Edit</Text>
                </Pressable>

                <Pressable
                  onPress={() => deleteApplication(application.id)}
                >
                  <Text style={styles.deleteText}>🗑 Delete</Text>
                </Pressable>
              </View>
            </View>
          ))
        )}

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
    paddingTop: 18,
    paddingBottom: 20,
  },
  back: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 9,
    color: '#1F2937',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 20,
    overflow: 'hidden',
  },
  smallTitle: {
    color: featureThemes.jobTracker.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  heading: {
    color: '#172554',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 8,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  stats: {
    flexDirection: 'row',
    backgroundColor: featureThemes.jobTracker.primary,
    marginHorizontal: 18,
    padding: 18,
    borderRadius: 16,
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#DDD6FE',
    fontSize: 11,
    marginTop: 4,
  },
  addButton: {
    backgroundColor: featureThemes.jobTracker.primary,
    margin: 18,
    padding: 16,
    borderRadius: 13,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    padding: 18,
    borderRadius: 18,
    marginBottom: 25,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#172554',
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#172554',
    marginTop: 16,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 13,
    fontSize: 14,
    color: '#172554',
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  statusOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 8,
  },
  statusOption: {
    padding: 9,
    borderRadius: 9,
    backgroundColor: '#F1F5F9',
  },
  statusOptionText: {
    color: '#475569',
    fontSize: 11,
    fontWeight: 'bold',
  },
  selectedStatusText: {
    color: '#FFFFFF',
  },
  saveButton: {
    backgroundColor: featureThemes.jobTracker.primary,
    padding: 15,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 22,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 13,
    alignItems: 'center',
  },
  cancelText: {
    color: '#64748B',
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#172554',
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginBottom: 12,
  },
  filters: {
    paddingHorizontal: 18,
    paddingBottom: 16,
    gap: 8,
  },
  filterButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  activeFilter: {
    backgroundColor: featureThemes.jobTracker.primary,
    borderColor: featureThemes.jobTracker.primary,
  },
  filterText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: 'bold',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  applicationCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginBottom: 14,
    padding: 17,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: featureThemes.jobTracker.soft,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  cardInfo: {
    flex: 1,
  },
  jobTitle: {
    color: '#172554',
    fontSize: 16,
    fontWeight: 'bold',
  },
  company: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 5,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 9,
  },
  statusBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  detail: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 12,
  },
  notes: {
    color: '#475569',
    fontSize: 12,
    marginTop: 12,
    lineHeight: 19,
  },
  miniStatus: {
    backgroundColor: '#F1F5F9',
    padding: 8,
    borderRadius: 8,
  },
  miniStatusText: {
    color: '#475569',
    fontSize: 10,
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 14,
  },
  editText: {
    color: featureThemes.jobTracker.primary,
    fontWeight: 'bold',
    fontSize: 13,
  },
  deleteText: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 13,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    padding: 25,
    borderRadius: 16,
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 35,
  },
  emptyTitle: {
    color: '#172554',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 10,
  },
  emptyText: {
    color: '#64748B',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
    marginHorizontal: 18,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 25,
    marginBottom: 25,
  },
});
