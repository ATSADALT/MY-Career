import Editor from '@monaco-editor/react';
import { useRouter } from 'expo-router';
import {
    ArrowLeft,
    Code2,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';
import { useState } from 'react';

const languages = [
  { name: 'Python', id: 'python', version: '3.x' },
  { name: 'Java', id: 'java', version: '17' },
  { name: 'C', id: 'c', version: 'GCC' },
  { name: 'C++', id: 'cpp', version: 'G++' },
  { name: 'JavaScript', id: 'javascript', version: 'Node.js' },
];

const starterCode: Record<string, string> = {
  python: `# MY CAREER CODING LAB

a = int(input())
b = int(input())

result = a + b

print(result)
`,
  java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();

        System.out.println(a + b);
    }
}`,
  c: `#include <stdio.h>

int main() {
    int a, b;

    scanf("%d %d", &a, &b);

    printf("%d", a + b);

    return 0;
}`,
  cpp: `#include <iostream>
using namespace std;

int main() {
    int a, b;

    cin >> a >> b;

    cout << a + b;

    return 0;
}`,
  javascript: `const fs = require('fs');

const input = fs.readFileSync(0, 'utf8')
    .trim()
    .split(/\\s+/)
    .map(Number);

const result = input[0] + input[1];

console.log(result);
`,
};

export default function CodingLabWeb() {
  const router = useRouter();

  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(starterCode.python);
  const [input, setInput] = useState('12 30');
  const [output, setOutput] = useState(
    'Welcome to MY CAREER CODING LAB.\\nYour program output will appear here.'
  );

  const [running, setRunning] = useState(false);

  const changeLanguage = (id: string) => {
    setLanguage(id);
    setCode(starterCode[id]);
    setOutput('Language changed. Write your solution.');
  };

  const runCode = () => {
    setRunning(true);

    setOutput(
      'Code execution service is not connected yet.\\n\\n' +
      'Your code editor is ready. Next we will connect a secure ' +
      'Judge0 execution backend to compile and run your program.'
    );

    setRunning(false);
  };

  const resetCode = () => {
    setCode(starterCode[language]);
    setOutput('Code has been reset.');
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <button
          style={styles.backButton}
          onClick={() => router.back()}
        >
          <ArrowLeft size={17} /> Back
        </button>

        <div>
          <h2 style={styles.brand}>MY CAREER STUDENT</h2>
          <h1 style={styles.title}>Coding Lab ⌨️</h1>
        </div>

        <div style={styles.badge}>STUDENT CODING PLATFORM</div>
      </header>

      <main style={styles.main}>
        <section style={styles.challenge}>
          <div>
            <span style={styles.level}>BEGINNER CHALLENGE</span>
            <h2>Add Two Numbers</h2>
            <p>
              Read two integers and print their sum.
              Write your solution in your selected programming language.
            </p>
          </div>

          <div style={styles.example}>
            <div>
              <b>Sample Input</b>
              <pre>12 30</pre>
            </div>

            <div>
              <b>Expected Output</b>
              <pre>42</pre>
            </div>
          </div>
        </section>

        <section style={styles.workspace}>
          <div style={styles.toolbar}>
            <div style={styles.languageList}>
              {languages.map((item) => (
                <button
                  key={item.id}
                  onClick={() => changeLanguage(item.id)}
                  style={{
                    ...styles.languageButton,
                    ...(language === item.id
                      ? styles.activeLanguage
                      : {}),
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <button
              style={styles.resetButton}
              onClick={resetCode}
            >
              <RotateCcw size={15} /> Reset
            </button>
          </div>

          <div style={styles.editorHeader}>
            <span>
              <Code2 size={16} /> Code Editor
            </span>
            <span>MY CAREER WORKSPACE</span>
          </div>

          <div style={styles.editor}>
            <Editor
              height="430px"
              language={language}
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value || '')}
              options={{
                fontSize: 15,
                minimap: { enabled: false },
                automaticLayout: true,
                scrollBeyondLastLine: false,
                tabSize: 4,
                wordWrap: 'on',
                padding: { top: 16 },
              }}
            />
          </div>

          <div style={styles.inputArea}>
            <label>Program Input (stdin)</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.actions}>
            <button
              style={styles.runButton}
              onClick={runCode}
              disabled={running}
            >
              <Play size={17} />
              {running ? 'Preparing...' : 'Run Code'}
            </button>

            <span style={styles.secureText}>
              🔒 Secure execution will be connected next
            </span>
          </div>

          <div style={styles.outputPanel}>
            <div style={styles.outputHeader}>
              <Terminal size={17} />
              <b>Output Console</b>
            </div>

            <pre style={styles.output}>{output}</pre>
          </div>
        </section>
      </main>

      <footer style={styles.footer}>
        MY CAREER STUDENT · BUILT BY ATSADALT360
      </footer>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#F1F5F9',
    fontFamily: 'Arial, sans-serif',
    color: '#172554',
  },
  header: {
    background: '#FFFFFF',
    padding: '20px 4%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
    flexWrap: 'wrap',
    borderBottom: '1px solid #E2E8F0',
  },
  backButton: {
    display: 'flex',
    gap: 7,
    alignItems: 'center',
    padding: 10,
    border: 0,
    borderRadius: 8,
    cursor: 'pointer',
  },
  brand: {
    color: '#4F46E5',
    fontSize: 12,
    letterSpacing: 2,
  },
  title: {
    fontSize: 27,
    margin: '5px 0',
  },
  badge: {
    background: '#EEF2FF',
    color: '#4338CA',
    padding: 10,
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 'bold',
  },
  main: {
    maxWidth: 1250,
    margin: '25px auto',
    padding: '0 18px',
  },
  challenge: {
    background: '#FFFFFF',
    padding: 22,
    borderRadius: 14,
    marginBottom: 20,
  },
  level: {
    background: '#E0E7FF',
    color: '#4338CA',
    padding: 7,
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 'bold',
  },
  example: {
    display: 'flex',
    gap: 50,
    flexWrap: 'wrap',
    marginTop: 20,
  },
  workspace: {
    background: '#FFFFFF',
    borderRadius: 14,
    overflow: 'hidden',
    border: '1px solid #CBD5E1',
  },
  toolbar: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: 12,
    gap: 10,
    flexWrap: 'wrap',
  },
  languageList: {
    display: 'flex',
    gap: 7,
    flexWrap: 'wrap',
  },
  languageButton: {
    padding: '10px 15px',
    border: '1px solid #CBD5E1',
    borderRadius: 7,
    cursor: 'pointer',
    background: '#FFFFFF',
  },
  activeLanguage: {
    background: '#4338CA',
    color: '#FFFFFF',
    borderColor: '#4338CA',
  },
  resetButton: {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    border: '1px solid #CBD5E1',
    background: '#FFFFFF',
    padding: '10px 14px',
    borderRadius: 7,
    cursor: 'pointer',
  },
  editorHeader: {
    background: '#1E293B',
    color: '#FFFFFF',
    padding: 13,
    display: 'flex',
    justifyContent: 'space-between',
  },
  editor: {
    background: '#1E1E1E',
  },
  inputArea: {
    padding: 16,
  },
  input: {
    width: '100%',
    minHeight: 65,
    padding: 12,
    marginTop: 8,
    border: '1px solid #CBD5E1',
    borderRadius: 7,
    boxSizing: 'border-box',
  },
  actions: {
    padding: 15,
    display: 'flex',
    alignItems: 'center',
    gap: 15,
    flexWrap: 'wrap',
  },
  runButton: {
    display: 'flex',
    gap: 8,
    alignItems: 'center',
    background: '#4338CA',
    color: '#FFFFFF',
    border: 0,
    padding: '13px 24px',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  secureText: {
    color: '#64748B',
    fontSize: 12,
  },
  outputPanel: {
    background: '#0F172A',
    color: '#FFFFFF',
    padding: 18,
    minHeight: 140,
  },
  outputHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  output: {
    color: '#A7F3D0',
    whiteSpace: 'pre-wrap',
    fontSize: 13,
    marginTop: 15,
  },
  footer: {
    textAlign: 'center',
    padding: 25,
    color: '#64748B',
    fontSize: 11,
  },
};