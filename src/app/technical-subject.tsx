
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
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

type TabType = 'topics' | 'questions' | 'mcqs';

function getParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] || '' : value || '';
}

export default function TechnicalSubjectScreen() {
  const params = useLocalSearchParams<{
    branch?: string | string[];
    branchName?: string | string[];
    semester?: string | string[];
    subject?: string | string[];
  }>();

  const branch = getParam(params.branch) || 'civil';
  const branchName = getParam(params.branchName) || 'Engineering';
  const semester = getParam(params.semester) || '1-1';
  const subject = getParam(params.subject) || '';

  const [activeTab, setActiveTab] = useState<TabType>('topics');
  const [expandedChapter, setExpandedChapter] = useState<string | null>(
    null
  );
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, string>
  >({});

  const content = getSubjectContent(branch, semester, subject);

  const goBack = () => {
    router.replace({
      pathname: '/technical-subjects',
      params: {
        branch,
        branchName,
        semester,
      },
    } as never);
  };

  const openResources = (resourceType: string) => {
    router.push({
      pathname: '/exam-preparation',
      params: {
        branch,
        branchName,
        semester,
        subject,
        resourceType,
      },
    } as never);
  };

  if (!content) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />

        <View style={styles.header}>
          <TouchableOpacity onPress={goBack}>
            <Text style={styles.backText}>← Back to Subjects</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📚</Text>
          <Text style={styles.emptyTitle}>Content not available</Text>
          <Text style={styles.emptyDescription}>
            Study material for {subject || 'this subject'} is not available
            yet. Please check the subject name and semester.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={goBack}
          >
            <Text style={styles.primaryButtonText}>Back to Subjects</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}

        <TouchableOpacity
          onPress={goBack}
          style={styles.backButton}
        >
          <Text style={styles.backText}>← Back to Subjects</Text>
        </TouchableOpacity>

        {/* SUBJECT DETAILS */}

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>
            MY CAREER • TECHNICAL LEARNING HUB
          </Text>

          <Text style={styles.heading}>{content.name}</Text>

          <Text style={styles.subtitle}>
            {branchName} • Semester {semester}
          </Text>

          <View style={styles.tagRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>JNTUK R23</Text>
            </View>

            <View style={styles.tag}>
              <Text style={styles.tagText}>
                {content.chapters.length} Chapters
              </Text>
            </View>
          </View>
        </View>

        {/* ABOUT SUBJECT */}

        <View style={styles.descriptionCard}>
          <Text style={styles.sectionTitle}>About this Subject</Text>
          <Text style={styles.description}>
            {content.description}
          </Text>
        </View>

        {/* RESOURCE SHORTCUTS */}

        <Text style={styles.mainSectionTitle}>Study Resources</Text>

        <View style={styles.resourceGrid}>
          <TouchableOpacity
            style={styles.resourceCard}
            onPress={() => openResources('Previous-year paper')}
          >
            <Text style={styles.resourceIcon}>📄</Text>
            <Text style={styles.resourceTitle}>Previous Papers</Text>
            <Text style={styles.resourceDescription}>
              Previous-year question papers
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.resourceCard}
            onPress={() => openResources('Textbook / topics')}
          >
            <Text style={styles.resourceIcon}>📚</Text>
            <Text style={styles.resourceTitle}>Textbooks & PDFs</Text>
            <Text style={styles.resourceDescription}>
              Study resources and materials
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.resourceCard}
            onPress={() => openResources('Exam pattern')}
          >
            <Text style={styles.resourceIcon}>📝</Text>
            <Text style={styles.resourceTitle}>Exam Pattern</Text>
            <Text style={styles.resourceDescription}>
              Exam-related resources
            </Text>
          </TouchableOpacity>
        </View>

        {/* CONTENT TABS */}

        <Text style={styles.mainSectionTitle}>Subject Learning</Text>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'topics' && styles.activeTab,
            ]}
            onPress={() => setActiveTab('topics')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'topics' && styles.activeTabText,
              ]}
            >
              Study Topics
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'questions' && styles.activeTab,
            ]}
            onPress={() => setActiveTab('questions')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'questions' && styles.activeTabText,
              ]}
            >
              Questions
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'mcqs' && styles.activeTab,
            ]}
            onPress={() => setActiveTab('mcqs')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'mcqs' && styles.activeTabText,
              ]}
            >
              MCQs
            </Text>
          </TouchableOpacity>
        </View>

        {/* STUDY TOPICS */}

        {activeTab === 'topics' && (
          <View>
            {content.chapters.map((chapter, index) => {
              const isExpanded = expandedChapter === chapter.id;

              return (
                <View key={chapter.id} style={styles.chapterCard}>
                  <TouchableOpacity
                    style={styles.chapterHeader}
                    onPress={() =>
                      setExpandedChapter(
                        isExpanded ? null : chapter.id
                      )
                    }
                  >
                    <View style={styles.chapterNumber}>
                      <Text style={styles.chapterNumberText}>
                        {index + 1}
                      </Text>
                    </View>

                    <View style={styles.chapterHeadingContainer}>
                      <Text style={styles.chapterTitle}>
                        {chapter.title}
                      </Text>

                      <Text style={styles.chapterDescription}>
                        {chapter.description}
                      </Text>

                      <Text style={styles.importance}>
                        Importance: {chapter.importance}
                      </Text>
                    </View>

                    <Text style={styles.expandIcon}>
                      {isExpanded ? '−' : '+'}
                    </Text>
                  </TouchableOpacity>

                  {isExpanded && (
                    <View style={styles.chapterBody}>
                      {chapter.topics.map((topic) => (
                        <View key={topic.id} style={styles.topicCard}>
                          <Text style={styles.topicTitle}>
                            {topic.title}
                          </Text>

                          <Text style={styles.topicExplanation}>
                            {topic.explanation}
                          </Text>

                          <Text style={styles.subHeading}>
                            Key Points
                          </Text>

                          {topic.keyPoints.map((point, pointIndex) => (
                            <Text
                              key={`${topic.id}-point-${pointIndex}`}
                              style={styles.bulletText}
                            >
                              • {point}
                            </Text>
                          ))}

                          {!!topic.formulas?.length && (
                            <>
                              <Text style={styles.subHeading}>
                                Important Formulas
                              </Text>

                              {topic.formulas.map((formula, formulaIndex) => (
                                <View
                                  key={`${topic.id}-formula-${formulaIndex}`}
                                  style={styles.formulaBox}
                                >
                                  <Text style={styles.formulaText}>
                                    {formula}
                                  </Text>
                                </View>
                              ))}
                            </>
                          )}

                          {!!topic.example && (
                            <>
                              <Text style={styles.subHeading}>
                                Example
                              </Text>
                              <Text style={styles.topicExplanation}>
                                {topic.example}
                              </Text>
                            </>
                          )}

                          {!!topic.practicalApplication && (
                            <>
                              <Text style={styles.subHeading}>
                                Practical Application
                              </Text>
                              <Text style={styles.applicationText}>
                                {topic.practicalApplication}
                              </Text>
                            </>
                          )}
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {/* SHORT AND LONG QUESTIONS */}

        {activeTab === 'questions' && (
          <View>
            {content.chapters.map((chapter, index) => (
              <View key={chapter.id} style={styles.questionCard}>
                <Text style={styles.questionChapter}>
                  Chapter {index + 1}: {chapter.title}
                </Text>

                <Text style={styles.questionHeading}>
                  Short Answer Questions
                </Text>

                {chapter.shortQuestions.map((question, qIndex) => (
                  <Text
                    key={`${chapter.id}-short-${qIndex}`}
                    style={styles.questionText}
                  >
                    {qIndex + 1}. {question}
                  </Text>
                ))}

                <View style={styles.questionDivider} />

                <Text style={styles.questionHeading}>
                  Long Answer Questions
                </Text>

                {chapter.longQuestions.map((question, qIndex) => (
                  <Text
                    key={`${chapter.id}-long-${qIndex}`}
                    style={styles.questionText}
                  >
                    {qIndex + 1}. {question}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* MCQS */}

        {activeTab === 'mcqs' && (
          <View>
            {content.chapters.map((chapter, chapterIndex) => (
              <View key={chapter.id}>
                <Text style={styles.mcqChapterTitle}>
                  Chapter {chapterIndex + 1}: {chapter.title}
                </Text>

                {chapter.mcqs.map((mcq, mcqIndex) => {
                  const questionId = `${chapter.id}-${mcqIndex}`;
                  const selectedAnswer = selectedAnswers[questionId];
                  const isCorrect = selectedAnswer === mcq.answer;

                  return (
                    <View
                      key={questionId}
                      style={styles.mcqCard}
                    >
                      <Text style={styles.mcqQuestion}>
                        Q{mcqIndex + 1}. {mcq.question}
                      </Text>

                      {mcq.options.map((option, optionIndex) => {
                        const selected = selectedAnswer === option;

                        return (
                          <TouchableOpacity
                            key={`${questionId}-option-${optionIndex}`}
                            style={[
                              styles.optionButton,
                              selected && styles.selectedOption,
                              selected &&
                                option === mcq.answer &&
                                styles.correctOption,
                              selected &&
                                option !== mcq.answer &&
                                styles.wrongOption,
                            ]}
                            onPress={() =>
                              setSelectedAnswers(previous => ({
                                ...previous,
                                [questionId]: option,
                              }))
                            }
                          >
                            <Text
                              style={[
                                styles.optionText,
                                selected && styles.selectedOptionText,
                              ]}
                            >
                              {String.fromCharCode(65 + optionIndex)}. {option}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}

                      {!!selectedAnswer && (
                        <View style={styles.answerExplanation}>
                          <Text
                            style={[
                              styles.answerStatus,
                              isCorrect
                                ? styles.correctText
                                : styles.wrongText,
                            ]}
                          >
                            {isCorrect ? '✓ Correct Answer' : '✗ Incorrect Answer'}
                          </Text>

                          <Text style={styles.answerText}>
                            Correct answer: {mcq.answer}
                          </Text>

                          <Text style={styles.explanationText}>
                            {mcq.explanation}
                          </Text>
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            ))}
          </View>
        )}

        {/* BOTTOM SECTION */}

        <View style={styles.bottomCard}>
          <Text style={styles.bottomTitle}>
            Keep Learning! 🚀
          </Text>

          <Text style={styles.bottomDescription}>
            Study each chapter, practise the questions and test your
            knowledge using MCQs.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => openResources('Previous-year paper')}
          >
            <Text style={styles.primaryButtonText}>
              Practise Previous Papers →
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  scrollContent: {
    padding: 18,
    paddingBottom: 40,
  },

  header: {
    padding: 18,
  },

  backButton: {
    marginBottom: 18,
  },

  backText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#343A40',
  },

  hero: {
    backgroundColor: '#18243A',
    borderRadius: 20,
    padding: 22,
    marginBottom: 18,
  },

  eyebrow: {
    color: '#A9B8D0',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 12,
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    marginBottom: 10,
  },

  subtitle: {
    color: '#D0D9E8',
    fontSize: 13,
    marginBottom: 16,
  },

  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  tag: {
    backgroundColor: '#34445F',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  tagText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  descriptionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 22,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#202B3C',
    marginBottom: 10,
  },

  description: {
    color: '#687386',
    fontSize: 14,
    lineHeight: 22,
  },

  mainSectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#202B3C',
    marginBottom: 14,
  },

  resourceGrid: {
    gap: 12,
    marginBottom: 26,
  },

  resourceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 17,
    borderWidth: 1,
    borderColor: '#E9ECF2',
  },

  resourceIcon: {
    fontSize: 25,
    marginBottom: 8,
  },

  resourceTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#263449',
  },

  resourceDescription: {
    fontSize: 12,
    color: '#7B8494',
    marginTop: 5,
  },

  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#E9ECF2',
    borderRadius: 12,
    padding: 4,
    marginBottom: 18,
  },

  tab: {
    flex: 1,
    paddingVertical: 11,
    alignItems: 'center',
    borderRadius: 9,
  },

  activeTab: {
    backgroundColor: '#FFFFFF',
  },

  tabText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#778194',
  },

  activeTabText: {
    color: '#263E70',
  },

  chapterCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E9ECF2',
  },

  chapterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },

  chapterNumber: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: '#EAF0FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  chapterNumberText: {
    color: '#3156A0',
    fontSize: 14,
    fontWeight: '800',
  },

  chapterHeadingContainer: {
    flex: 1,
  },

  chapterTitle: {
    color: '#273449',
    fontSize: 14,
    fontWeight: '800',
  },

  chapterDescription: {
    color: '#7B8494',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },

  importance: {
    color: '#3156A0',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 7,
  },

  expandIcon: {
    color: '#3156A0',
    fontSize: 24,
    fontWeight: '600',
    marginLeft: 8,
  },

  chapterBody: {
    padding: 13,
    paddingTop: 0,
  },

  topicCard: {
    backgroundColor: '#F7F8FC',
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
  },

  topicTitle: {
    color: '#253650',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 9,
  },

  topicExplanation: {
    color: '#657186',
    fontSize: 13,
    lineHeight: 21,
  },

  subHeading: {
    color: '#263D68',
    fontSize: 13,
    fontWeight: '800',
    marginTop: 16,
    marginBottom: 8,
  },

  bulletText: {
    color: '#596579',
    fontSize: 13,
    lineHeight: 21,
    marginBottom: 4,
  },

  formulaBox: {
    backgroundColor: '#EAF0FF',
    borderRadius: 9,
    padding: 12,
    marginBottom: 7,
  },

  formulaText: {
    color: '#24447C',
    fontSize: 13,
    fontWeight: '700',
  },

  applicationText: {
    color: '#596579',
    fontSize: 13,
    lineHeight: 21,
  },

  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 17,
    marginBottom: 14,
  },

  questionChapter: {
    color: '#263D68',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 16,
  },

  questionHeading: {
    color: '#263449',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 10,
  },

  questionText: {
    color: '#5E6A7D',
    fontSize: 13,
    lineHeight: 22,
    marginBottom: 8,
  },

  questionDivider: {
    height: 1,
    backgroundColor: '#E9ECF2',
    marginVertical: 15,
  },

  mcqChapterTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#263D68',
    marginBottom: 12,
  },

  mcqCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    marginBottom: 15,
  },

  mcqQuestion: {
    color: '#253449',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 22,
    marginBottom: 13,
  },

  optionButton: {
    borderWidth: 1,
    borderColor: '#E4E8F0',
    borderRadius: 10,
    padding: 12,
    marginBottom: 9,
    backgroundColor: '#FAFBFD',
  },

  selectedOption: {
    borderColor: '#456BB0',
    backgroundColor: '#EAF0FF',
  },

  correctOption: {
    borderColor: '#269B67',
    backgroundColor: '#E8F8F0',
  },

  wrongOption: {
    borderColor: '#D65A5A',
    backgroundColor: '#FFF0F0',
  },

  optionText: {
    color: '#566276',
    fontSize: 13,
  },

  selectedOptionText: {
    color: '#263D68',
    fontWeight: '700',
  },

  answerExplanation: {
    backgroundColor: '#F5F7FA',
    borderRadius: 10,
    padding: 12,
    marginTop: 5,
  },

  answerStatus: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 8,
  },

  correctText: {
    color: '#168454',
  },

  wrongText: {
    color: '#C44242',
  },

  answerText: {
    color: '#34435A',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
  },

  explanationText: {
    color: '#697589',
    fontSize: 12,
    lineHeight: 19,
  },

  bottomCard: {
    backgroundColor: '#EAF0FF',
    borderRadius: 17,
    padding: 20,
    marginTop: 16,
  },

  bottomTitle: {
    color: '#263D68',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },

  bottomDescription: {
    color: '#61718D',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 16,
  },

  primaryButton: {
    backgroundColor: '#3156A0',
    borderRadius: 11,
    padding: 14,
    alignItems: 'center',
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  emptyIcon: {
    fontSize: 45,
    marginBottom: 15,
  },

  emptyTitle: {
    color: '#263449',
    fontSize: 21,
    fontWeight: '800',
    marginBottom: 10,
  },

  emptyDescription: {
    color: '#758094',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 20,
  },
});
