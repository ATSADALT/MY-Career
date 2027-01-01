
import * as DocumentPicker from 'expo-document-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { getIdToken, getIdTokenResult } from 'firebase/auth';
import {
  addDoc,
  collection,
  getDocs,
  serverTimestamp
} from 'firebase/firestore';
import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytes,
} from 'firebase/storage';
import { useCallback, useEffect, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { auth, db } from '../lib/firebase';

type ResourceType =
  | 'Previous-year paper'
  | 'Exam pattern'
  | 'Textbook / topics';

type Resource = {
  id: string;
  title: string;
  fileName: string;
  branch: string;
  semester: string;
  subject: string;
  type: ResourceType;
  scope: 'shared' | 'personal';
  year?: string;
  downloadURL: string;
  ownerUid?: string;
};

const BRANCHES = [
  'Civil Engineering',
  'Computer Science (CSE)',
  'Information Technology (IT)',
  'Electronics & Communication (ECE)',
  'Electrical & Electronics (EEE)',
  'Mechanical Engineering',
  'AI & Machine Learning',
  'AI & Data Science',
  'Chemical Engineering',
  'Other',
];

const SEMESTERS = [
  '1-1',
  '1-2',
  '2-1',
  '2-2',
  '3-1',
  '3-2',
  '4-1',
  '4-2',
];

const TYPES: ResourceType[] = [
  'Previous-year paper',
  'Exam pattern',
  'Textbook / topics',
];

export default function ExamPreparationScreen() {
  const params = useLocalSearchParams<{
    branch?: string;
    branchName?: string;
    semester?: string;
    subject?: string;
    resourceType?: string;
  }>();

  const routeBranchCode = String(params.branch || '').toLowerCase();
  const routeBranchName = String(params.branchName || '');
  const routeSemester = String(params.semester || '');
  const routeSubject = String(params.subject || '');
  const routeResourceType = String(params.resourceType || '');

  const branchAliases: Record<string, string> = {
    civil: 'Civil Engineering',
    mech: 'Mechanical Engineering',
    mechanical: 'Mechanical Engineering',
    eee: 'Electrical & Electronics (EEE)',
    ece: 'Electronics & Communication (ECE)',
    cse: 'Computer Science (CSE)',
    it: 'Information Technology (IT)',
  };

  const resolvedRouteBranch =
    branchAliases[routeBranchCode] ||
    BRANCHES.find(
      item => item.toLowerCase() === routeBranchName.toLowerCase()
    ) ||
    BRANCHES.find(
      item => item.toLowerCase().includes(routeBranchName.toLowerCase())
    ) ||
    (routeBranchName.toLowerCase().includes('civil')
      ? 'Civil Engineering'
      : '') ||
    (routeBranchName.toLowerCase().includes('mechanical')
      ? 'Mechanical Engineering'
      : '') ||
    (routeBranchName.toLowerCase().includes('electrical')
      ? 'Electrical & Electronics (EEE)'
      : '') ||
    (routeBranchName.toLowerCase().includes('electronics')
      ? 'Electronics & Communication (ECE)'
      : '');

  const isPreviousPaperFlow =
    routeResourceType.toLowerCase().includes('previous');

  const isTechnicalSubjectFlow =
    Boolean(routeSemester && routeSubject && routeBranchCode);

  const [branch, setBranch] = useState(
    resolvedRouteBranch || BRANCHES[0]
  );

  const [semester, setSemester] = useState(
    SEMESTERS.includes(routeSemester) ? routeSemester : '1-1'
  );

  const [subject, setSubject] = useState(routeSubject);

  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');

  const [type, setType] = useState<ResourceType>(
    isPreviousPaperFlow ? 'Previous-year paper' : 'Textbook / topics'
  );

  const [scope, setScope] = useState<'personal' | 'shared'>('personal');

  const [isAdmin, setIsAdmin] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  const [resources, setResources] = useState<Resource[]>([]);
  const [filter, setFilter] = useState<'All' | ResourceType>(
    isTechnicalSubjectFlow
      ? isPreviousPaperFlow
        ? 'Previous-year paper'
        : 'Textbook / topics'
      : 'All'
  );

  const [selectedResourceId, setSelectedResourceId] = useState('');

  const [aiAction, setAiAction] = useState<
    'analyze-paper' |
    'simplify-topics' |
    'important-questions' |
    'model-paper'
  >('analyze-paper');

  const [aiBusy, setAiBusy] = useState(false);
  const [aiResult, setAiResult] = useState('');
  const [loadError, setLoadError] = useState('');

  // Keep route information synchronized.
  useEffect(() => {
    if (resolvedRouteBranch) {
      setBranch(resolvedRouteBranch);
    }

    if (SEMESTERS.includes(routeSemester)) {
      setSemester(routeSemester);
    }

    if (routeSubject) {
      setSubject(routeSubject);
    }

    if (routeResourceType === 'Textbook / topics') {
      setType('Textbook / topics');
      setFilter('Textbook / topics');
    }

    if (routeResourceType === 'Previous-year paper') {
      setType('Previous-year paper');
      setFilter('Previous-year paper');
    }
  }, [
    resolvedRouteBranch,
    routeSemester,
    routeSubject,
    routeResourceType,
  ]);

  // Load matching study resources from Firebase.
  const loadResources = useCallback(async () => {
    const user = auth.currentUser;

    setLoading(true);
    setLoadError('');

    if (!user || !user.emailVerified) {
      setResources([]);
      setLoadError('Please sign in using your verified email to access study materials.');
      setLoading(false);
      return;
    }

    try {
      const results = await Promise.allSettled([
        getDocs(collection(db, 'examResources')),
        getDocs(
          collection(db, 'users', user.uid, 'examResources')
        ),
      ]);

      const sharedResult = results[0];
      const personalResult = results[1];

      const shared: Resource[] =
        sharedResult.status === 'fulfilled'
          ? sharedResult.value.docs.map(d => ({
              id: d.id,
              ...d.data(),
              scope: 'shared' as const,
            } as Resource))
          : [];

      const personal: Resource[] =
        personalResult.status === 'fulfilled'
          ? personalResult.value.docs.map(d => ({
              id: d.id,
              ...d.data(),
              scope: 'personal' as const,
            } as Resource))
          : [];

      if (
        sharedResult.status === 'rejected' &&
        personalResult.status === 'rejected'
      ) {
        throw sharedResult.reason;
      }

      if (
        sharedResult.status === 'rejected' ||
        personalResult.status === 'rejected'
      ) {
        setLoadError(
          'Some resources could not be loaded. Check your Firestore permissions.'
        );
      }

      const matchingResources = [...personal, ...shared].filter(item => {
        const branchMatches =
          item.branch?.trim().toLowerCase() ===
            branch.trim().toLowerCase() ||
          item.branch?.trim().toLowerCase() === 'all branches';

        if (!branchMatches) return false;

        // When opened from the technical subject flow,
        // match the exact semester and subject.
        if (isTechnicalSubjectFlow) {
          const semesterMatches = item.semester === semester;

          const subjectMatches =
            item.subject?.trim().toLowerCase() ===
            subject.trim().toLowerCase();

          if (!semesterMatches || !subjectMatches) {
            return false;
          }

          if (isPreviousPaperFlow) {
            return item.type === 'Previous-year paper';
          }

          return item.type === 'Textbook / topics';
        }

        return true;
      });

      setResources(matchingResources);
    } catch (error: any) {
      console.error('Exam resource loading failed:', error);

      setLoadError(
        error?.code
          ? `Firebase error: ${error.code}. ${error.message || ''}`
          : error?.message || 'Unable to load study materials.'
      );

      setResources([]);
    } finally {
      setLoading(false);
    }
  }, [
    branch,
    semester,
    subject,
    isTechnicalSubjectFlow,
    isPreviousPaperFlow,
  ]);

  // Check administrator permissions.
  useEffect(() => {
    let active = true;

    const checkUser = async () => {
      try {
        const user = auth.currentUser;

        if (user) {
          const token = await getIdTokenResult(user, true);

          if (active) {
            setIsAdmin(token.claims.admin === true);
          }
        }
      } catch (error) {
        console.warn('Could not read account role:', error);
      }
    };

    checkUser();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    loadResources();
  }, [loadResources]);

  // Upload a PDF to Firebase Storage and save its details in Firestore.
  const choosePdf = async () => {
    const user = auth.currentUser;

    if (!user || !user.emailVerified) {
      Alert.alert(
        'Sign in required',
        'Please sign in with a verified email.'
      );
      return;
    }

    if (!subject.trim() || !title.trim()) {
      Alert.alert(
        'Missing details',
        'Enter the subject and document title first.'
      );
      return;
    }

    if (
      isTechnicalSubjectFlow &&
      (!routeBranchCode || !routeSemester || !routeSubject)
    ) {
      Alert.alert(
        'Missing subject details',
        'Please open this page from the Technical Branches section.'
      );
      return;
    }

    if (scope === 'shared' && !isAdmin) {
      Alert.alert(
        'Admin access required',
        'Only an administrator can publish shared resources.'
      );
      return;
    }

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled || !result.assets?.[0]) {
        return;
      }

      const file = result.assets[0];

      if (file.size && file.size > 20 * 1024 * 1024) {
        Alert.alert(
          'File too large',
          'Please choose a PDF smaller than 20 MB.'
        );
        return;
      }

      setUploading(true);

      const storage = getStorage();

      const resourceId =
        `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

      const safeName = file.name
        .replace(/[^a-zA-Z0-9._-]/g, '_')
        .slice(-100);

      const storagePath =
        scope === 'shared'
          ? `exam-prep/shared/${branch}/${semester}/${resourceId}-${safeName}`
          : `exam-prep/personal/${user.uid}/${resourceId}-${safeName}`;

      const response = await fetch(file.uri);
      const blob = await response.blob();

      const fileRef = ref(storage, storagePath);

      await uploadBytes(fileRef, blob, {
        contentType: 'application/pdf',
      });

      const downloadURL = await getDownloadURL(fileRef);

      const data = {
        title: title.trim(),
        fileName: file.name,
        branch,
        semester,
        subject: subject.trim(),
        type,
        scope,
        year: year.trim() || null,
        downloadURL,
        storagePath,
        ownerUid: user.uid,
        createdAt: serverTimestamp(),
      };

      if (scope === 'shared') {
        await addDoc(collection(db, 'examResources'), data);
      } else {
        await addDoc(
          collection(db, 'users', user.uid, 'examResources'),
          data
        );
      }

      setTitle('');
      setYear('');

      Alert.alert(
        'Uploaded',
        scope === 'shared'
          ? 'Your resource is now in the shared library.'
          : 'Your personal resource has been saved.'
      );

      await loadResources();
    } catch (error: any) {
      console.error('PDF upload failed:', error);

      Alert.alert(
        'Upload failed',
        error?.message ||
          'Check Firebase Storage setup and try again.'
      );
    } finally {
      setUploading(false);
    }
  };

  // Open the AI study tool using the selected PDF.
  const runAiStudyTool = async () => {
    const user = auth.currentUser;

    const selected = resources.find(
      item => item.id === selectedResourceId
    );

    if (!user || !user.emailVerified) {
      Alert.alert(
        'Sign in required',
        'Please sign in with a verified email.'
      );
      return;
    }

    if (!selected) {
      Alert.alert(
        'Choose a PDF',
        'Select a document from your study material library first.'
      );
      return;
    }

    if (!subject.trim()) {
      Alert.alert(
        'Subject required',
        'Enter the subject name first.'
      );
      return;
    }

    try {
      setAiBusy(true);
      setAiResult('');

      const token = await getIdToken(user);

      const response = await fetch(
        '/.netlify/functions/analyze-exam',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token,
          },
          body: JSON.stringify({
            resourceId: selected.id,
            scope: selected.scope,
            action: aiAction,
            branch,
            semester: selected.semester,
            subject: selected.subject || subject.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'AI analysis failed.');
      }

      setAiResult(data.result || 'No result was returned.');
    } catch (error: any) {
      Alert.alert(
        'AI study tool',
        error?.message ||
          'Could not analyze this document. Check your API configuration.'
      );
    } finally {
      setAiBusy(false);
    }
  };

  const visible = resources.filter(item => {
    if (filter !== 'All' && item.type !== filter) {
      return false;
    }

    return true;
  });

  const openPdf = async (url: string) => {
    if (!url) {
      Alert.alert('PDF unavailable', 'This resource has no download link.');
      return;
    }

    try {
      const { Linking } = await import('react-native');
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert('Unable to open PDF', 'Please try again.');
    }
  };

  const pageTitle = isPreviousPaperFlow
    ? 'Previous Question Papers'
    : isTechnicalSubjectFlow
      ? 'Textbooks & Important Topics'
      : 'AI Exam Preparation Hub';

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      <TouchableOpacity
        style={styles.back}
        onPress={() =>
          router.canGoBack()
            ? router.back()
            : router.replace('/')
        }
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.brand}>MY CAREER • LEARNING</Text>

      <Text style={styles.heading}>{pageTitle}</Text>

      <Text style={styles.subheading}>
        {isTechnicalSubjectFlow
          ? 'Explore study materials for your selected subject.'
          : 'Organise previous papers, exam patterns and textbook material in one place.'}
      </Text>

      {/* Selected subject details */}
      <View style={styles.subjectHeader}>
        <Text style={styles.subjectHeaderLabel}>YOUR SELECTED SUBJECT</Text>

        <Text style={styles.subjectName}>{subject}</Text>

        <Text style={styles.subjectDetails}>
          {branch} • Semester {semester}
        </Text>
      </View>

      {/* Subject selection is only shown when opening the general hub */}
      {!isTechnicalSubjectFlow && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>1. Choose your subject</Text>

          <Text style={styles.label}>Engineering branch</Text>

          <View style={styles.chips}>
            {BRANCHES.map(item => (
              <TouchableOpacity
                key={item}
                onPress={() => setBranch(item)}
                style={[
                  styles.chip,
                  branch === item && styles.chipActive,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    branch === item && styles.chipTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Semester</Text>

          <View style={styles.chips}>
            {SEMESTERS.map(item => (
              <TouchableOpacity
                key={item}
                onPress={() => setSemester(item)}
                style={[
                  styles.chip,
                  semester === item && styles.chipActive,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    semester === item && styles.chipTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Subject name</Text>

          <TextInput
            value={subject}
            onChangeText={setSubject}
            placeholder="e.g. Strength of Materials"
            style={styles.input}
          />
        </View>
      )}

      {/* Study material upload */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          {isTechnicalSubjectFlow
            ? 'Add Study Material'
            : '2. Upload Study Material (PDF)'}
        </Text>

        <Text style={styles.label}>Document type</Text>

        {isTechnicalSubjectFlow ? (
          <Text style={styles.readOnlyValue}>
            {type}
          </Text>
        ) : (
          <View style={styles.chips}>
            {TYPES.map(item => (
              <TouchableOpacity
                key={item}
                onPress={() => setType(item)}
                style={[
                  styles.chip,
                  type === item && styles.chipActive,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    type === item && styles.chipTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <Text style={styles.label}>Document title</Text>

        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Enter PDF title"
          style={styles.input}
        />

        {type === 'Previous-year paper' && (
          <>
            <Text style={styles.label}>Exam year (optional)</Text>

            <TextInput
              value={year}
              onChangeText={setYear}
              placeholder="e.g. 2025"
              keyboardType="numeric"
              style={styles.input}
            />
          </>
        )}

        <Text style={styles.label}>Who can access it?</Text>

        <View style={styles.chips}>
          <TouchableOpacity
            onPress={() => setScope('personal')}
            style={[
              styles.chip,
              scope === 'personal' && styles.chipActive,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                scope === 'personal' && styles.chipTextActive,
              ]}
            >
              Only me
            </Text>
          </TouchableOpacity>

          {isAdmin && (
            <TouchableOpacity
              onPress={() => setScope('shared')}
              style={[
                styles.chip,
                scope === 'shared' && styles.chipActive,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  scope === 'shared' && styles.chipTextActive,
                ]}
              >
                Share with students
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {!isAdmin && (
          <Text style={styles.hint}>
            Your uploaded PDFs will be saved in your personal library.
            Shared resources are published by MY CAREER administrators.
          </Text>
        )}

        <TouchableOpacity
          disabled={uploading}
          style={[
            styles.primaryButton,
            uploading && styles.disabled,
          ]}
          onPress={choosePdf}
        >
          {uploading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.primaryText}>
              ＋ Choose PDF and Upload
            </Text>
          )}
        </TouchableOpacity>

        <Text style={styles.hint}>
          PDF only • Maximum 20 MB per file
        </Text>
      </View>

      {/* Matching subject resources */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          {isTechnicalSubjectFlow
            ? 'Study Materials for This Subject'
            : '3. Study Material Library'}
        </Text>

        {!isTechnicalSubjectFlow && (
          <View style={styles.chips}>
            {(['All', ...TYPES] as const).map(item => (
              <TouchableOpacity
                key={item}
                onPress={() => setFilter(item)}
                style={[
                  styles.chip,
                  filter === item && styles.chipActive,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    filter === item && styles.chipTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {loading ? (
          <ActivityIndicator style={{ margin: 20 }} />
        ) : visible.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>
              {isPreviousPaperFlow ? '📄' : '📚'}
            </Text>

            <Text style={styles.emptyTitle}>
              No materials available yet
            </Text>

            <Text style={styles.empty}>
              {isTechnicalSubjectFlow
                ? `No ${isPreviousPaperFlow ? 'previous-year papers' : 'textbooks or notes'} have been uploaded for ${subject}, Semester ${semester}, yet.`
                : 'No documents are available for the selected branch and subject yet.'}
            </Text>

            <Text style={styles.hint}>
              Check again after the administrator uploads the relevant PDFs.
            </Text>
          </View>
        ) : (
          visible.map(item => (
            <TouchableOpacity
              key={item.id}
              onPress={() => setSelectedResourceId(item.id)}
              style={[
                styles.resource,
                selectedResourceId === item.id &&
                  styles.resourceSelected,
              ]}
            >
              <Text style={styles.resourceType}>
                {item.type} • {item.scope.toUpperCase()}
              </Text>

              <Text style={styles.resourceTitle}>
                {item.title}
              </Text>

              <Text style={styles.resourceMeta}>
                {item.subject} • Semester {item.semester}
                {item.year ? ` • ${item.year}` : ''}
              </Text>

              <TouchableOpacity
                onPress={() => openPdf(item.downloadURL)}
              >
                <Text style={styles.openLink}>
                  Open PDF ↗
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        )}

        {loadError ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorTitle}>
              Resource loading issue
            </Text>
            <Text style={styles.errorText}>
              {loadError}
            </Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={loadResources}
            >
              <Text style={styles.retryText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      {/* AI study tools */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          4. AI Study Tools
        </Text>

        <Text style={styles.hint}>
          Select a PDF from the library above, then choose what you want
          the AI to do. AI-generated practice questions are not guaranteed
          exam predictions.
        </Text>

        <View style={styles.chips}>
          {([
            ['analyze-paper', 'Analyze paper'],
            ['simplify-topics', 'Simple explanations'],
            ['important-questions', 'Important questions'],
            ['model-paper', 'Create model paper'],
          ] as const).map(([value, label]) => (
            <TouchableOpacity
              key={value}
              onPress={() => setAiAction(value)}
              style={[
                styles.chip,
                aiAction === value && styles.chipActive,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  aiAction === value && styles.chipTextActive,
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.hint}>
          {selectedResourceId
            ? 'A PDF is selected from your library.'
            : 'No PDF selected yet. Tap a document in the library first.'}
        </Text>

        <TouchableOpacity
          disabled={aiBusy || !selectedResourceId}
          style={[
            styles.primaryButton,
            (aiBusy || !selectedResourceId) && styles.disabled,
          ]}
          onPress={runAiStudyTool}
        >
          {aiBusy ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.primaryText}>
              ✨ Generate Study Material
            </Text>
          )}
        </TouchableOpacity>

        {aiResult ? (
          <View style={styles.aiResult}>
            <Text selectable style={styles.aiResultText}>
              {aiResult}
            </Text>
          </View>
        ) : null}

        <Text style={styles.hint}>
          AI processing requires the configured analysis API and
          environment variables.
        </Text>
      </View>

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
    padding: 18,
    paddingBottom: 40,
  },
  back: {
    alignSelf: 'flex-start',
    backgroundColor: '#E2E8F0',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 11,
    marginBottom: 18,
  },
  backText: {
    color: '#1E293B',
    fontWeight: '700',
  },
  brand: {
    textAlign: 'center',
    color: '#4F46E5',
    fontWeight: '900',
    letterSpacing: 1,
  },
  heading: {
    fontSize: 26,
    fontWeight: '900',
    color: '#172554',
    textAlign: 'center',
    marginTop: 10,
  },
  subheading: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 18,
  },
  subjectHeader: {
    backgroundColor: '#EEF2FF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#C7D2FE',
    padding: 18,
    marginBottom: 15,
    alignItems: 'center',
  },
  subjectHeaderLabel: {
    fontSize: 10,
    fontWeight: '900',
    color: '#6366F1',
    letterSpacing: 1,
  },
  subjectName: {
    fontSize: 22,
    fontWeight: '900',
    color: '#172554',
    textAlign: 'center',
    marginTop: 7,
  },
  subjectDetails: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 7,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#172554',
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    marginTop: 12,
    marginBottom: 7,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  chip: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 11,
    backgroundColor: '#FFFFFF',
  },
  chipActive: {
    backgroundColor: '#E0E7FF',
    borderColor: '#4F46E5',
  },
  chipText: {
    fontSize: 12,
    color: '#475569',
  },
  chipTextActive: {
    color: '#3730A3',
    fontWeight: '800',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 12,
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
    marginTop: 3,
  },
  readOnlyValue: {
    borderWidth: 1,
    borderColor: '#C7D2FE',
    borderRadius: 10,
    padding: 12,
    color: '#3730A3',
    backgroundColor: '#EEF2FF',
    fontWeight: '700',
  },
  primaryButton: {
    backgroundColor: '#4F46E5',
    padding: 14,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 17,
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  disabled: {
    opacity: 0.6,
  },
  hint: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
    marginTop: 9,
  },
  emptyBox: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    marginTop: 12,
  },
  emptyIcon: {
    fontSize: 35,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172554',
    textAlign: 'center',
  },
  empty: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 20,
    paddingVertical: 10,
    textAlign: 'center',
  },
  errorBox: {
    marginTop: 15,
    padding: 13,
    borderRadius: 10,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  errorTitle: {
    fontWeight: '800',
    color: '#991B1B',
  },
  errorText: {
    fontSize: 12,
    color: '#7F1D1D',
    marginTop: 6,
    lineHeight: 18,
  },
  retryButton: {
    alignSelf: 'flex-start',
    marginTop: 12,
    backgroundColor: '#991B1B',
    paddingVertical: 8,
    paddingHorizontal: 13,
    borderRadius: 8,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  resource: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 13,
  },
  resourceSelected: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  resourceType: {
    fontSize: 10,
    color: '#4F46E5',
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  resourceTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#172554',
    marginTop: 5,
  },
  resourceMeta: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  openLink: {
    fontSize: 13,
    color: '#4338CA',
    fontWeight: '800',
    marginTop: 8,
  },
  aiResult: {
    marginTop: 14,
    padding: 13,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  aiResultText: {
    color: '#1E293B',
    fontSize: 13,
    lineHeight: 21,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 10,
  },
});
