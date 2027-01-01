import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { getSubjectContent } from '../data/technical-content';

function getParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] || '' : value || '';
}

export default function TechnicalUnitScreen() {
  const params = useLocalSearchParams<{
    branch?: string | string[];
    branchName?: string | string[];
    semester?: string | string[];
    subject?: string | string[];
    chapterId?: string | string[];
  }>();

  const branch = getParam(params.branch) || 'civil';
  const branchName = getParam(params.branchName) || 'Engineering';
  const semester = getParam(params.semester) || '1-1';
  const subject = getParam(params.subject);
  const chapterId = getParam(params.chapterId);

  const content = getSubjectContent(branch, semester, subject);
  const chapter = useMemo(
    () => content?.chapters.find((item) => item.id === chapterId),
    [content, chapterId]
  );

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  if (!content || !chapter) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Unit content not found</Text>
          <Text style={styles.bodyText}>
            Please return to the subject page and open the unit again.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back to {content.name}</Text>
        </TouchableOpacity>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>MY CAREER • DETAILED UNIT NOTES</Text>
          <Text style={styles.heroTitle}>{chapter.title}</Text>
          <Text style={styles.heroSubtitle}>
            {content.name} • {branchName} • Semester {semester}
          </Text>
          {!!chapter.importance && (
            <View style={styles.importancePill}>
              <Text style={styles.importanceText}>Importance: {chapter.importance}</Text>
            </View>
          )}
        </View>

        {!!chapter.description && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Unit Overview</Text>
            <Text style={styles.bodyText}>{chapter.description}</Text>
          </View>
        )}

        <Text style={styles.sectionHeading}>Detailed Topics</Text>
        {chapter.topics.map((topic, index) => (
          <View key={topic.id} style={styles.topicCard}>
            <Text style={styles.topicIndex}>TOPIC {index + 1}</Text>
            <Text style={styles.topicTitle}>{topic.title}</Text>
            <Text style={styles.bodyText}>{topic.explanation}</Text>

            {!!topic.keyPoints?.length && (
              <>
                <Text style={styles.subHeading}>Key Points</Text>
                {topic.keyPoints.map((point, pointIndex) => (
                  <Text key={`${topic.id}-point-${pointIndex}`} style={styles.bullet}>
                    • {point}
                  </Text>
                ))}
              </>
            )}

            {!!topic.formulas?.length && (
              <>
                <Text style={styles.subHeading}>Important Formulas</Text>
                {topic.formulas.map((formula, formulaIndex) => (
                  <View key={`${topic.id}-formula-${formulaIndex}`} style={styles.formulaBox}>
                    <Text style={styles.formulaText}>{formula}</Text>
                  </View>
                ))}
              </>
            )}

            {!!topic.example && (
              <>
                <Text style={styles.subHeading}>Solved Example</Text>
                <Text style={styles.bodyText}>{topic.example}</Text>
              </>
            )}

            {!!topic.practicalApplication && (
              <>
                <Text style={styles.subHeading}>Practical Application</Text>
                <Text style={styles.applicationText}>{topic.practicalApplication}</Text>
              </>
            )}
          </View>
        ))}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Short Answer Questions</Text>
          {chapter.shortQuestions.map((question, index) => (
            <Text key={`${chapter.id}-short-${index}`} style={styles.question}>
              {index + 1}. {question}
            </Text>
          ))}
          <View style={styles.separator} />
          <Text style={styles.sectionTitle}>Long Answer Questions</Text>
          {chapter.longQuestions.map((question, index) => (
            <Text key={`${chapter.id}-long-${index}`} style={styles.question}>
              {index + 1}. {question}
            </Text>
          ))}
        </View>

        <Text style={styles.sectionHeading}>Test Your Knowledge</Text>
        {chapter.mcqs.map((mcq, mcqIndex) => {
          const questionId = `${chapter.id}-${mcqIndex}`;
          const selectedAnswer = selectedAnswers[questionId];
          const isCorrect = selectedAnswer === mcq.answer;

          return (
            <View key={questionId} style={styles.card}>
              <Text style={styles.mcqQuestion}>Q{mcqIndex + 1}. {mcq.question}</Text>
              {mcq.options.map((option, optionIndex) => {
                const selected = selectedAnswer === option;
                return (
                  <TouchableOpacity
                    key={`${questionId}-option-${optionIndex}`}
                    style={[
                      styles.option,
                      selected && styles.selectedOption,
                      selected && option === mcq.answer && styles.correctOption,
                      selected && option !== mcq.answer && styles.wrongOption,
                    ]}
                    onPress={() =>
                      setSelectedAnswers((previous) => ({
                        ...previous,
                        [questionId]: option,
                      }))
                    }
                  >
                    <Text style={styles.optionText}>
                      {String.fromCharCode(65 + optionIndex)}. {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
              {!!selectedAnswer && (
                <View style={styles.feedback}>
                  <Text style={[styles.feedbackTitle, isCorrect ? styles.correctText : styles.wrongText]}>
                    {isCorrect ? '✓ Correct answer' : '✗ Not quite — try again'}
                  </Text>
                  <Text style={styles.bodyText}>Correct answer: {mcq.answer}</Text>
                  {!!mcq.explanation && <Text style={styles.bodyText}>{mcq.explanation}</Text>}
                </View>
              )}
            </View>
          );
        })}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>Unit completed? Keep practising!</Text>
          <Text style={styles.bodyText}>
            Revise the topics and attempt the questions again to strengthen your understanding.
          </Text>
          <TouchableOpacity style={styles.primaryButton} onPress={() => router.back()}>
            <Text style={styles.primaryButtonText}>Back to all units</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6FA' },
  scroll: { padding: 18, paddingBottom: 42 },
  topBar: { padding: 18 },
  backButton: { marginBottom: 16 },
  backText: { color: '#343A40', fontSize: 14, fontWeight: '700' },
  hero: { backgroundColor: '#18243A', borderRadius: 20, padding: 22, marginBottom: 18 },
  eyebrow: { color: '#A9B8D0', fontSize: 10, fontWeight: '800', letterSpacing: 1, marginBottom: 12 },
  heroTitle: { color: '#FFFFFF', fontSize: 25, lineHeight: 32, fontWeight: '800', marginBottom: 10 },
  heroSubtitle: { color: '#D0D9E8', fontSize: 12, lineHeight: 19 },
  importancePill: { alignSelf: 'flex-start', backgroundColor: '#34445F', paddingHorizontal: 11, paddingVertical: 7, borderRadius: 18, marginTop: 14 },
  importanceText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 15, padding: 17, marginBottom: 14, borderWidth: 1, borderColor: '#E9ECF2' },
  sectionHeading: { color: '#202B3C', fontSize: 20, fontWeight: '800', marginTop: 8, marginBottom: 13 },
  sectionTitle: { color: '#263449', fontSize: 16, fontWeight: '800', marginBottom: 11 },
  topicCard: { backgroundColor: '#FFFFFF', borderRadius: 15, padding: 17, marginBottom: 13, borderWidth: 1, borderColor: '#E9ECF2' },
  topicIndex: { color: '#3156A0', fontSize: 10, fontWeight: '800', letterSpacing: 1, marginBottom: 7 },
  topicTitle: { color: '#253650', fontSize: 17, fontWeight: '800', marginBottom: 10 },
  bodyText: { color: '#657186', fontSize: 13, lineHeight: 22 },
  subHeading: { color: '#263D68', fontSize: 13, fontWeight: '800', marginTop: 16, marginBottom: 8 },
  bullet: { color: '#596579', fontSize: 13, lineHeight: 21, marginBottom: 5 },
  formulaBox: { backgroundColor: '#EAF0FF', borderRadius: 9, padding: 12, marginBottom: 7 },
  formulaText: { color: '#24447C', fontSize: 13, fontWeight: '700' },
  applicationText: { color: '#596579', fontSize: 13, lineHeight: 21 },
  question: { color: '#5E6A7D', fontSize: 13, lineHeight: 22, marginBottom: 9 },
  separator: { height: 1, backgroundColor: '#E9ECF2', marginVertical: 15 },
  mcqQuestion: { color: '#253449', fontSize: 14, fontWeight: '800', lineHeight: 22, marginBottom: 13 },
  option: { borderWidth: 1, borderColor: '#E4E8F0', borderRadius: 10, padding: 12, marginBottom: 9, backgroundColor: '#FAFBFD' },
  selectedOption: { borderColor: '#456BB0', backgroundColor: '#EAF0FF' },
  correctOption: { borderColor: '#269B67', backgroundColor: '#E8F8F0' },
  wrongOption: { borderColor: '#D65A5A', backgroundColor: '#FFF0F0' },
  optionText: { color: '#566276', fontSize: 13 },
  feedback: { backgroundColor: '#F5F7FA', borderRadius: 10, padding: 12, marginTop: 5, gap: 6 },
  feedbackTitle: { fontSize: 13, fontWeight: '800' },
  correctText: { color: '#168454' },
  wrongText: { color: '#C44242' },
  footer: { backgroundColor: '#EAF0FF', borderRadius: 17, padding: 20, marginTop: 8 },
  footerTitle: { color: '#263D68', fontSize: 17, fontWeight: '800', marginBottom: 8 },
  primaryButton: { backgroundColor: '#3156A0', borderRadius: 11, padding: 14, alignItems: 'center', marginTop: 15 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 25, gap: 10 },
  emptyTitle: { color: '#263449', fontSize: 21, fontWeight: '800' },
});
