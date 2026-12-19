import { useMemo, useState } from 'react';
import {
  Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import { useRouter } from 'expo-router';

type Language = 'Python' | 'Java' | 'C' | 'C++' | 'JavaScript';
type Challenge = { id: string; title: string; level: string; language: Language; prompt: string; starter: string; };
const challenges: Challenge[] = [
  { id: 'py-sum', title: 'Add Two Numbers', level: 'Beginner', language: 'Python', prompt: 'Read two integers and print their sum.', starter: 'a = int(input())\nb = int(input())\n\n# Write your solution below\n' },
  { id: 'java-sum', title: 'Add Two Numbers', level: 'Beginner', language: 'Java', prompt: 'Read two integers and print their sum.', starter: 'import java.util.Scanner;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    // Write your solution below\n  }\n}\n' },
  { id: 'c-sum', title: 'Add Two Numbers', level: 'Beginner', language: 'C', prompt: 'Read two integers and print their sum.', starter: '#include <stdio.h>\n\nint main(void) {\n  // Read two integers and print their sum\n  return 0;\n}\n' },
  { id: 'cpp-sum', title: 'Add Two Numbers', level: 'Beginner', language: 'C++', prompt: 'Read two integers and print their sum.', starter: '#include <iostream>\nusing namespace std;\n\nint main() {\n  // Read two integers and print their sum\n  return 0;\n}\n' },
  { id: 'js-sum', title: 'Add Two Numbers', level: 'Beginner', language: 'JavaScript', prompt: 'Read two numbers from standard input and print their sum.', starter: 'const fs = require("fs");\nconst values = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);\n// Write your solution below\n' },
];

export default function CodingLabScreen() {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>('Python');
  const [selectedId, setSelectedId] = useState('py-sum');
  const selected = useMemo(() => challenges.find((item) => item.id === selectedId) ?? challenges[0], [selectedId]);
  const [code, setCode] = useState(selected.starter);
  const [stdin, setStdin] = useState('12 30');
  const [draftSaved, setDraftSaved] = useState(false);

  const chooseLanguage = (next: Language) => {
    const challenge = challenges.find((item) => item.language === next)!;
    setLanguage(next);
    setSelectedId(challenge.id);
    setCode(challenge.starter);
    setDraftSaved(false);
  };

  return (
    <ScrollView style={styles.safe} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <TouchableOpacity onPress={() => router.back()} style={styles.back}><Text style={styles.backText}>← Back</Text></TouchableOpacity>
      <Text style={styles.eyebrow}>MY CAREER STUDENT</Text>
      <Text style={styles.heading}>Coding Lab ⌨️</Text>
      <Text style={styles.subheading}>Practise real programming problems in five languages.</Text>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>Your coding journey starts here</Text>
        <Text style={styles.infoText}>Choose a language, read the challenge and write your own solution. Secure code execution and automatic test-case grading are the next integration stage.</Text>
      </View>

      <Text style={styles.sectionTitle}>Choose a language</Text>
      <View style={styles.languageRow}>
        {(['Python', 'Java', 'C', 'C++', 'JavaScript'] as Language[]).map((item) => (
          <TouchableOpacity key={item} onPress={() => chooseLanguage(item)} style={[styles.languageChip, language === item && styles.languageActive]}>
            <Text style={[styles.languageText, language === item && styles.languageTextActive]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.challengeCard}>
        <View style={styles.tag}><Text style={styles.tagText}>BEGINNER • {language.toUpperCase()}</Text></View>
        <Text style={styles.challengeTitle}>{selected.title}</Text>
        <Text style={styles.body}>{selected.prompt}</Text>
        <Text style={styles.label}>Input example</Text>
        <Text style={styles.sample}>12 30</Text>
        <Text style={styles.label}>Expected output</Text>
        <Text style={styles.sample}>42</Text>
      </View>

      <View style={styles.editorCard}>
        <View style={styles.editorHeader}><Text style={styles.editorTitle}>Code editor · {language}</Text><Text style={styles.editorHint}>Your solution</Text></View>
        <TextInput
          value={code}
          onChangeText={(value) => { setCode(value); setDraftSaved(false); }}
          multiline
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect={false}
          textAlignVertical="top"
          style={styles.editor}
          placeholder="Write your code here..."
          placeholderTextColor="#94A3B8"
        />
        <Text style={styles.label}>Custom input (stdin)</Text>
        <TextInput value={stdin} onChangeText={setStdin} style={styles.stdin} placeholder="Enter program input" autoCapitalize="none" />
        <TouchableOpacity style={styles.saveButton} onPress={() => { setDraftSaved(true); Alert.alert('Draft saved', 'Your code is kept in this screen while it remains open. Cloud draft saving will be added in a later update.'); }}>
          <Text style={styles.saveText}>{draftSaved ? 'Draft ready ✓' : 'Save draft'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.runButton} onPress={() => Alert.alert('Code runner not connected yet', 'Your code editor is ready, but we will only enable Run and Submit after the secure sandbox and hidden test-case service are connected. This prevents unsafe code execution in the browser or Firebase client.')}>
          <Text style={styles.runText}>▶  Run code (coming next)</Text>
        </TouchableOpacity>
        <Text style={styles.securityNote}>🔒 Student code must run in an isolated server-side sandbox. Never execute submitted code directly in the website or Firebase client.</Text>
      </View>

      <View style={styles.roadmap}>
        <Text style={styles.sectionTitle}>Certification path</Text>
        {['1. Solve coding challenges', '2. Pass hidden test cases', '3. Complete a major project', '4. Earn a verified certificate'].map((item) => <Text key={item} style={styles.roadmapItem}>{item}</Text>)}
        <Text style={styles.body}>Beginner: 60% • Intermediate: 70% • Advanced: 80%</Text>
      </View>
      <Text style={styles.footer}>MY CAREER STUDENT • Built by ATSADALT</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F7FC' },
  content: { padding: 20, paddingBottom: 42 },
  back: { alignSelf: 'flex-start', paddingVertical: 9, paddingHorizontal: 14, borderRadius: 18, backgroundColor: '#E2E8F0', marginBottom: 20 },
  backText: { color: '#1E293B', fontWeight: '700' },
  eyebrow: { color: '#4F46E5', fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
  heading: { color: '#172554', fontSize: 29, fontWeight: '900', marginTop: 8 },
  subheading: { color: '#64748B', fontSize: 14, lineHeight: 22, marginTop: 8, marginBottom: 20 },
  info: { backgroundColor: '#EEF2FF', padding: 16, borderRadius: 15, marginBottom: 22 },
  infoTitle: { color: '#312E81', fontSize: 16, fontWeight: '900' },
  infoText: { color: '#4338CA', fontSize: 13, lineHeight: 20, marginTop: 7 },
  sectionTitle: { color: '#172554', fontSize: 18, fontWeight: '900', marginBottom: 12 },
  languageRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  languageChip: { paddingVertical: 10, paddingHorizontal: 13, borderRadius: 20, backgroundColor: '#E2E8F0' },
  languageActive: { backgroundColor: '#4338CA' },
  languageText: { color: '#334155', fontSize: 12, fontWeight: '800' },
  languageTextActive: { color: '#FFFFFF' },
  challengeCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 17, marginBottom: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  tag: { alignSelf: 'flex-start', backgroundColor: '#EEF2FF', borderRadius: 15, paddingVertical: 5, paddingHorizontal: 9 },
  tagText: { color: '#4338CA', fontSize: 10, fontWeight: '900' },
  challengeTitle: { color: '#172554', fontSize: 20, fontWeight: '900', marginTop: 12 },
  body: { color: '#64748B', fontSize: 13, lineHeight: 20, marginTop: 8 },
  label: { color: '#475569', fontSize: 12, fontWeight: '800', marginTop: 14, marginBottom: 6 },
  sample: { backgroundColor: '#F1F5F9', color: '#0F172A', padding: 11, borderRadius: 8, fontFamily: 'monospace' },
  editorCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 15, borderWidth: 1, borderColor: '#CBD5E1' },
  editorHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  editorTitle: { color: '#172554', fontSize: 15, fontWeight: '900' },
  editorHint: { color: '#64748B', fontSize: 11 },
  editor: { minHeight: 250, backgroundColor: '#0F172A', color: '#E2E8F0', padding: 14, borderRadius: 10, fontFamily: 'monospace', fontSize: 13, lineHeight: 20 },
  stdin: { backgroundColor: '#F8FAFC', color: '#0F172A', padding: 12, borderRadius: 9, borderWidth: 1, borderColor: '#CBD5E1' },
  saveButton: { backgroundColor: '#E0E7FF', padding: 13, borderRadius: 10, alignItems: 'center', marginTop: 13 },
  saveText: { color: '#3730A3', fontWeight: '900' },
  runButton: { backgroundColor: '#4338CA', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  runText: { color: '#FFFFFF', fontWeight: '900' },
  securityNote: { color: '#92400E', backgroundColor: '#FEF3C7', padding: 11, borderRadius: 9, fontSize: 11, lineHeight: 17, marginTop: 12 },
  roadmap: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 17, marginTop: 18, borderWidth: 1, borderColor: '#E2E8F0' },
  roadmapItem: { color: '#334155', fontSize: 13, fontWeight: '700', paddingVertical: 7 },
  footer: { color: '#94A3B8', textAlign: 'center', fontSize: 11, marginTop: 25 },
});
