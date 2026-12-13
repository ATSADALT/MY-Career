import { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const languages = ['Python', 'C', 'C++', 'Java', 'JavaScript'];

const starterCode: Record<string, string> = {
  Python: 'print("Hello World")',
  C: '#include <stdio.h>\n\nint main() {\n    printf("Hello World");\n    return 0;\n}',
  'C++': '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello World";\n    return 0;\n}',
  Java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello World");\n    }\n}',
  JavaScript: 'console.log("Hello World");',
};

const questions = [
  {
    id: 1,
    language: 'Python',
    topic: 'Basics',
    level: 'Beginner',
    title: 'Print Hello World',
    question: 'Which command prints Hello World in Python?',
    options: [
      'print("Hello World")',
      'echo("Hello World")',
      'console.log("Hello World")',
      'System.out.println("Hello World")',
    ],
    answer: 0,
    solution: 'print("Hello World")',
    explanation: 'Python uses the print() function to display output.',
  },
  {
    id: 2,
    language: 'Python',
    topic: 'Loops',
    level: 'Beginner',
    title: 'For Loop',
    question: 'How many times does this loop run: for i in range(5)?',
    options: ['4 times', '5 times', '6 times', 'Infinite times'],
    answer: 1,
    solution: 'for i in range(5):',
    explanation: 'range(5) generates 0, 1, 2, 3 and 4. Therefore, the loop runs five times.',
  },
  {
    id: 3,
    language: 'C',
    topic: 'Basics',
    level: 'Beginner',
    title: 'Print Statement',
    question: 'Which function displays output in C?',
    options: ['print()', 'cout', 'printf()', 'echo()'],
    answer: 2,
    solution: 'printf("Hello World");',
    explanation: 'The printf() function is used to display formatted output in C.',
  },
  {
    id: 4,
    language: 'C',
    topic: 'Loops',
    level: 'Beginner',
    title: 'Loop Keyword',
    question: 'Which of these is a loop in C?',
    options: ['repeat', 'foreach', 'while', 'display'],
    answer: 2,
    solution: 'while(condition) { }',
    explanation: 'C supports for, while and do-while loops.',
  },
  {
    id: 5,
    language: 'C++',
    topic: 'Basics',
    level: 'Beginner',
    title: 'Output Statement',
    question: 'Which statement displays output in C++?',
    options: ['printf()', 'cout', 'print()', 'echo'],
    answer: 1,
    solution: 'cout << "Hello World";',
    explanation: 'cout is the standard output stream in C++.',
  },
  {
    id: 6,
    language: 'Java',
    topic: 'Basics',
    level: 'Beginner',
    title: 'Main Method',
    question: 'Which method is the usual entry point of a Java application?',
    options: ['start()', 'run()', 'main()', 'execute()'],
    answer: 2,
    solution: 'public static void main(String[] args)',
    explanation: 'The main method is the standard entry point for a Java application.',
  },
  {
    id: 7,
    language: 'Java',
    topic: 'Loops',
    level: 'Beginner',
    title: 'Loop Types',
    question: 'Which of these is a loop in Java?',
    options: ['repeat', 'while', 'display', 'output'],
    answer: 1,
    solution: 'while(condition) { }',
    explanation: 'Java supports for, while and do-while loops.',
  },
  {
    id: 8,
    language: 'JavaScript',
    topic: 'Basics',
    level: 'Beginner',
    title: 'Console Output',
    question: 'Which command displays output in the browser console?',
    options: [
      'print()',
      'echo()',
      'console.log()',
      'System.out.println()',
    ],
    answer: 2,
    solution: 'console.log("Hello World");',
    explanation: 'console.log() prints messages to the JavaScript console.',
  },
  {
    id: 9,
    language: 'JavaScript',
    topic: 'Variables',
    level: 'Beginner',
    title: 'Declare Variable',
    question: 'Which keyword can declare a block-scoped variable in JavaScript?',
    options: ['int', 'let', 'string', 'define'],
    answer: 1,
    solution: 'let name = "Student";',
    explanation: 'The let keyword declares a block-scoped variable in JavaScript.',
  },
  {
    id: 10,
    language: 'Python',
    topic: 'Variables',
    level: 'Beginner',
    title: 'Variable Assignment',
    question: 'Which is a valid Python variable assignment?',
    options: [
      'int x = 10;',
      'x = 10',
      'let x = 10;',
      'var x := 10;',
    ],
    answer: 1,
    solution: 'x = 10',
    explanation: 'Python does not require a declaration keyword for ordinary variable assignment.',
  },
];

const topics = ['All Topics', 'Basics', 'Variables', 'Loops'];

export default function CodingPracticeScreen() {
  const [activeSection, setActiveSection] = useState('Questions');

  const [selectedLanguage, setSelectedLanguage] = useState('Python');
  const [selectedTopic, setSelectedTopic] = useState('All Topics');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [completedQuestions, setCompletedQuestions] = useState<number[]>([]);
  const [showSolution, setShowSolution] = useState(false);

  const [code, setCode] = useState(starterCode.Python);
  const [customInput, setCustomInput] = useState('');
  const [output, setOutput] = useState('');
  const [hasRunAttempt, setHasRunAttempt] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const filteredQuestions = questions.filter((item) => {
    const matchesLanguage = item.language === selectedLanguage;
    const matchesTopic =
      selectedTopic === 'All Topics' || item.topic === selectedTopic;

    return matchesLanguage && matchesTopic;
  });

  const currentQuestion = filteredQuestions[currentIndex];

  const selectLanguage = (language: string) => {
    setSelectedLanguage(language);
    setSelectedTopic('All Topics');
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowSolution(false);
    setCode(starterCode[language]);
    setOutput('');
    setHasRunAttempt(false);
  };

  const selectTopic = (topic: string) => {
    setSelectedTopic(topic);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowSolution(false);
  };

  const submitAnswer = () => {
    if (selectedAnswer === null || !currentQuestion) {
      return;
    }

    setShowSolution(true);

    if (
      selectedAnswer === currentQuestion.answer &&
      !completedQuestions.includes(currentQuestion.id)
    ) {
      setCompletedQuestions((previous) => [
        ...previous,
        currentQuestion.id,
      ]);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex((previous) => previous + 1);
    } else {
      setCurrentIndex(0);
    }

    setSelectedAnswer(null);
    setShowSolution(false);
  };

  // REAL ONLINE COMPILER CONNECTION
  const handleRunCode = async () => {
    if (!code.trim()) {
      Alert.alert('Empty Code', 'Please write some code before running it.');
      return;
    }

    const languageIds: Record<string, number> = {
      C: 50,
      'C++': 54,
      Java: 62,
      JavaScript: 63,
      Python: 71,
    };

    const languageId = languageIds[selectedLanguage];

    if (!languageId) {
      Alert.alert(
        'Unsupported Language',
        'Please select a supported language.'
      );
      return;
    }

    setIsRunning(true);
    setHasRunAttempt(false);
    setOutput('Submitting your code to the compiler...');

    try {
      const submissionResponse = await fetch(
        'https://ce.judge0.com/submissions?base64_encoded=false&wait=false',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            source_code: code,
            language_id: languageId,
            stdin: customInput,
          }),
        }
      );

      if (!submissionResponse.ok) {
        throw new Error(
          `Compiler submission failed (HTTP ${submissionResponse.status}).`
        );
      }

      const submission = await submissionResponse.json();

      if (!submission.token) {
        throw new Error(
          'The compiler did not return a submission token.'
        );
      }

      let result: any = null;

      for (let attempt = 0; attempt < 30; attempt++) {
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const resultResponse = await fetch(
          `https://ce.judge0.com/submissions/${submission.token}?base64_encoded=false`
        );

        if (!resultResponse.ok) {
          throw new Error(
            `Could not retrieve the execution result (HTTP ${resultResponse.status}).`
          );
        }

        result = await resultResponse.json();

        // Status 1 = In Queue.
        // Status 2 = Processing.
        // Status 3 or higher = Execution finished.
        if (result.status && result.status.id > 2) {
          break;
        }
      }

      if (!result || !result.status || result.status.id <= 2) {
        setOutput(
          'The compiler is taking longer than expected. Please try running your code again.'
        );
        setHasRunAttempt(true);
        return;
      }

      const outputParts = [
        `Status: ${result.status.description || 'Finished'}`,
        result.stdout ? `Output:\n${result.stdout}` : '',
        result.compile_output
          ? `Compilation Error:\n${result.compile_output}`
          : '',
        result.stderr ? `Runtime Error:\n${result.stderr}` : '',
        result.message ? `Message:\n${result.message}` : '',
        result.time ? `Execution Time: ${result.time} seconds` : '',
        result.memory ? `Memory Used: ${result.memory} KB` : '',
      ].filter(Boolean);

      setOutput(
        outputParts.length > 0
          ? outputParts.join('\n\n')
          : 'Execution finished. The program did not produce any output.'
      );

      setHasRunAttempt(true);
    } catch (error: any) {
      setOutput(
        error?.message ||
          'Unable to connect to the compiler. Check your internet connection and try again.'
      );

      setHasRunAttempt(true);
    } finally {
      setIsRunning(false);
    }
  };

  const correctCount = completedQuestions.length;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerIcon}>💻</Text>

          <Text style={styles.headerTitle}>
            Coding Practice
          </Text>

          <Text style={styles.headerSubtitle}>
            Learn programming and practise writing real code.
          </Text>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeSection === 'Questions' && styles.activeTab,
            ]}
            onPress={() => setActiveSection('Questions')}
          >
            <Text
              style={[
                styles.tabText,
                activeSection === 'Questions' && styles.activeTabText,
              ]}
            >
              📝 Practice Questions
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabButton,
              activeSection === 'Editor' && styles.activeTab,
            ]}
            onPress={() => setActiveSection('Editor')}
          >
            <Text
              style={[
                styles.tabText,
                activeSection === 'Editor' && styles.activeTabText,
              ]}
            >
              👨‍💻 Code Editor
            </Text>
          </TouchableOpacity>
        </View>

        {activeSection === 'Questions' ? (
          <>
            <View style={styles.progressCard}>
              <Text style={styles.progressTitle}>
                Your Learning Progress
              </Text>

              <Text style={styles.progressNumber}>
                {correctCount} Questions Completed
              </Text>

              <View style={styles.progressBackground}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${(correctCount / questions.length) * 100}%`,
                    },
                  ]}
                />
              </View>

              <Text style={styles.progressHint}>
                Keep practising and improve your coding skills!
              </Text>
            </View>

            <Text style={styles.sectionTitle}>
              Select Programming Language
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.horizontalScroll}
            >
              {languages.map((language) => (
                <TouchableOpacity
                  key={language}
                  style={[
                    styles.languageButton,
                    selectedLanguage === language &&
                      styles.selectedLanguage,
                  ]}
                  onPress={() => selectLanguage(language)}
                >
                  <Text
                    style={[
                      styles.languageText,
                      selectedLanguage === language &&
                        styles.selectedLanguageText,
                    ]}
                  >
                    {language}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.sectionTitle}>
              Select Topic
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.horizontalScroll}
            >
              {topics.map((topic) => (
                <TouchableOpacity
                  key={topic}
                  style={[
                    styles.topicButton,
                    selectedTopic === topic && styles.selectedTopic,
                  ]}
                  onPress={() => selectTopic(topic)}
                >
                  <Text
                    style={[
                      styles.topicText,
                      selectedTopic === topic && styles.selectedTopicText,
                    ]}
                  >
                    {topic}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.questionCard}>
              <View style={styles.questionHeader}>
                <Text style={styles.questionNumber}>
                  Question {currentQuestion ? currentIndex + 1 : 0}
                  {' / '}
                  {filteredQuestions.length}
                </Text>

                <Text style={styles.levelBadge}>
                  Beginner
                </Text>
              </View>

              {currentQuestion ? (
                <>
                  <Text style={styles.questionTitle}>
                    {currentQuestion.title}
                  </Text>

                  <Text style={styles.questionText}>
                    {currentQuestion.question}
                  </Text>

                  {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = currentQuestion.answer === index;

                    let optionStyle = styles.optionButton;

                    if (showSolution && isCorrect) {
                      optionStyle = styles.correctOption;
                    } else if (showSolution && isSelected && !isCorrect) {
                      optionStyle = styles.wrongOption;
                    } else if (isSelected) {
                      optionStyle = styles.selectedOption;
                    }

                    return (
                      <TouchableOpacity
                        key={index}
                        style={optionStyle}
                        disabled={showSolution}
                        onPress={() => setSelectedAnswer(index)}
                      >
                        <Text style={styles.optionText}>
                          {String.fromCharCode(65 + index)}. {option}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}

                  {showSolution && (
                    <View style={styles.explanationBox}>
                      <Text style={styles.explanationTitle}>
                        {selectedAnswer === currentQuestion.answer
                          ? '✅ Correct Answer!'
                          : '❌ Incorrect Answer'}
                      </Text>

                      <Text style={styles.explanationText}>
                        {currentQuestion.explanation}
                      </Text>

                      <Text style={styles.solutionTitle}>
                        Correct Code:
                      </Text>

                      <Text style={styles.solutionCode}>
                        {currentQuestion.solution}
                      </Text>
                    </View>
                  )}

                  {!showSolution ? (
                    <TouchableOpacity
                      style={[
                        styles.submitButton,
                        selectedAnswer === null && styles.disabledButton,
                      ]}
                      onPress={submitAnswer}
                      disabled={selectedAnswer === null}
                    >
                      <Text style={styles.submitButtonText}>
                        Check Answer
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={styles.nextButton}
                      onPress={nextQuestion}
                    >
                      <Text style={styles.submitButtonText}>
                        Next Question →
                      </Text>
                    </TouchableOpacity>
                  )}
                </>
              ) : (
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyIcon}>📚</Text>

                  <Text style={styles.emptyTitle}>
                    More Questions Coming Soon
                  </Text>

                  <Text style={styles.emptyText}>
                    We are preparing more questions for this language and
                    topic. Please select another topic or language.
                  </Text>
                </View>
              )}
            </View>
          </>
        ) : (
          <View style={styles.editorContainer}>
            <Text style={styles.editorHeading}>
              Online Code Editor
            </Text>

            <Text style={styles.editorDescription}>
              Write your program, provide input and run it using our online compiler.
            </Text>

            <Text style={styles.sectionTitle}>
              Choose Programming Language
            </Text>

            <View style={styles.editorLanguageGrid}>
              {languages.map((language) => (
                <TouchableOpacity
                  key={language}
                  style={[
                    styles.editorLanguageButton,
                    selectedLanguage === language &&
                      styles.selectedLanguage,
                  ]}
                  onPress={() => selectLanguage(language)}
                >
                  <Text
                    style={[
                      styles.languageText,
                      selectedLanguage === language &&
                        styles.selectedLanguageText,
                    ]}
                  >
                    {language}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.editorCard}>
              <View style={styles.editorTopBar}>
                <Text style={styles.editorLabel}>
                  ✏️ Write Your Code
                </Text>

                <Text style={styles.editorLanguageLabel}>
                  {selectedLanguage}
                </Text>
              </View>

              <TextInput
                style={styles.codeInput}
                multiline
                textAlignVertical="top"
                value={code}
                onChangeText={(text) => {
                  setCode(text);
                  setOutput('');
                  setHasRunAttempt(false);
                }}
                autoCapitalize="none"
                autoCorrect={false}
                spellCheck={false}
                placeholder="Write your code here..."
                placeholderTextColor="#94A3B8"
              />

              <Text style={styles.inputLabel}>
                Custom Input (Optional)
              </Text>

              <TextInput
                style={styles.customInput}
                multiline
                textAlignVertical="top"
                value={customInput}
                onChangeText={setCustomInput}
                autoCapitalize="none"
                placeholder="Enter input for your program..."
                placeholderTextColor="#94A3B8"
              />

              <TouchableOpacity
                style={[
                  styles.runButton,
                  isRunning && { opacity: 0.6 },
                ]}
                onPress={handleRunCode}
                disabled={isRunning}
              >
                <Text style={styles.runButtonText}>
                  {isRunning ? '⏳ Running...' : '▶ Run Code'}
                </Text>
              </TouchableOpacity>

              <View style={styles.outputCard}>
                <Text style={styles.outputHeading}>
                  📟 Program Output
                </Text>

                <Text style={styles.outputText}>
                  {isRunning
                    ? output
                    : hasRunAttempt
                      ? output
                      : 'Your program output will appear here after you run your code.'}
                </Text>
              </View>
            </View>

            <View style={styles.tipCard}>
              <Text style={styles.tipTitle}>
                💡 Coding Tip
              </Text>

              <Text style={styles.tipText}>
                Start by writing a simple Hello World program. Then practise
                variables, conditions, loops and functions.
              </Text>
            </View>

            <View style={styles.noticeCard}>
              <Text style={styles.noticeTitle}>
                ℹ️ About Code Execution
              </Text>

              <Text style={styles.noticeText}>
                Your code is sent to the Judge0 online compiler for execution.
                Do not enter passwords, API keys or other private information
                in your programs.
              </Text>
            </View>
          </View>
        )}

        <View style={{ height: 35 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  header: {
    backgroundColor: '#1D4ED8',
    padding: 25,
    paddingTop: 45,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    color: '#DBEAFE',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 5,
    borderRadius: 12,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 13,
    alignItems: 'center',
    borderRadius: 9,
  },
  activeTab: {
    backgroundColor: '#1D4ED8',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    margin: 18,
    padding: 18,
    borderRadius: 15,
    elevation: 2,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  progressNumber: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 12,
  },
  progressBackground: {
    height: 10,
    backgroundColor: '#DBEAFE',
    borderRadius: 10,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: 10,
    backgroundColor: '#2563EB',
    borderRadius: 10,
  },
  progressHint: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginHorizontal: 18,
    marginTop: 15,
    marginBottom: 12,
  },
  horizontalScroll: {
    paddingLeft: 18,
    marginBottom: 10,
  },
  languageButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  selectedLanguage: {
    backgroundColor: '#1D4ED8',
    borderColor: '#1D4ED8',
  },
  languageText: {
    color: '#475569',
    fontWeight: '600',
    fontSize: 12,
  },
  selectedLanguageText: {
    color: '#FFFFFF',
  },
  topicButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 18,
    marginRight: 9,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedTopic: {
    backgroundColor: '#DBEAFE',
    borderColor: '#2563EB',
  },
  topicText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '600',
  },
  selectedTopicText: {
    color: '#1D4ED8',
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    margin: 18,
    padding: 18,
    borderRadius: 16,
    elevation: 2,
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  questionNumber: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
  },
  levelBadge: {
    backgroundColor: '#DCFCE7',
    color: '#166534',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
    fontSize: 11,
    overflow: 'hidden',
    fontWeight: 'bold',
  },
  questionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 22,
  },
  questionText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 17,
  },
  optionButton: {
    padding: 14,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedOption: {
    backgroundColor: '#DBEAFE',
    borderColor: '#2563EB',
    borderWidth: 2,
    padding: 13,
    borderRadius: 10,
    marginBottom: 10,
  },
  correctOption: {
    backgroundColor: '#DCFCE7',
    borderColor: '#16A34A',
    borderWidth: 2,
    padding: 13,
    borderRadius: 10,
    marginBottom: 10,
  },
  wrongOption: {
    backgroundColor: '#FEE2E2',
    borderColor: '#DC2626',
    borderWidth: 2,
    padding: 13,
    borderRadius: 10,
    marginBottom: 10,
  },
  optionText: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#1D4ED8',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    opacity: 0.45,
  },
  nextButton: {
    backgroundColor: '#047857',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  explanationBox: {
    backgroundColor: '#F0FDF4',
    padding: 14,
    borderRadius: 10,
    marginTop: 12,
  },
  explanationTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#166534',
  },
  explanationText: {
    color: '#475569',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  solutionTitle: {
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 12,
    fontSize: 13,
  },
  solutionCode: {
    backgroundColor: '#E2E8F0',
    padding: 12,
    borderRadius: 7,
    marginTop: 7,
    color: '#1E293B',
    fontSize: 13,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyIcon: {
    fontSize: 35,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 12,
    textAlign: 'center',
  },
  emptyText: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
  },
  editorContainer: {
    paddingBottom: 10,
  },
  editorHeading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    marginHorizontal: 18,
    marginTop: 12,
  },
  editorDescription: {
    fontSize: 13,
    color: '#64748B',
    marginHorizontal: 18,
    marginTop: 7,
    lineHeight: 20,
  },
  editorLanguageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 18,
    marginBottom: 10,
    gap: 8,
  },
  editorLanguageButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  editorCard: {
    backgroundColor: '#FFFFFF',
    margin: 18,
    padding: 14,
    borderRadius: 15,
    elevation: 2,
  },
  editorTopBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  editorLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  editorLanguageLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  codeInput: {
    minHeight: 240,
    backgroundColor: '#0F172A',
    color: '#E2E8F0',
    borderRadius: 10,
    padding: 15,
    fontSize: 14,
    lineHeight: 22,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    textAlignVertical: 'top',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 18,
    marginBottom: 9,
  },
  customInput: {
    minHeight: 85,
    backgroundColor: '#F1F5F9',
    borderRadius: 9,
    padding: 12,
    color: '#1E293B',
    fontSize: 14,
    textAlignVertical: 'top',
  },
  runButton: {
    backgroundColor: '#047857',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18,
  },
  runButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  outputCard: {
    backgroundColor: '#0F172A',
    padding: 15,
    borderRadius: 10,
    marginTop: 18,
  },
  outputHeading: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  outputText: {
    color: '#CBD5E1',
    fontSize: 13,
    lineHeight: 21,
  },
  tipCard: {
    backgroundColor: '#EFF6FF',
    marginHorizontal: 18,
    padding: 17,
    borderRadius: 13,
    marginBottom: 15,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1D4ED8',
  },
  tipText: {
    color: '#1E40AF',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
  noticeCard: {
    backgroundColor: '#FEF3C7',
    marginHorizontal: 18,
    padding: 16,
    borderRadius: 12,
  },
  noticeTitle: {
    color: '#92400E',
    fontWeight: 'bold',
    fontSize: 14,
  },
  noticeText: {
    color: '#78350F',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
  },
});