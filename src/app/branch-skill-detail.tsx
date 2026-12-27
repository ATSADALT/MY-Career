import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { getSkillCourse } from './branch-skills-data';

export default function BranchSkillDetailScreen() {
  const router = useRouter();
  const { skillId } = useLocalSearchParams<{ skillId?: string }>();
  const course = getSkillCourse(skillId || '');

  const [openModule, setOpenModule] = useState<string | null>(null);
  const [openLesson, setOpenLesson] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  if (!course) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.back}>← Back</Text>
          </Pressable>
          <Text style={styles.heading}>Course not found</Text>
          <Text style={styles.body}>
            This course is not available in the course data yet. Please return
            to the skills list and choose one of the available ECE courses.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.back}>← Back to Skills</Text>
          </Pressable>
          <Text style={styles.eyebrow}>{course.branch} LEARNING COURSE</Text>
          <Text style={styles.heading}>{course.title}</Text>
          <Text style={styles.body}>{course.description}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.meta}>{course.level}</Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.meta}>{course.duration}</Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.meta}>{course.modules.length} modules</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Before you start</Text>
          {course.prerequisites.map((item, index) => (
            <Text key={index} style={styles.bullet}>• {item}</Text>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course modules</Text>
          <Text style={styles.muted}>
            Open a module, then select any lesson to study its explanation,
            important points, example, exercise and interview questions.
          </Text>

          {course.modules.map((module, moduleIndex) => {
            const moduleOpen = openModule === module.id;
            return (
              <View key={module.id} style={styles.card}>
                <Pressable
                  style={styles.moduleHeader}
                  onPress={() => {
                    setOpenModule(moduleOpen ? null : module.id);
                    setOpenLesson(null);
                  }}
                >
                  <View style={styles.number}>
                    <Text style={styles.numberText}>{moduleIndex + 1}</Text>
                  </View>
                  <View style={styles.moduleInfo}>
                    <Text style={styles.moduleTitle}>{module.title}</Text>
                    <Text style={styles.muted}>{module.description}</Text>
                    <Text style={styles.smallMeta}>
                      {module.lessons.length} lessons · {module.quiz.length} quiz questions
                    </Text>
                  </View>
                  <Text style={styles.arrow}>{moduleOpen ? '⌃' : '›'}</Text>
                </Pressable>

                {moduleOpen && (
                  <View style={styles.moduleContent}>
                    <Text style={styles.subheading}>Lessons</Text>
                    {module.lessons.map((lesson, lessonIndex) => {
                      const lessonOpen = openLesson === lesson.id;
                      return (
                        <View key={lesson.id} style={styles.lessonCard}>
                          <Pressable
                            onPress={() => setOpenLesson(lessonOpen ? null : lesson.id)}
                            style={styles.lessonHeader}
                          >
                            <Text style={styles.lessonTitle}>
                              {lessonIndex + 1}. {lesson.title}
                            </Text>
                            <Text style={styles.arrow}>{lessonOpen ? '−' : '+'}</Text>
                          </Pressable>

                          {lessonOpen && (
                            <View style={styles.lessonContent}>
                              <Text style={styles.contentHeading}>Detailed explanation</Text>
                              <Text style={styles.body}>{lesson.explanation}</Text>

                              <Text style={styles.contentHeading}>Important points</Text>
                              {lesson.keyPoints.map((point, i) => (
                                <Text key={i} style={styles.bullet}>• {point}</Text>
                              ))}

                              <Text style={styles.contentHeading}>Example</Text>
                              <View style={styles.codeBox}>
                                <Text selectable style={styles.codeText}>{lesson.example}</Text>
                              </View>

                              <Text style={styles.contentHeading}>Practice exercise</Text>
                              <Text style={styles.body}>{lesson.exercise}</Text>

                              <Text style={styles.contentHeading}>Interview questions</Text>
                              {lesson.interviewQuestions.map((question, i) => (
                                <Text key={i} style={styles.bullet}>
                                  {i + 1}. {question}
                                </Text>
                              ))}
                            </View>
                          )}
                        </View>
                      );
                    })}

                    <Text style={styles.subheading}>Module quiz</Text>
                    {module.quiz.map((question, questionIndex) => {
                      const quizId = `${module.id}-${questionIndex}`;
                      const hasChecked = checked[quizId] === true;
                      const selected = answers[quizId];
                      return (
                        <View key={quizId} style={styles.quizCard}>
                          <Text style={styles.question}>
                            {questionIndex + 1}. {question.question}
                          </Text>
                          {question.options.map((option, optionIndex) => {
                            const isSelected = selected === optionIndex;
                            const isCorrect = question.answer === optionIndex;
                            return (
                              <Pressable
                                key={optionIndex}
                                disabled={hasChecked}
                                onPress={() => setAnswers((old) => ({ ...old, [quizId]: optionIndex }))}
                                style={[
                                  styles.option,
                                  isSelected && styles.selectedOption,
                                  hasChecked && isCorrect && styles.correctOption,
                                ]}
                              >
                                <Text style={styles.optionText}>
                                  {String.fromCharCode(65 + optionIndex)}. {option}
                                </Text>
                              </Pressable>
                            );
                          })}
                          {!hasChecked ? (
                            <Pressable
                              disabled={selected === undefined}
                              onPress={() => setChecked((old) => ({ ...old, [quizId]: true }))}
                              style={[
                                styles.checkButton,
                                selected === undefined && styles.disabledButton,
                              ]}
                            >
                              <Text style={styles.checkButtonText}>Check answer</Text>
                            </Pressable>
                          ) : (
                            <View style={styles.explanationBox}>
                              <Text style={styles.resultText}>
                                {selected === question.answer ? 'Correct answer!' : `Correct answer: ${question.options[question.answer]}`}
                              </Text>
                              <Text style={styles.body}>{question.explanation}</Text>
                            </View>
                          )}
                        </View>
                      );
                    })}
                  </View>
                )}
              </View>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Practical projects</Text>
          {course.projects.map((project, index) => (
            <View key={index} style={styles.projectCard}>
              <Text style={styles.projectTitle}>{index + 1}. {project.title}</Text>
              <Text style={styles.body}>{project.description}</Text>
              <Text style={styles.contentHeading}>Requirements</Text>
              {project.requirements.map((item, i) => (
                <Text key={i} style={styles.bullet}>• {item}</Text>
              ))}
              <Text style={styles.contentHeading}>Expected outcome</Text>
              <Text style={styles.body}>{project.outcome}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { padding: 22, paddingTop: 12 },
  backButton: { alignSelf: 'flex-start', paddingVertical: 8, marginBottom: 14 },
  back: { color: '#334155', fontSize: 15, fontWeight: '700' },
  eyebrow: { color: '#4F46E5', fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  heading: { color: '#172554', fontSize: 27, fontWeight: '900', marginTop: 7 },
  body: { color: '#334155', fontSize: 13, lineHeight: 21, marginTop: 7 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12, flexWrap: 'wrap' },
  meta: { color: '#4F46E5', fontSize: 11, fontWeight: '800' },
  dot: { color: '#94A3B8', marginHorizontal: 8 },
  section: { marginHorizontal: 18, marginTop: 12, marginBottom: 12 },
  sectionTitle: { color: '#172554', fontSize: 19, fontWeight: '900', marginBottom: 10 },
  muted: { color: '#64748B', fontSize: 12, lineHeight: 18, marginTop: 4 },
  bullet: { color: '#334155', fontSize: 12, lineHeight: 19, marginTop: 5 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 14, borderWidth: 1, borderColor: '#E2E8F0', marginTop: 11, overflow: 'hidden' },
  moduleHeader: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  number: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#E0E7FF', alignItems: 'center', justifyContent: 'center' },
  numberText: { color: '#4338CA', fontWeight: '900' },
  moduleInfo: { flex: 1, marginLeft: 11 },
  moduleTitle: { color: '#172554', fontSize: 14, fontWeight: '900' },
  smallMeta: { color: '#4F46E5', fontSize: 10, fontWeight: '700', marginTop: 6 },
  arrow: { color: '#64748B', fontSize: 22, marginLeft: 8 },
  moduleContent: { borderTopWidth: 1, borderTopColor: '#E2E8F0', padding: 12, backgroundColor: '#FAFBFF' },
  subheading: { color: '#172554', fontSize: 15, fontWeight: '900', marginTop: 12, marginBottom: 8 },
  lessonCard: { backgroundColor: '#FFFFFF', borderRadius: 10, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 8, overflow: 'hidden' },
  lessonHeader: { padding: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  lessonTitle: { flex: 1, color: '#1E293B', fontSize: 13, fontWeight: '800' },
  lessonContent: { padding: 12, borderTopWidth: 1, borderTopColor: '#E2E8F0' },
  contentHeading: { color: '#3730A3', fontSize: 12, fontWeight: '900', marginTop: 13, marginBottom: 3 },
  codeBox: { backgroundColor: '#0F172A', borderRadius: 9, padding: 12, marginTop: 7 },
  codeText: { color: '#E2E8F0', fontSize: 11, lineHeight: 18, fontFamily: 'monospace' },
  quizCard: { backgroundColor: '#FFFFFF', borderRadius: 10, borderWidth: 1, borderColor: '#E2E8F0', padding: 12, marginBottom: 9 },
  question: { color: '#172554', fontSize: 13, fontWeight: '800', lineHeight: 19, marginBottom: 8 },
  option: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, padding: 10, marginTop: 6 },
  selectedOption: { borderColor: '#6366F1', backgroundColor: '#EEF2FF' },
  correctOption: { borderColor: '#16A34A', backgroundColor: '#F0FDF4' },
  optionText: { color: '#334155', fontSize: 12 },
  checkButton: { backgroundColor: '#4338CA', borderRadius: 8, padding: 11, alignItems: 'center', marginTop: 10 },
  disabledButton: { opacity: 0.4 },
  checkButtonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },
  explanationBox: { backgroundColor: '#F0FDF4', borderRadius: 8, padding: 10, marginTop: 10 },
  resultText: { color: '#166534', fontSize: 12, fontWeight: '900' },
  projectCard: { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', padding: 14, marginTop: 10 },
  projectTitle: { color: '#172554', fontSize: 14, fontWeight: '900' },
});
