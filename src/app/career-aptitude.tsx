import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type Career = {
  id: string;
  title: string;
  description: string;
  skills: string;
};

type Option = {
  text: string;
  careers: string[];
};

type Question = {
  question: string;
  subtitle: string;
  options: Option[];
};

const CAREERS: Career[] = [
  {
    id: 'technology',
    title: 'Software Developer',
    description:
      'You may enjoy creating applications, websites and software solutions using technology.',
    skills: 'Programming, logical thinking, problem-solving and debugging.',
  },
  {
    id: 'data',
    title: 'Data Analyst',
    description:
      'You may enjoy studying information, identifying patterns and helping people make decisions using data.',
    skills: 'Excel, SQL, statistics, data visualisation and analytical thinking.',
  },
  {
    id: 'design',
    title: 'UI/UX Designer',
    description:
      'You may enjoy combining creativity and technology to design useful and attractive digital experiences.',
    skills: 'Design thinking, Figma, creativity, user research and communication.',
  },
  {
    id: 'business',
    title: 'Business Manager',
    description:
      'You may enjoy planning projects, organising teams and helping organisations achieve their goals.',
    skills: 'Leadership, planning, decision-making and teamwork.',
  },
  {
    id: 'people',
    title: 'Human Resources Specialist',
    description:
      'You may enjoy working with people, supporting employees and helping teams grow.',
    skills: 'Communication, empathy, organisation and problem-solving.',
  },
  {
    id: 'finance',
    title: 'Financial Analyst',
    description:
      'You may enjoy understanding money, analysing financial information and planning budgets.',
    skills: 'Financial literacy, Excel, accounting and analytical thinking.',
  },
];

const QUESTIONS: Question[] = [
  {
    question: 'Which activity interests you the most?',
    subtitle: 'Choose the activity you would enjoy doing.',
    options: [
      { text: 'Building websites or apps', careers: ['technology'] },
      { text: 'Analysing numbers and information', careers: ['data', 'finance'] },
      { text: 'Creating designs and artwork', careers: ['design'] },
      { text: 'Organising people and projects', careers: ['business', 'people'] },
    ],
  },
  {
    question: 'Which subject do you enjoy most?',
    subtitle: 'Think about your favourite area of study.',
    options: [
      { text: 'Computer Science and Technology', careers: ['technology'] },
      { text: 'Mathematics and Statistics', careers: ['data', 'finance'] },
      { text: 'Arts and Creative Subjects', careers: ['design'] },
      { text: 'Business and Social Studies', careers: ['business', 'people'] },
    ],
  },
  {
    question: 'What is your biggest strength?',
    subtitle: 'Choose the strength that describes you best.',
    options: [
      { text: 'Solving logical problems', careers: ['technology', 'data'] },
      { text: 'Understanding numbers and details', careers: ['data', 'finance'] },
      { text: 'Thinking creatively', careers: ['design'] },
      { text: 'Helping and motivating people', careers: ['people', 'business'] },
    ],
  },
  {
    question: 'How do you prefer to work?',
    subtitle: 'Think about your ideal working environment.',
    options: [
      { text: 'Independently on technical tasks', careers: ['technology', 'data'] },
      { text: 'With numbers and reports', careers: ['data', 'finance'] },
      { text: 'With creative freedom', careers: ['design'] },
      { text: 'With a team of people', careers: ['business', 'people'] },
    ],
  },
  {
    question: 'Which problem would you enjoy solving?',
    subtitle: 'Choose the challenge that sounds most interesting.',
    options: [
      { text: 'Fixing a software or computer problem', careers: ['technology'] },
      { text: 'Finding trends in a large dataset', careers: ['data'] },
      { text: 'Improving the look of an application', careers: ['design'] },
      { text: 'Solving a team or business challenge', careers: ['business', 'people'] },
    ],
  },
  {
    question: 'What motivates you most?',
    subtitle: 'Choose what makes you feel excited.',
    options: [
      { text: 'Creating something using technology', careers: ['technology'] },
      { text: 'Finding accurate answers using data', careers: ['data', 'finance'] },
      { text: 'Making something beautiful and useful', careers: ['design'] },
      { text: 'Making a positive difference for people', careers: ['people', 'business'] },
    ],
  },
  {
    question: 'Which skill would you most like to develop?',
    subtitle: 'Think about the skill you want to improve.',
    options: [
      { text: 'Programming and coding', careers: ['technology'] },
      { text: 'Data analysis and mathematics', careers: ['data', 'finance'] },
      { text: 'Graphic and digital design', careers: ['design'] },
      { text: 'Leadership and communication', careers: ['business', 'people'] },
    ],
  },
  {
    question: 'What kind of project sounds exciting?',
    subtitle: 'Imagine choosing your own project.',
    options: [
      { text: 'Developing a mobile application', careers: ['technology'] },
      { text: 'Creating a business performance report', careers: ['data', 'finance'] },
      { text: 'Designing a website interface', careers: ['design'] },
      { text: 'Managing a student or business team', careers: ['business', 'people'] },
    ],
  },
  {
    question: 'How do you usually make decisions?',
    subtitle: 'Choose the approach closest to your style.',
    options: [
      { text: 'Using logic and technical reasoning', careers: ['technology'] },
      { text: 'Using facts, figures and evidence', careers: ['data', 'finance'] },
      { text: 'Using imagination and fresh ideas', careers: ['design'] },
      { text: 'Discussing ideas with other people', careers: ['business', 'people'] },
    ],
  },
  {
    question: 'Which workplace sounds best?',
    subtitle: 'Imagine your ideal future workplace.',
    options: [
      { text: 'A software or technology company', careers: ['technology'] },
      { text: 'A research or financial organisation', careers: ['data', 'finance'] },
      { text: 'A creative or design studio', careers: ['design'] },
      { text: 'A company focused on people and management', careers: ['business', 'people'] },
    ],
  },
  {
    question: 'What would you most like to achieve?',
    subtitle: 'Think about your long-term goal.',
    options: [
      { text: 'Build useful digital products', careers: ['technology'] },
      { text: 'Help organisations make better decisions', careers: ['data', 'finance'] },
      { text: 'Create memorable user experiences', careers: ['design'] },
      { text: 'Lead teams and help people succeed', careers: ['business', 'people'] },
    ],
  },
  {
    question: 'Which statement describes you best?',
    subtitle: 'Choose the statement that feels most natural.',
    options: [
      { text: 'I enjoy technology and solving problems.', careers: ['technology'] },
      { text: 'I enjoy numbers, facts and analysis.', careers: ['data', 'finance'] },
      { text: 'I enjoy creativity and visual ideas.', careers: ['design'] },
      { text: 'I enjoy people, teamwork and leadership.', careers: ['business', 'people'] },
    ],
  },
];

export default function CareerAptitudeScreen() {
  const handleScreenBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const question = QUESTIONS[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;

  const selectAnswer = (optionIndex: number) => {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: optionIndex,
    }));
  };

  const goNext = () => {
    if (selectedAnswer === undefined) {
      Alert.alert('Select an answer', 'Please choose an option to continue.');
      return;
    }

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
    } else {
      setShowResults(true);
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  };

  const getResults = () => {
    const scores: Record<string, number> = {};

    Object.entries(answers).forEach(([questionIndex, optionIndex]) => {
      const selectedOption =
        QUESTIONS[Number(questionIndex)].options[optionIndex];

      selectedOption.careers.forEach((careerId) => {
        scores[careerId] = (scores[careerId] || 0) + 1;
      });
    });

    return CAREERS
      .map((career) => ({
        ...career,
        score: scores[career.id] || 0,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  };

  const restartTest = () => {
    setAnswers({});
    setCurrentQuestion(0);
    setShowResults(false);
  };

  if (showResults) {
    const results = getResults();
    const highestScore = results[0]?.score || 1;

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.globalBackHeader}>
            <TouchableOpacity
              style={styles.globalBackButton}
              onPress={handleScreenBack}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Text style={styles.globalBackArrow}>←</Text>
              <Text style={styles.globalBackText}>Back</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.resultHeader}>
            <Text style={styles.resultEmoji}>🎉</Text>
            <Text style={styles.resultEyebrow}>YOUR ASSESSMENT RESULTS</Text>
            <Text style={styles.resultTitle}>Discover Your Career Matches!</Text>
            <Text style={styles.resultSubtitle}>
              Based on your answers, here are three career paths you may want
              to explore.
            </Text>
          </View>

          <View style={styles.scoreCard}>
            <Text style={styles.scoreNumber}>{QUESTIONS.length}</Text>
            <Text style={styles.scoreLabel}>Questions completed</Text>
          </View>

          <Text style={styles.sectionTitle}>Your top career matches</Text>

          {results.map((career, index) => {
            const percentage = Math.round(
              (career.score / highestScore) * 100,
            );

            return (
              <View key={career.id} style={styles.resultCard}>
                <View style={styles.resultRankRow}>
                  <Text style={styles.rank}>
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                    {'  '}Match {index + 1}
                  </Text>
                  <Text style={styles.matchPercent}>
                    {percentage}%
                  </Text>
                </View>

                <Text style={styles.careerTitle}>{career.title}</Text>
                <Text style={styles.careerDescription}>
                  {career.description}
                </Text>

                <Text style={styles.skillsHeading}>Skills to develop</Text>
                <Text style={styles.skillsText}>{career.skills}</Text>

                <View style={styles.matchTrack}>
                  <View
                    style={[
                      styles.matchFill,
                      { width: `${percentage}%` },
                    ]}
                  />
                </View>
              </View>
            );
          })}

          <View style={styles.disclaimerCard}>
            <Text style={styles.disclaimerTitle}>Important note</Text>
            <Text style={styles.disclaimerText}>
              These are exploratory suggestions based on your selected
              answers, not a scientifically validated aptitude assessment
              or a guarantee of career success. Explore different fields
              before making a career decision.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.restartButton}
            onPress={restartTest}
          >
            <Text style={styles.restartButtonText}>Retake Assessment ↻</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.globalBackHeader}>
          <TouchableOpacity
            style={styles.globalBackButton}
            onPress={handleScreenBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.globalBackArrow}>←</Text>
            <Text style={styles.globalBackText}>Back</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>KNOW YOURSELF BETTER</Text>
          <Text style={styles.title}>Career Aptitude Test</Text>
          <Text style={styles.subtitle}>
            Answer these questions to discover career paths that may suit
            your interests and strengths.
          </Text>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressLabels}>
            <Text style={styles.progressText}>
              Question {currentQuestion + 1} of {QUESTIONS.length}
            </Text>
            <Text style={styles.progressPercent}>
              {Math.round(progress)}%
            </Text>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${progress}%` }]}
            />
          </View>
        </View>

        <View style={styles.questionCard}>
          <Text style={styles.questionNumber}>
            QUESTION {currentQuestion + 1}
          </Text>

          <Text style={styles.questionTitle}>
            {question.question}
          </Text>

          <Text style={styles.questionSubtitle}>
            {question.subtitle}
          </Text>

          <View style={styles.options}>
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;

              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.optionButton,
                    isSelected && styles.optionSelected,
                  ]}
                  onPress={() => selectAnswer(index)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.optionCircle,
                      isSelected && styles.optionCircleSelected,
                    ]}
                  >
                    {isSelected && <View style={styles.optionDot} />}
                  </View>

                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.optionTextSelected,
                    ]}
                  >
                    {option.text}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.navigation}>
          {currentQuestion > 0 ? (
            <TouchableOpacity
              style={styles.backButton}
              onPress={goBack}
            >
              <Text style={styles.backButtonText}>← Back</Text>
            </TouchableOpacity>
          ) : (
            <View />
          )}

          <TouchableOpacity
            style={styles.nextButton}
            onPress={goNext}
          >
            <Text style={styles.nextButtonText}>
              {currentQuestion === QUESTIONS.length - 1
                ? 'See My Results'
                : 'Next Question →'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          MY CAREER • Every answer helps you explore your future.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  globalBackHeader: {
    marginBottom: 10,
  },
  globalBackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    minHeight: 42,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  globalBackArrow: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '600',
    marginRight: 6,
    lineHeight: 20,
  },
  globalBackText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  container: {
    flex: 1,
    backgroundColor: '#F4F6FC',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    backgroundColor: '#172E63',
    padding: 22,
    borderRadius: 20,
    marginBottom: 20,
  },
  eyebrow: {
    color: '#F5C75E',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    marginTop: 12,
  },
  subtitle: {
    color: '#DCE5F5',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 9,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 15,
    marginBottom: 18,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 11,
  },
  progressText: {
    color: '#526078',
    fontSize: 13,
    fontWeight: '700',
  },
  progressPercent: {
    color: '#173B78',
    fontSize: 14,
    fontWeight: '800',
  },
  progressTrack: {
    height: 9,
    backgroundColor: '#E8ECF3',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#D5A83F',
    borderRadius: 10,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 19,
    elevation: 2,
  },
  questionNumber: {
    color: '#9A741E',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  questionTitle: {
    color: '#17243A',
    fontSize: 21,
    fontWeight: '800',
    lineHeight: 29,
    marginTop: 12,
  },
  questionSubtitle: {
    color: '#778196',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 20,
  },
  options: {
    gap: 11,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F8FC',
    borderWidth: 1,
    borderColor: '#E4E8F0',
    padding: 15,
    borderRadius: 12,
  },
  optionSelected: {
    backgroundColor: '#EDF2FF',
    borderColor: '#3159A5',
  },
  optionCircle: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#A5AEC0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionCircleSelected: {
    borderColor: '#3159A5',
  },
  optionDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#3159A5',
  },
  optionText: {
    color: '#46536A',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
    lineHeight: 19,
  },
  optionTextSelected: {
    color: '#173B78',
    fontWeight: '800',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    gap: 10,
  },
  backButton: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 11,
    backgroundColor: '#E6EAF2',
  },
  backButtonText: {
    color: '#42516B',
    fontWeight: '800',
    fontSize: 13,
  },
  nextButton: {
    backgroundColor: '#173B78',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 11,
    flex: 1,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  footer: {
    color: '#929BAA',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 25,
  },
  resultHeader: {
    backgroundColor: '#172E63',
    borderRadius: 20,
    padding: 23,
    alignItems: 'center',
  },
  resultEmoji: {
    fontSize: 42,
    marginBottom: 10,
  },
  resultEyebrow: {
    color: '#F5C75E',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  resultTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 10,
  },
  resultSubtitle: {
    color: '#DCE5F5',
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 9,
  },
  scoreCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 17,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 23,
  },
  scoreNumber: {
    color: '#173B78',
    fontSize: 30,
    fontWeight: '900',
  },
  scoreLabel: {
    color: '#778196',
    fontSize: 12,
    marginTop: 3,
  },
  sectionTitle: {
    color: '#17243A',
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 13,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginBottom: 13,
    elevation: 2,
  },
  resultRankRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rank: {
    color: '#9A741E',
    fontSize: 12,
    fontWeight: '800',
  },
  matchPercent: {
    color: '#237444',
    fontSize: 14,
    fontWeight: '900',
  },
  careerTitle: {
    color: '#17243A',
    fontSize: 19,
    fontWeight: '800',
    marginTop: 12,
  },
  careerDescription: {
    color: '#657087',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  skillsHeading: {
    color: '#24477F',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 15,
  },
  skillsText: {
    color: '#657087',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },
  matchTrack: {
    height: 7,
    backgroundColor: '#E8ECF3',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 15,
  },
  matchFill: {
    height: '100%',
    backgroundColor: '#D5A83F',
    borderRadius: 10,
  },
  disclaimerCard: {
    backgroundColor: '#FFF6E5',
    borderRadius: 13,
    padding: 16,
    marginTop: 7,
  },
  disclaimerTitle: {
    color: '#805B0B',
    fontSize: 13,
    fontWeight: '800',
  },
  disclaimerText: {
    color: '#805B0B',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },
  restartButton: {
    backgroundColor: '#173B78',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  restartButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
