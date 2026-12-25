import { useRouter } from 'expo-router';
import { httpsCallable } from 'firebase/functions';
import { useState } from 'react';
import {
  ActivityIndicator, Alert, SafeAreaView, ScrollView, StyleSheet,
  Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import { assessmentCatalog } from '../lib/assessmentCatalog';
import { functions } from '../lib/firebase';

type Question = { id: string; prompt: string; options: string[] };
type ActiveAttempt = {
  attemptId: string; title: string; level: string; passMark: number;
  durationMinutes: number; questions: Question[];
};
type AssessmentResult = {
  score: number; correct: number; total: number; status: string;
  passMark: number; certificateId: string | null;
};

const startAssessment = httpsCallable<{ assessmentId: string }, ActiveAttempt>(
  functions, 'startSkillAssessment'
);
const submitAssessment = httpsCallable<
  { attemptId: string; answers: Record<string, number> }, AssessmentResult
>(functions, 'submitSkillAssessment');
const submitProject = httpsCallable<
  { projectId: string; title: string; description: string; repositoryUrl: string },
  { submissionId: string; status: string }
>(functions, 'submitSkillProject');

export default function SkillAssessmentsScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [startingAssessmentId, setStartingAssessmentId] = useState<string | null>(null);
  const [projectLoading, setProjectLoading] = useState(false);
  const [active, setActive] = useState<ActiveAttempt | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [projectFor, setProjectFor] = useState<string | null>(null);
  const [projectTitle, setProjectTitle] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [repositoryUrl, setRepositoryUrl] = useState('');

  const begin = async (assessmentId: string) => {
    setStartingAssessmentId(assessmentId);
    setResult(null);
    try {
      const response = await startAssessment({ assessmentId });
      setActive(response.data);
      setAnswers({});
    } catch (error: any) {
      Alert.alert('Unable to start assessment', error?.message || 'Please try again.');
    } finally {
      setStartingAssessmentId(null);
    }
  };

  const finish = async () => {
    if (!active) return;
    if (Object.keys(answers).length !== active.questions.length) {
      Alert.alert('Complete all questions', 'Please select an answer for every question.');
      return;
    }
    setLoading(true);
    try {
      const response = await submitAssessment({ attemptId: active.attemptId, answers });
      setResult(response.data);
      setActive(null);
    } catch (error: any) {
      Alert.alert('Submission failed', error?.message || 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const sendProject = async () => {
    if (!projectFor || !projectTitle.trim() || (!projectDescription.trim() && !repositoryUrl.trim())) {
      Alert.alert('Missing details', 'Add a project title and a description or repository link.');
      return;
    }
    setProjectLoading(true);
    try {
      await submitProject({
        projectId: projectFor, title: projectTitle.trim(),
        description: projectDescription.trim(), repositoryUrl: repositoryUrl.trim(),
      });
      Alert.alert('Project submitted', 'Your project is now waiting for review by the MY CAREER team.');
      setProjectFor(null);
      setProjectTitle('');
      setProjectDescription('');
      setRepositoryUrl('');
    } catch (error: any) {
      Alert.alert('Submission failed', error?.message || 'Please try again.');
    } finally {
      setProjectLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.eyebrow}>MY CAREER STUDENT</Text>
        <Text style={styles.heading}>Skill Assessments 🏅</Text>
        <Text style={styles.subtitle}>
          Test what you have learned, submit practical projects and earn certificates after passing.
        </Text>

        {result && (
          <View style={[styles.resultCard, result.status === 'passed' ? styles.passCard : styles.failCard]}>
            <Text style={styles.resultTitle}>{result.status === 'passed' ? '🎉 Assessment passed!' : 'Keep practising!'}</Text>
            <Text style={styles.score}>{result.score}%</Text>
            <Text style={styles.resultText}>
              {result.correct} of {result.total} correct • Passing score: {result.passMark}%
            </Text>
            {result.certificateId ? (
              <Text style={styles.certificateText}>Certificate ID: {result.certificateId}{'\n'}Your certificate has been recorded securely.</Text>
            ) : (
              <Text style={styles.resultText}>You can review the learning material and try again.</Text>
            )}
          </View>
        )}

        {active ? (
          <View style={styles.examCard}>
            <Text style={styles.cardTitle}>{active.title} • {active.level}</Text>
            <Text style={styles.examInfo}>{active.questions.length} questions • {active.durationMinutes} minutes • Pass: {active.passMark}%</Text>
            <Text style={styles.notice}>Your answers are graded securely on our server. Submit before the time limit expires.</Text>
            {active.questions.map((question, index) => (
              <View key={question.id} style={styles.questionBlock}>
                <Text style={styles.question}>{index + 1}. {question.prompt}</Text>
                {question.options.map((option, optionIndex) => {
                  const selected = answers[question.id] === optionIndex;
                  return (
                    <TouchableOpacity
                      key={optionIndex}
                      style={[styles.option, selected && styles.optionSelected]}
                      onPress={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))}
                    >
                      <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                        {String.fromCharCode(65 + optionIndex)}. {option}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={finish}
              disabled={loading}
            >
              {loading
                ? <ActivityIndicator color="#FFFFFF" />
                : <Text style={styles.primaryText}>Submit MCQ Examination</Text>}
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {assessmentCatalog.map((item) => (
              <View key={item.id} style={styles.courseCard}>
                <View style={styles.badge}><Text style={styles.badgeText}>{item.level} • {item.category}</Text></View>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
                <View style={styles.metaRow}>
                  <Text style={styles.meta}>{item.questionCount} questions</Text>
                  <Text style={styles.meta}>{item.durationMinutes} minutes</Text>
                  <Text style={styles.meta}>Pass {item.passMark}%</Text>
                </View>
                <View style={{ gap: 10 }}>
                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => begin(item.id)}
                    disabled={startingAssessmentId !== null || loading}
                  >
                    {startingAssessmentId === item.id
                      ? <ActivityIndicator color="#FFFFFF" />
                      : <Text style={styles.primaryText}>📝 MCQ Examination →</Text>}
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() =>
                      router.push({
                        pathname: '/coding-lab',
                        params: {
                          courseId: item.id,
                          projectTitle: item.projectTitle,
                          projectDescription: item.projectDescription,
                        },
                      } as never)
                    }
                  >
                    <Text style={styles.secondaryText}>💻 Major Project Examination →</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.projectBox}>
                  <Text style={styles.projectTitle}>💻 Practical project: {item.projectTitle}</Text>
                  <Text style={styles.description}>{item.projectDescription}</Text>
                  {projectFor === item.id ? (
                    <>
                      <TextInput style={styles.input} placeholder="Project title" value={projectTitle} onChangeText={setProjectTitle} />
                      <TextInput style={[styles.input, styles.multiline]} placeholder="Describe your project and what you built" value={projectDescription} onChangeText={setProjectDescription} multiline />
                      <TextInput style={styles.input} placeholder="GitHub/GitLab repository URL (optional)" value={repositoryUrl} onChangeText={setRepositoryUrl} autoCapitalize="none" keyboardType="url" />
                      <TouchableOpacity style={styles.primaryButton} onPress={sendProject} disabled={projectLoading}>
                        {projectLoading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryText}>Submit for review</Text>}
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => setProjectFor(null)} style={styles.cancelButton}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
                    </>
                  ) : (
                    <TouchableOpacity style={styles.secondaryButton} onPress={() => setProjectFor(item.id)}>
                      <Text style={styles.secondaryText}>Submit project →</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </>
        )}

        <View style={styles.securityBox}>
          <Text style={styles.securityTitle}>🔒 Secure certification</Text>
          <Text style={styles.description}>
            Official scores and certificates are created by trusted server functions. Project submissions are reviewed before approval. Certificate verification will be available through a unique certificate ID.
          </Text>
        </View>
        <Text style={styles.footer}>MY CAREER STUDENT • Built by ATSADALT</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F8FC' },
  content: { padding: 20, paddingBottom: 40 },
  back: { alignSelf: 'flex-start', paddingVertical: 9, paddingHorizontal: 14, borderRadius: 18, backgroundColor: '#E2E8F0', marginBottom: 20 },
  backText: { color: '#1E293B', fontWeight: '700' },
  eyebrow: { color: '#4F46E5', fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
  heading: { color: '#172554', fontSize: 28, fontWeight: '900', marginTop: 8 },
  subtitle: { color: '#64748B', fontSize: 14, lineHeight: 22, marginTop: 8, marginBottom: 20 },
  courseCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 18, marginBottom: 16, borderWidth: 1, borderColor: '#E5EAF3' },
  badge: { alignSelf: 'flex-start', backgroundColor: '#EEF2FF', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, marginBottom: 10 },
  badgeText: { color: '#4338CA', fontSize: 11, fontWeight: '800' },
  cardTitle: { color: '#172554', fontSize: 19, fontWeight: '800' },
  description: { color: '#64748B', fontSize: 13, lineHeight: 20, marginTop: 7 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 14, marginBottom: 14 },
  meta: { color: '#475569', fontSize: 11, fontWeight: '700' },
  primaryButton: { backgroundColor: '#4338CA', borderRadius: 11, padding: 14, alignItems: 'center', marginTop: 14 },
  primaryText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
  projectBox: { marginTop: 18, padding: 14, borderRadius: 13, backgroundColor: '#F8FAFC' },
  projectTitle: { color: '#172554', fontSize: 14, fontWeight: '800' },
  secondaryButton: { borderRadius: 10, padding: 12, backgroundColor: '#E0E7FF', alignItems: 'center', marginTop: 12 },
  secondaryText: { color: '#4338CA', fontWeight: '800' },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 12, marginTop: 10, color: '#0F172A' },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  cancelButton: { alignItems: 'center', padding: 10 },
  cancelText: { color: '#64748B', fontWeight: '700' },
  examCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 18, borderWidth: 1, borderColor: '#E5EAF3' },
  examInfo: { color: '#64748B', fontSize: 12, marginTop: 8 },
  notice: { color: '#92400E', backgroundColor: '#FEF3C7', borderRadius: 10, padding: 11, fontSize: 12, lineHeight: 18, marginTop: 14 },
  questionBlock: { marginTop: 22 },
  question: { color: '#172554', fontWeight: '800', fontSize: 15, lineHeight: 22, marginBottom: 10 },
  option: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 12, marginTop: 7 },
  optionSelected: { backgroundColor: '#EEF2FF', borderColor: '#4F46E5' },
  optionText: { color: '#334155', fontSize: 13 },
  optionTextSelected: { color: '#3730A3', fontWeight: '800' },
  resultCard: { padding: 18, borderRadius: 16, marginBottom: 16 },
  passCard: { backgroundColor: '#DCFCE7' },
  failCard: { backgroundColor: '#FEF3C7' },
  resultTitle: { color: '#14532D', fontSize: 18, fontWeight: '900' },
  score: { color: '#14532D', fontSize: 36, fontWeight: '900', marginTop: 8 },
  resultText: { color: '#334155', fontSize: 13, marginTop: 6, lineHeight: 20 },
  certificateText: { color: '#14532D', fontSize: 12, fontWeight: '700', marginTop: 10, lineHeight: 19 },
  securityBox: { backgroundColor: '#EFF6FF', borderRadius: 15, padding: 16, marginTop: 6 },
  securityTitle: { color: '#1E40AF', fontWeight: '900', fontSize: 14 },
  footer: { textAlign: 'center', color: '#94A3B8', fontSize: 11, marginTop: 25 },
});
