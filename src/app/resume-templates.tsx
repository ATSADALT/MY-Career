
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const resumeTypes = [
  { id: 'Chronological', description: 'Arrange education and experience by date.' },
  { id: 'Skills-Based', description: 'Highlight skills and academic projects.' },
  { id: 'Combination', description: 'Combine skills, education and experience.' },
  { id: 'Academic', description: 'Focus on education and achievements.' },
];

const designs = [
  { id: 'Minimal White', description: 'Simple, clean and elegant', color: '#475569' },
  { id: 'Classic Blue', description: 'Elegant two-column professional design', color: '#2875A8' },
  { id: 'Premium Navy Gold', description: 'Premium corporate design with gold accents', color: '#172A43' },
  { id: 'Creative Green', description: 'Fresh and modern design', color: '#16845B' },
  { id: 'Modern Grey', description: 'Contemporary grey professional layout', color: '#475569' },
  { id: 'Academic', description: 'Traditional academic CV layout', color: '#713B83' },
];

function MiniResume({ design }: { design: string }) {
  const selected = designs.find(item => item.id === design)!;

  return (
    <View style={styles.paper}>
      {design === 'Premium Navy Gold' ? (
        <>
          <View style={styles.goldHeader}>
            <Text style={styles.goldName}>YOUR NAME</Text>
            <Text style={styles.goldSubtitle}>PROFESSIONAL PROFILE</Text>
            <View style={styles.goldLine} />
          </View>
          <View style={styles.miniColumns}>
            <View style={styles.miniSidebar}>
              <Text style={styles.miniDarkTitle}>CONTACT</Text>
              <View style={styles.miniLine} />
              <View style={styles.miniLineShort} />
              <Text style={styles.miniDarkTitle}>SKILLS</Text>
              <View style={styles.miniLine} />
              <View style={styles.miniLineShort} />
            </View>
            <View style={styles.miniMain}>
              <Text style={styles.miniDarkTitle}>PROFILE</Text>
              <View style={styles.miniLine} />
              <Text style={styles.miniDarkTitle}>EXPERIENCE</Text>
              <View style={styles.miniLine} />
              <View style={styles.miniLineShort} />
              <Text style={styles.miniDarkTitle}>EDUCATION</Text>
              <View style={styles.miniLine} />
            </View>
          </View>
        </>
      ) : design === 'Classic Blue' ? (
        <>
          <View style={styles.classicHeader}>
            <Text style={styles.classicName}>Your Name</Text>
            <Text style={styles.miniContact}>email · phone · location</Text>
          </View>
          <View style={styles.miniColumns}>
            <View style={styles.miniMain}>
              <Text style={styles.blueTitle}>EXPERIENCE</Text>
              <View style={styles.miniLine} />
              <View style={styles.miniLine} />
              <Text style={styles.blueTitle}>EDUCATION</Text>
              <View style={styles.miniLine} />
              <Text style={styles.blueTitle}>PROJECTS</Text>
              <View style={styles.miniLine} />
            </View>
            <View style={styles.miniSidebar}>
              <Text style={styles.blueTitle}>SKILLS</Text>
              <View style={styles.miniLine} />
              <Text style={styles.blueTitle}>AWARDS</Text>
              <View style={styles.miniLine} />
              <Text style={styles.blueTitle}>LANGUAGES</Text>
              <View style={styles.miniLine} />
            </View>
          </View>
        </>
      ) : design === 'Creative Green' ? (
        <>
          <View style={styles.greenHeader}>
            <Text style={styles.greenName}>YOUR NAME</Text>
            <Text style={styles.greenSubtitle}>CREATIVE PROFESSIONAL</Text>
          </View>
          <View style={styles.miniBody}>
            <Text style={styles.greenTitle}>ABOUT ME</Text>
            <View style={styles.miniLine} />
            <Text style={styles.greenTitle}>MY SKILLS</Text>
            <View style={styles.miniLine} />
            <Text style={styles.greenTitle}>PROJECTS</Text>
            <View style={styles.miniLine} />
            <Text style={styles.greenTitle}>EDUCATION</Text>
            <View style={styles.miniLine} />
          </View>
        </>
      ) : design === 'Modern Grey' ? (
        <>
          <View style={styles.greyHeader}>
            <Text style={styles.greyName}>YOUR NAME</Text>
            <Text style={styles.miniContact}>Professional Resume · Contact Details</Text>
          </View>
          <View style={styles.miniBody}>
            <Text style={styles.greyTitle}>PROFESSIONAL SUMMARY</Text>
            <View style={styles.miniLine} />
            <Text style={styles.greyTitle}>EXPERIENCE</Text>
            <View style={styles.miniLine} />
            <View style={styles.miniLineShort} />
            <Text style={styles.greyTitle}>EDUCATION</Text>
            <View style={styles.miniLine} />
            <Text style={styles.greyTitle}>SKILLS</Text>
            <View style={styles.miniLine} />
          </View>
        </>
      ) : design === 'Academic' ? (
        <>
          <View style={styles.academicHeader}>
            <Text style={styles.academicName}>YOUR NAME</Text>
            <Text style={styles.miniContact}>Academic Curriculum Vitae</Text>
            <View style={styles.academicRule} />
          </View>
          <View style={styles.miniBody}>
            <Text style={styles.academicTitle}>EDUCATION</Text>
            <View style={styles.miniLine} />
            <Text style={styles.academicTitle}>RESEARCH & PROJECTS</Text>
            <View style={styles.miniLine} />
            <Text style={styles.academicTitle}>PUBLICATIONS</Text>
            <View style={styles.miniLine} />
            <Text style={styles.academicTitle}>ACHIEVEMENTS</Text>
            <View style={styles.miniLine} />
          </View>
        </>
      ) : (
        <>
          <View style={styles.minimalHeader}>
            <Text style={styles.minimalName}>Your Name</Text>
            <Text style={styles.miniContact}>email · phone · location</Text>
            <View style={styles.minimalRule} />
          </View>
          <View style={styles.miniBody}>
            <Text style={[styles.miniDarkTitle, { color: selected.color }]}>PROFESSIONAL SUMMARY</Text>
            <View style={styles.miniLine} />
            <Text style={[styles.miniDarkTitle, { color: selected.color }]}>EDUCATION</Text>
            <View style={styles.miniLine} />
            <Text style={[styles.miniDarkTitle, { color: selected.color }]}>SKILLS</Text>
            <View style={styles.miniLine} />
            <Text style={[styles.miniDarkTitle, { color: selected.color }]}>PROJECTS</Text>
            <View style={styles.miniLine} />
          </View>
        </>
      )}
    </View>
  );
}

export default function ResumeTemplates() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [resumeType, setResumeType] = useState(
    typeof params.resumeType === 'string' ? params.resumeType : 'Skills-Based'
  );

  const [design, setDesign] = useState(
    typeof params.design === 'string' ? params.design : 'Minimal White'
  );

  const continueToPreview = () => {
    router.push({
      pathname: '/resume-preview',
      params: {
        ...params,
        resumeType,
        design,
      },
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>Choose Your Resume Design</Text>
      <Text style={styles.subtitle}>
        Select a professional paper design for your resume.
      </Text>

      <Text style={styles.sectionTitle}>1. Resume Format</Text>

      {resumeTypes.map(item => (
        <Pressable
          key={item.id}
          style={[
            styles.option,
            resumeType === item.id && styles.selectedOption,
          ]}
          onPress={() => setResumeType(item.id)}
        >
          <View style={styles.optionHeader}>
            <Text style={styles.optionTitle}>{item.id}</Text>
            <Text style={styles.check}>
              {resumeType === item.id ? '✓' : '○'}
            </Text>
          </View>
          <Text style={styles.description}>{item.description}</Text>
        </Pressable>
      ))}

      <Text style={styles.sectionTitle}>2. Choose Paper Design</Text>
      <Text style={styles.subtitle}>
        Tap any design to select it.
      </Text>

      <View style={styles.designGrid}>
        {designs.map(item => (
          <Pressable
            key={item.id}
            style={[
              styles.designCard,
              design === item.id && styles.selectedDesign,
            ]}
            onPress={() => setDesign(item.id)}
          >
            <MiniResume design={item.id} />

            <Text style={styles.designTitle}>{item.id}</Text>
            <Text style={styles.description}>{item.description}</Text>

            {design === item.id && (
              <Text style={styles.selectedText}>✓ Selected</Text>
            )}
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.button} onPress={continueToPreview}>
        <Text style={styles.buttonText}>Preview My Resume →</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  content: { padding: 18, paddingBottom: 45 },
  heading: { fontSize: 25, fontWeight: 'bold', color: '#172554', marginTop: 25 },
  subtitle: { color: '#64748B', lineHeight: 21, marginTop: 8 },
  sectionTitle: { fontSize: 19, fontWeight: 'bold', color: '#172554', marginTop: 28, marginBottom: 12 },
  option: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 10 },
  selectedOption: { borderColor: '#4338CA', borderWidth: 2 },
  optionHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  optionTitle: { fontSize: 16, fontWeight: 'bold', color: '#172554' },
  check: { color: '#4338CA', fontSize: 20, fontWeight: 'bold' },
  description: { fontSize: 11, color: '#64748B', marginTop: 6, lineHeight: 16 },
  designGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  designCard: { width: '48%', backgroundColor: '#FFFFFF', borderRadius: 12, padding: 9, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 14 },
  selectedDesign: { borderColor: '#4338CA', borderWidth: 2 },
  paper: { height: 180, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CBD5E1', overflow: 'hidden' },
  minimalHeader: { padding: 12, paddingBottom: 7 },
  minimalName: { color: '#172554', fontSize: 17, fontWeight: 'bold' },
  minimalRule: { height: 2, backgroundColor: '#475569', marginTop: 8 },
  classicHeader: { padding: 10, borderBottomWidth: 2, borderBottomColor: '#2875A8' },
  classicName: { fontSize: 17, fontWeight: 'bold', color: '#111827' },
  miniContact: { fontSize: 6, color: '#64748B', marginTop: 5 },
  miniColumns: { flex: 1, flexDirection: 'row', padding: 8, gap: 7 },
  miniMain: { flex: 1.5, gap: 7 },
  miniSidebar: { flex: 1, gap: 7, backgroundColor: '#F1F5F9', padding: 5 },
  miniDarkTitle: { fontSize: 7, fontWeight: 'bold', color: '#172554', marginTop: 4 },
  blueTitle: { fontSize: 7, fontWeight: 'bold', color: '#2875A8', marginTop: 4 },
  miniLine: { height: 3, backgroundColor: '#CBD5E1', marginTop: 4, width: '95%' },
  miniLineShort: { height: 3, backgroundColor: '#E2E8F0', marginTop: 4, width: '65%' },
  goldHeader: { backgroundColor: '#172A43', padding: 13, height: 65, borderBottomWidth: 4, borderBottomColor: '#C6A04D' },
  goldName: { fontSize: 17, fontWeight: 'bold', color: '#FFFFFF', letterSpacing: 2 },
  goldSubtitle: { fontSize: 6, color: '#E8D29D', marginTop: 5, letterSpacing: 1 },
  goldLine: { height: 2, backgroundColor: '#C6A04D', marginTop: 7 },
  miniBody: { padding: 12, gap: 5 },
  greenHeader: { backgroundColor: '#16845B', padding: 14, height: 65 },
  greenName: { fontSize: 17, fontWeight: 'bold', color: '#FFFFFF' },
  greenSubtitle: { fontSize: 7, color: '#DCFCE7', marginTop: 5 },
  greenTitle: { fontSize: 7, fontWeight: 'bold', color: '#16845B', marginTop: 4 },
  greyHeader: { backgroundColor: '#475569', padding: 13, height: 60 },
  greyName: { fontSize: 17, fontWeight: 'bold', color: '#FFFFFF' },
  greyTitle: { fontSize: 7, fontWeight: 'bold', color: '#475569', marginTop: 5 },
  academicHeader: { padding: 12, alignItems: 'center' },
  academicName: { fontSize: 17, fontWeight: 'bold', color: '#713B83' },
  academicRule: { height: 2, backgroundColor: '#713B83', width: '100%', marginTop: 7 },
  academicTitle: { fontSize: 7, fontWeight: 'bold', color: '#713B83', marginTop: 5 },
  designTitle: { fontSize: 14, fontWeight: 'bold', color: '#172554', marginTop: 10 },
  selectedText: { color: '#4338CA', fontSize: 11, fontWeight: 'bold', marginTop: 7 },
  button: { backgroundColor: '#4338CA', padding: 17, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
});
