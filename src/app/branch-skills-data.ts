
export type Lesson = {
  id: string;
  title: string;
  explanation: string;
  keyPoints: string[];
  example: string;
  exercise: string;
  interviewQuestions: string[];
};

export type Module = {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  quiz: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
  }[];
};

export type SkillCourse = {
  id: string;
  title: string;
  branch: string;
  level: string;
  duration: string;
  description: string;
  prerequisites: string[];
  modules: Module[];
  projects: {
    title: string;
    description: string;
    requirements: string[];
    outcome: string;
  }[];
};

export const eceCourses: SkillCourse[] = [
  // --------------------------------------------------
  // 1. C PROGRAMMING
  // --------------------------------------------------
  {
    id: 'c-programming',
    title: 'C Programming',
    branch: 'ECE',
    level: 'Beginner',
    duration: '4 Weeks',
    description:
      'Learn C programming from the fundamentals to structured programming, memory management and electronics-related applications.',
    prerequisites: ['Basic computer knowledge', 'Logical thinking'],
    modules: [
      {
        id: 'c-module-1',
        title: 'Introduction to C Programming',
        description: 'Understand programming fundamentals and write your first C program.',
        lessons: [
          {
            id: 'c-1-1',
            title: 'What is Programming?',
            explanation:
              'Programming is the process of writing instructions that tell a computer how to perform a task. A program takes input, processes information and produces output. C is a general-purpose, procedural programming language widely used in embedded systems, operating systems and electronics.',
            keyPoints: [
              'A program is a sequence of instructions.',
              'C is a compiled programming language.',
              'The compiler translates source code into machine code.',
              'C is useful for low-level and embedded programming.',
            ],
            example:
              '#include <stdio.h>\n\nint main() {\n    printf("Hello, ECE Students!");\n    return 0;\n}',
            exercise: 'Write a C program that displays your name, college and engineering branch.',
            interviewQuestions: [
              'What is programming?',
              'What is the C programming language?',
              'Why is C used in embedded systems?',
            ],
          },
          {
            id: 'c-1-2',
            title: 'Structure of a C Program',
            explanation:
              'A C program normally contains header files, the main function, declarations, executable statements and a return statement. Program execution begins from main(). Header files provide declarations for library functions.',
            keyPoints: [
              '#include includes header files.',
              'main() is the usual entry point.',
              'Statements normally end with a semicolon.',
              'Braces define a block of code.',
            ],
            example:
              '#include <stdio.h>\n\nint main() {\n    int number = 10;\n    printf("Number = %d", number);\n    return 0;\n}',
            exercise: 'Create a program that prints three different messages on separate lines.',
            interviewQuestions: [
              'What is the purpose of main()?',
              'Why do we use stdio.h?',
              'What is the purpose of return 0?',
            ],
          },
          {
            id: 'c-1-3',
            title: 'Variables and Data Types',
            explanation:
              'Variables are named memory locations used to store values. C provides data types such as int for integers, float for decimal values, char for characters and double for higher-precision floating-point values.',
            keyPoints: [
              'int stores integer values.',
              'float stores decimal values.',
              'char stores a character.',
              'Variables must be declared before normal use.',
              'sizeof() returns the size of a type or object.',
            ],
            example:
              '#include <stdio.h>\n\nint main() {\n    int age = 20;\n    float voltage = 5.0f;\n    char grade = \'A\';\n\n    printf("%d %.2f %c", age, voltage, grade);\n    return 0;\n}',
            exercise: 'Create variables for voltage, current, resistance and calculate power.',
            interviewQuestions: [
              'What is a variable?',
              'Differentiate int, float and double.',
              'What is the use of sizeof()?',
            ],
          },
          {
            id: 'c-1-4',
            title: 'Input and Output',
            explanation:
              'C uses printf() to display formatted output and scanf() to read formatted input. Format specifiers tell these functions what type of data is being processed.',
            keyPoints: [
              '%d is commonly used for int.',
              '%f is used for floating-point output.',
              '%c is used for characters.',
              '&variable supplies the address needed by scanf for ordinary scalar input.',
            ],
            example:
              '#include <stdio.h>\n\nint main() {\n    float voltage, current;\n    printf("Enter voltage and current: ");\n    scanf("%f %f", &voltage, &current);\n    printf("Power = %.2f W", voltage * current);\n    return 0;\n}',
            exercise: 'Read voltage and current from the user and calculate electrical power.',
            interviewQuestions: [
              'What is printf()?',
              'What is scanf()?',
              'Why is the address operator used with scanf?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which function is the usual starting point of a C program?',
            options: ['start()', 'main()', 'printf()', 'scanf()'],
            answer: 1,
            explanation: 'Execution of a normal hosted C program begins at main().',
          },
          {
            question: 'Which data type is used to store a single character?',
            options: ['int', 'float', 'char', 'double'],
            answer: 2,
            explanation: 'The char type is used to store character values.',
          },
        ],
      },
      {
        id: 'c-module-2',
        title: 'Operators and Decision Making',
        description: 'Learn calculations, comparisons and conditional statements.',
        lessons: [
          {
            id: 'c-2-1',
            title: 'Operators in C',
            explanation:
              'Operators perform operations on variables and values. Arithmetic operators perform calculations, relational operators compare values, logical operators combine conditions and assignment operators update variables.',
            keyPoints: [
              '+, -, * and / are arithmetic operators.',
              '== checks equality; = assigns a value.',
              '&& means logical AND.',
              '|| means logical OR.',
              '% calculates the remainder for integer operands.',
            ],
            example:
              'int a = 10, b = 3;\nint sum = a + b;\nint remainder = a % b;\nint isGreater = a > b;',
            exercise: 'Write a program that calculates resistance using voltage divided by current.',
            interviewQuestions: [
              'Differentiate = and ==.',
              'What are logical operators?',
              'What is operator precedence?',
            ],
          },
          {
            id: 'c-2-2',
            title: 'If, Else and Switch',
            explanation:
              'Conditional statements allow a program to choose which instructions to execute. An if statement checks a condition, while switch selects among multiple constant cases.',
            keyPoints: [
              'if executes when a condition is true.',
              'else provides an alternative.',
              'else-if supports multiple conditions.',
              'switch is useful for menu-based choices.',
              'break prevents unintended fall-through between cases.',
            ],
            example:
              '#include <stdio.h>\n\nint main() {\n    int marks = 75;\n    if (marks >= 40) {\n        printf("Pass");\n    } else {\n        printf("Fail");\n    }\n    return 0;\n}',
            exercise: 'Write a program to check whether a voltage value is below, equal to or above 5 volts.',
            interviewQuestions: [
              'What is an if statement?',
              'Differentiate if-else and switch.',
              'Why is break used in switch?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which operator checks equality?',
            options: ['=', '==', '!=', '>='],
            answer: 1,
            explanation: 'The == operator compares two values for equality.',
          },
          {
            question: 'Which statement is commonly used for multiple fixed choices?',
            options: ['switch', 'return', 'sizeof', 'typedef'],
            answer: 0,
            explanation: 'switch selects a matching case from several alternatives.',
          },
        ],
      },
      {
        id: 'c-module-3',
        title: 'Loops, Arrays and Functions',
        description: 'Develop reusable programs and process collections of data.',
        lessons: [
          {
            id: 'c-3-1',
            title: 'Loops in C',
            explanation:
              'Loops repeat a block of instructions. A for loop is useful when the number of repetitions is known, while and do-while loops are useful for condition-controlled repetition.',
            keyPoints: [
              'for combines initialization, condition and update.',
              'while checks the condition before each iteration.',
              'do-while executes its body at least once.',
              'break exits a loop.',
              'continue skips to the next iteration.',
            ],
            example:
              'for (int i = 1; i <= 5; i++) {\n    printf("%d\\n", i);\n}',
            exercise: 'Print the multiplication table of a number entered by the user.',
            interviewQuestions: [
              'Differentiate while and do-while.',
              'What is an infinite loop?',
              'What is the use of continue?',
            ],
          },
          {
            id: 'c-3-2',
            title: 'Arrays and Strings',
            explanation:
              'An array stores multiple values of the same type in consecutive memory locations. A string in C is a character array terminated by the null character.',
            keyPoints: [
              'Array indexing begins at zero.',
              'Array size should be sufficient for its elements.',
              'Two-dimensional arrays can represent matrices.',
              'Strings end with the null character.',
              'string.h provides common string functions.',
            ],
            example:
              '#include <stdio.h>\n\nint main() {\n    int values[3] = {10, 20, 30};\n    for (int i = 0; i < 3; i++) {\n        printf("%d ", values[i]);\n    }\n    return 0;\n}',
            exercise: 'Store five sensor readings in an array and calculate their average.',
            interviewQuestions: [
              'What is an array?',
              'Why does array indexing begin at zero in C?',
              'What is the null character?',
            ],
          },
          {
            id: 'c-3-3',
            title: 'Functions',
            explanation:
              'A function is a reusable block of code designed to perform a specific task. Functions improve organisation, readability and testing. They can receive parameters and return a result.',
            keyPoints: [
              'A function may have a declaration, definition and call.',
              'Parameters provide input.',
              'return sends a result to the caller.',
              'Local variables have block scope.',
              'Recursion occurs when a function calls itself.',
            ],
            example:
              '#include <stdio.h>\n\nint square(int number) {\n    return number * number;\n}\n\nint main() {\n    printf("%d", square(5));\n    return 0;\n}',
            exercise: 'Create a function that calculates the average of three sensor readings.',
            interviewQuestions: [
              'What is a function?',
              'Differentiate call by value and pointer-based modification.',
              'What is recursion?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which loop executes its body at least once?',
            options: ['for', 'while', 'do-while', 'None'],
            answer: 2,
            explanation: 'A do-while loop checks its condition after executing the body.',
          },
          {
            question: 'What is the first valid index of a C array?',
            options: ['0', '1', '-1', 'Depends on the compiler'],
            answer: 0,
            explanation: 'C arrays use zero-based indexing.',
          },
        ],
      },
      {
        id: 'c-module-4',
        title: 'Pointers, Structures and Memory',
        description: 'Understand addresses, pointers and user-defined data types.',
        lessons: [
          {
            id: 'c-4-1',
            title: 'Pointers',
            explanation:
              'A pointer is a variable that stores the address of another object. The address operator & obtains an address, and the dereference operator * accesses the object through a valid pointer.',
            keyPoints: [
              'Pointers store addresses.',
              '& obtains an address.',
              '* dereferences a pointer.',
              'An uninitialised pointer must not be dereferenced.',
              'Pointer types should match the objects they point to.',
            ],
            example:
              '#include <stdio.h>\n\nint main() {\n    int value = 25;\n    int *ptr = &value;\n    printf("%d", *ptr);\n    return 0;\n}',
            exercise: 'Write a program that uses a pointer to read and display a variable value.',
            interviewQuestions: [
              'What is a pointer?',
              'Differentiate & and *.',
              'What is a null pointer?',
            ],
          },
          {
            id: 'c-4-2',
            title: 'Structures and Unions',
            explanation:
              'Structures group related values of different types into one record. Unions allow different members to share the same memory area, so only one member value should generally be used at a time.',
            keyPoints: [
              'struct defines a structure type.',
              'Members are accessed using the dot operator.',
              'Pointers to structures can use the arrow operator.',
              'Union members share storage.',
              'Structure and union sizes can include padding.',
            ],
            example:
              '#include <stdio.h>\n\nstruct Sensor {\n    int id;\n    float temperature;\n};\n\nint main() {\n    struct Sensor s = {1, 28.5f};\n    printf("%.1f", s.temperature);\n    return 0;\n}',
            exercise: 'Create a structure to store sensor ID, temperature and voltage.',
            interviewQuestions: [
              'What is a structure?',
              'Differentiate structure and union.',
              'What is the arrow operator?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which operator obtains the address of a variable?',
            options: ['*', '&', '%', '!'],
            answer: 1,
            explanation: 'The & operator obtains an object address.',
          },
          {
            question: 'Which operator accesses a structure member through a pointer?',
            options: ['.', '->', '::', '&'],
            answer: 1,
            explanation: 'The arrow operator accesses a structure member through a pointer.',
          },
        ],
      },
      {
        id: 'c-module-5',
        title: 'Files and Embedded C Introduction',
        description: 'Work with files and understand how C is used in microcontrollers.',
        lessons: [
          {
            id: 'c-5-1',
            title: 'File Handling',
            explanation:
              'C file handling uses FILE pointers and standard library functions to read and write persistent data. Common operations include opening, reading, writing and closing a file.',
            keyPoints: [
              'fopen() opens a file.',
              'fclose() closes a file.',
              'fprintf() writes formatted data.',
              'fscanf() reads formatted data.',
              'Always check whether fopen() returned NULL.',
            ],
            example:
              '#include <stdio.h>\n\nint main() {\n    FILE *file = fopen("data.txt", "w");\n    if (file == NULL) return 1;\n    fprintf(file, "Sensor reading: 25");\n    fclose(file);\n    return 0;\n}',
            exercise: 'Write a program that saves three sensor readings into a text file.',
            interviewQuestions: [
              'What is a FILE pointer?',
              'What does fopen() return on failure?',
              'Why should files be closed?',
            ],
          },
          {
            id: 'c-5-2',
            title: 'Introduction to Embedded C',
            explanation:
              'Embedded C applies C programming to dedicated electronic systems such as microcontrollers. It involves interacting with hardware registers, GPIO pins, timers, interrupts and communication peripherals. Hardware-specific code depends on the microcontroller and its development tools.',
            keyPoints: [
              'Embedded programs control dedicated hardware.',
              'GPIO pins connect microcontrollers to external circuits.',
              'Registers control peripheral operation.',
              'Interrupts respond to hardware or software events.',
              'Use the correct datasheet and development environment.',
            ],
            example:
              '// Conceptual embedded C example\n// Exact register names depend on the microcontroller.\n\nint main(void) {\n    // Configure a GPIO output pin.\n    // Set the pin high or low.\n    while (1) {\n        // Main embedded application loop.\n    }\n}',
            exercise: 'Draw a block diagram showing a microcontroller connected to an LED and a push button.',
            interviewQuestions: [
              'What is Embedded C?',
              'What is GPIO?',
              'What is an interrupt?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which function closes an opened file?',
            options: ['fopen()', 'fprintf()', 'fclose()', 'fscanf()'],
            answer: 2,
            explanation: 'fclose() closes a file stream.',
          },
          {
            question: 'What does GPIO stand for?',
            options: ['General Purpose Input Output', 'General Program Internal Operation', 'Global Peripheral Input Option', 'None'],
            answer: 0,
            explanation: 'GPIO means General Purpose Input/Output.',
          },
        ],
      },
    ],
    projects: [
      {
        title: 'Electrical Power Calculator',
        description: 'Build a menu-driven C program that calculates electrical quantities.',
        requirements: ['Read voltage and current', 'Calculate power', 'Calculate resistance when possible', 'Validate user input'],
        outcome: 'A working command-line electrical calculator.',
      },
      {
        title: 'Sensor Data Logger',
        description: 'Create a C program that stores and analyses sample sensor readings.',
        requirements: ['Use arrays', 'Calculate minimum and maximum', 'Calculate average', 'Save results to a file'],
        outcome: 'A basic sensor data logging application.',
      },
    ],
  },

  // --------------------------------------------------
  // 2. PYTHON PROGRAMMING
  // --------------------------------------------------
  {
    id: 'python-programming',
    title: 'Python Programming',
    branch: 'ECE',
    level: 'Beginner',
    duration: '5 Weeks',
    description:
      'Learn Python programming, problem solving, functions, object-oriented programming and data analysis for electronics.',
    prerequisites: ['Basic computer knowledge', 'No previous Python experience required'],
    modules: [
      {
        id: 'py-module-1',
        title: 'Python Fundamentals',
        description: 'Install Python and learn basic syntax and data types.',
        lessons: [
          {
            id: 'py-1-1',
            title: 'Introduction to Python',
            explanation:
              'Python is a high-level programming language known for readable syntax and a large ecosystem of libraries. It is widely used in automation, scientific computing, data analysis and machine learning.',
            keyPoints: [
              'Python is interpreted by its standard implementations.',
              'Indentation defines code blocks.',
              'Python supports multiple programming styles.',
              'Python has libraries for engineering calculations.',
            ],
            example:
              'print("Hello, ECE Students!")\n\nvoltage = 5\ncurrent = 2\npower = voltage * current\nprint("Power:", power, "W")',
            exercise: 'Write a Python program to calculate power from voltage and current.',
            interviewQuestions: [
              'What is Python?',
              'Why is Python popular?',
              'What is indentation?',
            ],
          },
          {
            id: 'py-1-2',
            title: 'Variables and Data Types',
            explanation:
              'Python variables refer to objects. Common built-in types include int, float, str and bool. The type() function can inspect the type of an object.',
            keyPoints: [
              'int represents integers.',
              'float represents floating-point numbers.',
              'str represents text.',
              'bool represents True or False.',
              'Python is dynamically typed.',
            ],
            example:
              'voltage = 12.5\ncurrent = 2.0\nbranch = "ECE"\nactive = True\n\nprint(type(voltage))\nprint(voltage * current)',
            exercise: 'Create variables for frequency, voltage and current, then print them.',
            interviewQuestions: [
              'What is dynamic typing?',
              'Name four built-in Python data types.',
              'How do you check an object type?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which keyword is used to define a function in Python?',
            options: ['function', 'def', 'fun', 'define'],
            answer: 1,
            explanation: 'Python uses def to define a function.',
          },
          {
            question: 'Which type stores True or False?',
            options: ['int', 'str', 'bool', 'float'],
            answer: 2,
            explanation: 'bool represents Boolean values.',
          },
        ],
      },
      {
        id: 'py-module-2',
        title: 'Conditions, Loops and Collections',
        description: 'Control program flow and store multiple values.',
        lessons: [
          {
            id: 'py-2-1',
            title: 'Conditions and Loops',
            explanation:
              'if, elif and else select program paths. for and while repeat instructions. These structures are essential for processing sensor data and automating tasks.',
            keyPoints: [
              'if checks a condition.',
              'elif checks another condition.',
              'else handles remaining cases.',
              'for iterates over a sequence.',
              'while repeats while a condition is true.',
            ],
            example:
              'temperature = 38\n\nif temperature > 35:\n    print("High temperature")\nelse:\n    print("Normal temperature")\n\nfor value in range(3):\n    print(value)',
            exercise: 'Read a temperature value and classify it using conditional statements.',
            interviewQuestions: [
              'Differentiate for and while loops.',
              'What is the purpose of elif?',
              'What does range(5) produce?',
            ],
          },
          {
            id: 'py-2-2',
            title: 'Lists, Tuples and Dictionaries',
            explanation:
              'Python collections store multiple values. Lists are mutable sequences, tuples are immutable sequences and dictionaries store key-value pairs.',
            keyPoints: [
              'Lists use square brackets.',
              'Tuples use parentheses.',
              'Dictionaries use key-value pairs.',
              'Indexing and slicing access sequence elements.',
              'A dictionary can map sensor names to readings.',
            ],
            example:
              'readings = [22.5, 23.0, 24.2]\nprint(sum(readings) / len(readings))\n\nsensor = {"temperature": 25.5, "humidity": 60}\nprint(sensor["temperature"])',
            exercise: 'Store five sensor readings in a list and calculate their average.',
            interviewQuestions: [
              'Differentiate list and tuple.',
              'What is a dictionary?',
              'What is slicing?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which Python collection is mutable?',
            options: ['Tuple', 'List', 'String', 'None'],
            answer: 1,
            explanation: 'Lists can be modified after creation.',
          },
          {
            question: 'Which loop iterates over a sequence?',
            options: ['for', 'switch', 'case', 'repeat-until'],
            answer: 0,
            explanation: 'A for loop iterates over an iterable.',
          },
        ],
      },
      {
        id: 'py-module-3',
        title: 'Functions and Object-Oriented Programming',
        description: 'Organise reusable code and model real-world objects.',
        lessons: [
          {
            id: 'py-3-1',
            title: 'Functions and Modules',
            explanation:
              'Functions group reusable instructions. Parameters provide input and return sends a result back. Modules organise related code and can be imported into other programs.',
            keyPoints: [
              'def defines a function.',
              'return provides a result.',
              'Parameters make functions reusable.',
              'import makes modules available.',
              'Standard libraries provide useful functionality.',
            ],
            example:
              'def calculate_power(voltage, current):\n    return voltage * current\n\nprint(calculate_power(12, 2))',
            exercise: 'Create functions for calculating electrical power and resistance.',
            interviewQuestions: [
              'What is a function?',
              'What is the difference between a parameter and an argument?',
              'What does import do?',
            ],
          },
          {
            id: 'py-3-2',
            title: 'Classes and Objects',
            explanation:
              'Object-oriented programming groups data and behaviour into classes. An object is an instance of a class. Constructors initialise object state, and methods define object behaviour.',
            keyPoints: [
              'A class is a blueprint.',
              'An object is an instance of a class.',
              '__init__ initialises a new instance.',
              'self refers to the current instance.',
              'Inheritance allows classes to reuse behaviour.',
            ],
            example:
              'class Sensor:\n    def __init__(self, name, value):\n        self.name = name\n        self.value = value\n\nsensor = Sensor("Temperature", 25.5)\nprint(sensor.name, sensor.value)',
            exercise: 'Create a Sensor class with name, unit and reading attributes.',
            interviewQuestions: [
              'What is a class?',
              'What is an object?',
              'What is inheritance?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which method commonly initialises a Python object?',
            options: ['main()', '__init__()', 'start()', 'create()'],
            answer: 1,
            explanation: '__init__ is the usual initialisation method.',
          },
          {
            question: 'Which keyword defines a function?',
            options: ['class', 'return', 'def', 'import'],
            answer: 2,
            explanation: 'def introduces a function definition.',
          },
        ],
      },
      {
        id: 'py-module-4',
        title: 'Files, Errors and Python Libraries',
        description: 'Read data, handle errors and use engineering libraries.',
        lessons: [
          {
            id: 'py-4-1',
            title: 'File Handling and Exceptions',
            explanation:
              'Python can read and write files. The with statement manages file closing. Exceptions allow programs to handle errors such as invalid input or missing files.',
            keyPoints: [
              'open() opens a file.',
              'with manages the file context.',
              'read() reads content.',
              'write() writes content.',
              'try and except handle expected exceptions.',
            ],
            example:
              'readings = [23.5, 24.1, 25.0]\n\nwith open("readings.txt", "w") as file:\n    for value in readings:\n        file.write(f"{value}\\n")',
            exercise: 'Write five sensor readings to a file and read them back.',
            interviewQuestions: [
              'What is exception handling?',
              'Why use the with statement?',
              'Differentiate read and write modes.',
            ],
          },
          {
            id: 'py-4-2',
            title: 'NumPy and Matplotlib',
            explanation:
              'NumPy provides efficient numerical arrays and mathematical operations. Matplotlib creates graphs that help engineers inspect measurements and signal behaviour.',
            keyPoints: [
              'NumPy arrays support numerical computation.',
              'Array operations can be vectorised.',
              'Matplotlib creates plots.',
              'Labels and titles improve graph readability.',
              'Install packages in the correct Python environment.',
            ],
            example:
              'import numpy as np\nimport matplotlib.pyplot as plt\n\ntime = np.linspace(0, 1, 100)\nsignal = np.sin(2 * np.pi * 5 * time)\n\nplt.plot(time, signal)\nplt.xlabel("Time (s)")\nplt.ylabel("Amplitude")\nplt.title("5 Hz Signal")\nplt.show()',
            exercise: 'Generate and plot a sine wave using NumPy and Matplotlib.',
            interviewQuestions: [
              'What is NumPy?',
              'What is an array?',
              'Why is Matplotlib used?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which library is commonly used for numerical arrays?',
            options: ['NumPy', 'Flask', 'Tkinter', 'Requests'],
            answer: 0,
            explanation: 'NumPy provides numerical arrays and operations.',
          },
          {
            question: 'Which library is used for plotting in this lesson?',
            options: ['Matplotlib', 'SQLite', 'os', 'json'],
            answer: 0,
            explanation: 'Matplotlib is widely used for plotting.',
          },
        ],
      },
      {
        id: 'py-module-5',
        title: 'Python for Electronics',
        description: 'Apply Python to measurement analysis and communication tasks.',
        lessons: [
          {
            id: 'py-5-1',
            title: 'Sensor Data Analysis',
            explanation:
              'Python can process measurements collected from electronic sensors. Engineers can clean readings, calculate statistics, identify unusual values and visualise trends.',
            keyPoints: [
              'Validate incoming data.',
              'Calculate mean, minimum and maximum.',
              'Plot readings against time.',
              'Check units and sampling intervals.',
              'Document assumptions and measurement errors.',
            ],
            example:
              'readings = [24.1, 24.5, 25.0, 24.8]\n\naverage = sum(readings) / len(readings)\nprint("Average:", average)',
            exercise: 'Analyse a list of temperature readings and report average and maximum values.',
            interviewQuestions: [
              'Why is data cleaning important?',
              'What is a mean value?',
              'Why should measurement units be recorded?',
            ],
          },
          {
            id: 'py-5-2',
            title: 'Introduction to Serial Communication',
            explanation:
              'Python can communicate with microcontrollers through serial interfaces using suitable libraries and drivers. A serial connection sends data as a sequence of bits, often using UART-based interfaces.',
            keyPoints: [
              'Serial communication sends data sequentially.',
              'Baud rate describes signalling speed.',
              'TX transmits and RX receives.',
              'Both devices must agree on communication settings.',
              'Port names vary by operating system.',
            ],
            example:
              '# Conceptual serial communication example\n# Requires the pyserial package and a connected device.\n\nimport serial\n\n# Replace COM3 with the correct serial port.\n# ser = serial.Serial("COM3", 9600, timeout=1)\n# print(ser.readline().decode(errors="replace"))\n# ser.close()',
            exercise: 'Draw the connection between a microcontroller UART TX/RX and a USB-to-serial adapter.',
            interviewQuestions: [
              'What is UART?',
              'What is baud rate?',
              'Why must serial settings match?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which Python package is commonly used for serial communication?',
            options: ['pyserial', 'NumPy', 'Pandas', 'Matplotlib'],
            answer: 0,
            explanation: 'pyserial provides serial port access.',
          },
          {
            question: 'What does TX mean?',
            options: ['Transmit', 'Transfer X', 'Text Exchange', 'Transmit X-axis'],
            answer: 0,
            explanation: 'TX is the transmit signal.',
          },
        ],
      },
    ],
    projects: [
      {
        title: 'Sensor Data Visualiser',
        description: 'Analyse and plot a set of temperature or voltage readings.',
        requirements: ['Load sample data', 'Calculate statistics', 'Plot a graph', 'Explain the result'],
        outcome: 'A Python measurement-analysis application.',
      },
      {
        title: 'Serial Sensor Monitor',
        description: 'Create a program design that reads measurements from a serial device.',
        requirements: ['Understand UART settings', 'Read serial data', 'Validate measurements', 'Display readings'],
        outcome: 'A basic serial monitoring tool. Hardware is optional for the simulated exercise.',
      },
    ],
  },

  // --------------------------------------------------
  // 3. EMBEDDED SYSTEMS
  // --------------------------------------------------
  {
    id: 'embedded-systems',
    title: 'Embedded Systems',
    branch: 'ECE',
    level: 'Intermediate',
    duration: '6 Weeks',
    description:
      'Understand microcontrollers, embedded architecture, GPIO, timers, interrupts, firmware and peripheral communication.',
    prerequisites: ['Basic C programming', 'Digital electronics fundamentals'],
    modules: [
      {
        id: 'emb-module-1',
        title: 'Embedded Systems Fundamentals',
        description: 'Understand embedded devices and their architecture.',
        lessons: [
          {
            id: 'emb-1-1',
            title: 'Introduction to Embedded Systems',
            explanation:
              'An embedded system is a computer-based system designed to perform a dedicated function within a larger product. It combines hardware and software and often operates with limited memory, power and processing resources.',
            keyPoints: [
              'Embedded systems perform dedicated functions.',
              'They combine processor, memory and peripherals.',
              'Some systems have real-time requirements.',
              'Examples include controllers in appliances and vehicles.',
            ],
            example:
              'Smart thermostat:\n- Sensor measures room temperature.\n- Microcontroller reads the measurement.\n- Firmware compares it with a target.\n- Output controls a heating or cooling system.',
            exercise: 'Draw a block diagram of a washing-machine controller.',
            interviewQuestions: [
              'What is an embedded system?',
              'Give five real-world examples.',
              'Differentiate an embedded system and a general-purpose computer.',
            ],
          },
          {
            id: 'emb-1-2',
            title: 'Embedded Hardware Architecture',
            explanation:
              'A typical embedded platform contains a processing unit, program memory, data memory, input/output peripherals and communication interfaces. Microcontrollers integrate many of these components on a single chip.',
            keyPoints: [
              'CPU executes instructions.',
              'Flash commonly stores program code.',
              'RAM stores temporary data.',
              'GPIO connects external digital devices.',
              'Peripheral blocks provide specialised hardware functions.',
            ],
            example:
              'Sensor → Signal conditioning → ADC → Microcontroller → Output driver → Actuator',
            exercise: 'Identify the CPU, memory, ADC and GPIO blocks in a microcontroller block diagram.',
            interviewQuestions: [
              'What is a microcontroller?',
              'Differentiate RAM and Flash.',
              'What is an ADC?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which memory commonly stores microcontroller firmware?',
            options: ['Flash', 'Cache only', 'Register only', 'None'],
            answer: 0,
            explanation: 'Flash memory commonly stores firmware.',
          },
          {
            question: 'What does GPIO stand for?',
            options: ['General Purpose Input/Output', 'General Program Input Option', 'Global Peripheral Internal Output', 'None'],
            answer: 0,
            explanation: 'GPIO stands for General Purpose Input/Output.',
          },
        ],
      },
      {
        id: 'emb-module-2',
        title: 'Microcontroller Peripherals',
        description: 'Learn digital and analogue inputs, outputs and timing peripherals.',
        lessons: [
          {
            id: 'emb-2-1',
            title: 'GPIO and Digital Interfacing',
            explanation:
              'GPIO pins can be configured as digital inputs or outputs. Inputs read logic levels from switches or sensors, while outputs control LEDs, drivers and other compatible circuits. Electrical limits must always be checked in the datasheet.',
            keyPoints: [
              'Configure pin direction.',
              'Read digital input levels.',
              'Set digital output levels.',
              'Use suitable current-limiting components.',
              'Check voltage and current ratings.',
            ],
            example:
              'Conceptual pseudocode:\nconfigure_pin(LED_PIN, OUTPUT);\nconfigure_pin(BUTTON_PIN, INPUT);\n\nif (read_pin(BUTTON_PIN) == PRESSED) {\n    write_pin(LED_PIN, HIGH);\n}',
            exercise: 'Draw an LED and push-button interface and explain the purpose of a resistor.',
            interviewQuestions: [
              'What is GPIO?',
              'What is a pull-up resistor?',
              'Why must GPIO current limits be respected?',
            ],
          },
          {
            id: 'emb-2-2',
            title: 'ADC and PWM',
            explanation:
              'An ADC converts an analogue voltage into a digital number. PWM controls the average power delivered to a load by switching a digital output rapidly with a chosen duty cycle.',
            keyPoints: [
              'ADC resolution determines the number of output levels.',
              'Reference voltage affects ADC conversion.',
              'PWM duty cycle is the fraction of a period spent high.',
              'PWM can control LED brightness or motor speed through suitable drivers.',
              'PWM is not the same as a true analogue voltage output.',
            ],
            example:
              'For a 10-bit ADC:\nNumber of levels = 2^10 = 1024\n\nFor PWM:\nDuty cycle = (ON time / Total period) × 100%',
            exercise: 'Calculate the duty cycle for a signal that remains high for 3 ms in a 10 ms period.',
            interviewQuestions: [
              'What is ADC resolution?',
              'What is PWM?',
              'What happens when PWM duty cycle increases?',
            ],
          },
          {
            id: 'emb-2-3',
            title: 'Timers and Interrupts',
            explanation:
              'Timers count clock events and can generate delays, periodic events or pulse measurements. Interrupts allow the processor to respond to events without constantly checking the event source.',
            keyPoints: [
              'A timer uses a clock source.',
              'Prescalers can divide the timer clock.',
              'Interrupt service routines handle events.',
              'Keep interrupt handlers short.',
              'Shared data may require safe synchronisation.',
            ],
            example:
              'Conceptual flow:\nTimer reaches configured count\n        ↓\nInterrupt request occurs\n        ↓\nProcessor executes interrupt handler\n        ↓\nApplication continues',
            exercise: 'Design a flowchart for blinking an LED every one second using a timer.',
            interviewQuestions: [
              'What is an interrupt?',
              'What is an ISR?',
              'Differentiate polling and interrupt-driven operation.',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which device converts analogue voltage into digital values?',
            options: ['DAC', 'ADC', 'Timer', 'UART'],
            answer: 1,
            explanation: 'ADC means Analog-to-Digital Converter.',
          },
          {
            question: 'What does PWM duty cycle describe?',
            options: ['High-time fraction', 'Supply frequency only', 'Memory size', 'CPU temperature'],
            answer: 0,
            explanation: 'Duty cycle is the proportion of a period for which the signal is high.',
          },
        ],
      },
      {
        id: 'emb-module-3',
        title: 'Embedded C and Firmware',
        description: 'Write firmware and understand memory-mapped peripherals.',
        lessons: [
          {
            id: 'emb-3-1',
            title: 'Embedded C Concepts',
            explanation:
              'Embedded C uses C language features to create firmware for microcontrollers. Hardware-specific headers and libraries expose registers and peripherals. Volatile is important when a value can change outside normal program flow, such as a memory-mapped hardware register.',
            keyPoints: [
              'Firmware controls hardware behaviour.',
              'Datasheets describe peripheral registers.',
              'volatile prevents certain compiler assumptions about accesses.',
              'Bit masks select or modify individual bits.',
              'Exact register code depends on the microcontroller.',
            ],
            example:
              'unsigned int control = 0;\nunsigned int enableMask = 1u << 3;\n\ncontrol |= enableMask;  // Set bit 3\ncontrol &= ~enableMask; // Clear bit 3',
            exercise: 'Write expressions to set, clear and toggle bit 2 of an integer variable.',
            interviewQuestions: [
              'What is firmware?',
              'What is volatile in C?',
              'What is a bit mask?',
            ],
          },
          {
            id: 'emb-3-2',
            title: 'Memory and Real-Time Concepts',
            explanation:
              'Embedded applications often operate with limited memory and timing constraints. A real-time system must produce correct results within required deadlines. Meeting a deadline can be more important than maximising average processing speed.',
            keyPoints: [
              'Stack commonly stores function-call data.',
              'Heap supports dynamic allocation.',
              'Static memory has a fixed lifetime.',
              'Real-time systems have timing deadlines.',
              'Worst-case execution time matters.',
            ],
            example:
              'Example deadline:\nA control task must complete within 10 ms.\nMeasured worst-case execution time = 6 ms.\nAvailable timing margin = 4 ms.',
            exercise: 'Explain why a missed deadline may be dangerous in an automotive braking controller.',
            interviewQuestions: [
              'What is a real-time system?',
              'Differentiate hard and soft real-time systems.',
              'What is stack overflow?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which keyword is commonly used for memory-mapped registers?',
            options: ['volatile', 'typedef', 'break', 'case'],
            answer: 0,
            explanation: 'volatile tells the compiler that accesses must not be treated as ordinary unchanging memory.',
          },
          {
            question: 'What is a hard real-time deadline?',
            options: ['Optional deadline', 'A deadline that must be met', 'A software version', 'A memory location'],
            answer: 1,
            explanation: 'Hard real-time systems require specified deadlines to be met.',
          },
        ],
      },
      {
        id: 'emb-module-4',
        title: 'Communication Protocols',
        description: 'Understand serial communication between embedded devices.',
        lessons: [
          {
            id: 'emb-4-1',
            title: 'UART Communication',
            explanation:
              'UART is an asynchronous serial communication method. Data is sent using transmit and receive lines with agreed settings such as baud rate, data bits, parity and stop bits.',
            keyPoints: [
              'UART commonly uses TX and RX.',
              'Both sides must use matching serial settings.',
              'Start and stop bits frame data.',
              'A common configuration is 8 data bits, no parity and 1 stop bit.',
            ],
            example:
              'Device A TX  ─────> Device B RX\nDevice A RX  <───── Device B TX\nGND          ─────  GND',
            exercise: 'Draw a UART connection between two microcontrollers and label TX, RX and ground.',
            interviewQuestions: [
              'What is UART?',
              'What is baud rate?',
              'Why are TX and RX crossed?',
            ],
          },
          {
            id: 'emb-4-2',
            title: 'SPI and I2C',
            explanation:
              'SPI and I2C are synchronous communication protocols. SPI commonly uses separate clock, data and chip-select signals. I2C uses shared clock and data lines with device addressing.',
            keyPoints: [
              'SPI commonly uses SCLK, MOSI, MISO and chip select.',
              'I2C uses SDA and SCL.',
              'I2C devices use addresses.',
              'I2C normally requires pull-up resistors.',
              'Choose a protocol based on speed, wiring and device requirements.',
            ],
            example:
              'SPI: Controller ↔ SCLK, MOSI, MISO, CS ↔ Peripheral\n\nI2C: Controller ↔ SDA and SCL ↔ Multiple addressed devices',
            exercise: 'Compare UART, SPI and I2C in terms of wires, clocking and typical applications.',
            interviewQuestions: [
              'Differentiate SPI and I2C.',
              'What are MOSI and MISO?',
              'Why does I2C use pull-up resistors?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which two signal lines are used by I2C?',
            options: ['TX and RX', 'SDA and SCL', 'MOSI and MISO', 'CLK and RESET'],
            answer: 1,
            explanation: 'I2C uses Serial Data and Serial Clock.',
          },
          {
            question: 'Which protocol commonly uses a chip-select line?',
            options: ['UART', 'SPI', 'I2C', 'None'],
            answer: 1,
            explanation: 'SPI commonly selects peripherals using chip-select signals.',
          },
        ],
      },
      {
        id: 'emb-module-5',
        title: 'Testing and Embedded Projects',
        description: 'Apply architecture and firmware concepts to complete projects.',
        lessons: [
          {
            id: 'emb-5-1',
            title: 'Debugging and Testing Firmware',
            explanation:
              'Firmware debugging identifies and fixes hardware or software faults. Testing can use simulation, unit tests, hardware debugging tools and systematic observation of signals.',
            keyPoints: [
              'Reproduce the problem consistently.',
              'Check power, reset and clock conditions.',
              'Use breakpoints and watch variables.',
              'Inspect signals with a multimeter or oscilloscope.',
              'Test normal and boundary conditions.',
            ],
            example:
              'Debugging checklist:\n1. Confirm power supply.\n2. Check reset state.\n3. Verify clock configuration.\n4. Check pin configuration.\n5. Inspect communication signals.',
            exercise: 'Prepare a troubleshooting checklist for an LED that does not blink.',
            interviewQuestions: [
              'What is firmware debugging?',
              'What is a breakpoint?',
              'Why use an oscilloscope?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which instrument is useful for observing signal waveforms?',
            options: ['Oscilloscope', 'Thermometer', 'Weighing scale', 'Compass'],
            answer: 0,
            explanation: 'An oscilloscope displays electrical signals over time.',
          },
        ],
      },
    ],
    projects: [
      {
        title: 'Temperature Monitoring System',
        description: 'Design a microcontroller-based temperature monitoring application.',
        requirements: ['Microcontroller board or simulation', 'Temperature sensor', 'Display or serial monitor', 'Threshold-based alert'],
        outcome: 'A system that measures, displays and reports temperature.',
      },
      {
        title: 'Interrupt-Based LED Controller',
        description: 'Design an LED controller using an external input event.',
        requirements: ['GPIO input', 'GPIO output', 'Interrupt concept', 'Debouncing strategy'],
        outcome: 'A demonstration of event-driven firmware.',
      },
    ],
  },

  // --------------------------------------------------
  // 4. ARDUINO AND ESP32
  // --------------------------------------------------
  {
    id: 'arduino-esp32',
    title: 'Arduino and ESP32',
    branch: 'ECE',
    level: 'Beginner',
    duration: '4 Weeks',
    description:
      'Learn development boards, electronics interfacing, sensors, actuators and wireless IoT projects.',
    prerequisites: ['Basic electrical safety', 'Basic programming concepts'],
    modules: [
      {
        id: 'iot-module-1',
        title: 'Development Board Fundamentals',
        description: 'Understand Arduino and ESP32 hardware and development environments.',
        lessons: [
          {
            id: 'iot-1-1',
            title: 'Introduction to Arduino',
            explanation:
              'Arduino is an open-source electronics platform that combines development boards and software tools. It is popular for prototyping because students can write sketches, upload them and connect sensors and actuators.',
            keyPoints: [
              'Arduino boards contain microcontrollers.',
              'Digital pins read and output logic levels.',
              'Analogue inputs measure voltage within board limits.',
              'The Arduino IDE is commonly used for programming.',
              'Board voltage limits must be observed.',
            ],
            example:
              'void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);\n  delay(1000);\n  digitalWrite(LED_BUILTIN, LOW);\n  delay(1000);\n}',
            exercise: 'Explain how the setup() and loop() functions work.',
            interviewQuestions: [
              'What is Arduino?',
              'What is the purpose of setup()?',
              'What is the purpose of loop()?',
            ],
          },
          {
            id: 'iot-1-2',
            title: 'Introduction to ESP32',
            explanation:
              'ESP32 is a family of microcontrollers with integrated wireless capabilities in many variants. It is used in IoT prototypes involving Wi-Fi, Bluetooth, sensors and remote monitoring.',
            keyPoints: [
              'ESP32 variants differ in features and pin assignments.',
              'Many variants support Wi-Fi and Bluetooth.',
              'GPIO pins have electrical limits.',
              'Development can use Arduino IDE or other supported toolchains.',
              'Check the exact board datasheet and pinout.',
            ],
            example:
              'Typical IoT flow:\nSensor → ESP32 → Wi-Fi network → Dashboard',
            exercise: 'Draw an ESP32-based room-monitoring system block diagram.',
            interviewQuestions: [
              'What is ESP32?',
              'How is ESP32 useful in IoT?',
              'Why must the board pinout be checked?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which function runs repeatedly in a typical Arduino sketch?',
            options: ['setup()', 'loop()', 'start()', 'mainLoop()'],
            answer: 1,
            explanation: 'loop() runs repeatedly after setup() completes.',
          },
          {
            question: 'What makes many ESP32 boards useful for IoT?',
            options: ['Integrated wireless capabilities', 'No processor', 'No memory', 'Mechanical gears'],
            answer: 0,
            explanation: 'Many ESP32 variants include Wi-Fi and Bluetooth capabilities.',
          },
        ],
      },
      {
        id: 'iot-module-2',
        title: 'Digital and Analogue Interfacing',
        description: 'Connect inputs, outputs, sensors and actuators.',
        lessons: [
          {
            id: 'iot-2-1',
            title: 'LEDs, Buttons and Digital Sensors',
            explanation:
              'Digital devices communicate using discrete logic levels. An LED is an output device and a push button is an input device. A current-limiting resistor and suitable input biasing are important for reliable operation.',
            keyPoints: [
              'Use a suitable resistor with an LED.',
              'Configure GPIO direction correctly.',
              'Floating inputs can produce unstable readings.',
              'Pull-up and pull-down resistors establish a default level.',
              'Avoid exceeding board pin voltage and current limits.',
            ],
            example:
              'pinMode(LED_BUILTIN, OUTPUT);\npinMode(2, INPUT_PULLUP);\n\nif (digitalRead(2) == LOW) {\n  digitalWrite(LED_BUILTIN, HIGH);\n}',
            exercise: 'Design a push-button controlled LED circuit using an internal pull-up.',
            interviewQuestions: [
              'Why is a resistor used with an LED?',
              'What is a floating input?',
              'What does INPUT_PULLUP do?',
            ],
          },
          {
            id: 'iot-2-2',
            title: 'Analogue Sensors and ADC',
            explanation:
              'Analogue sensors produce a varying voltage or current related to a physical quantity. A microcontroller ADC samples an input and converts it into a digital value. Sensor calibration is important for meaningful measurements.',
            keyPoints: [
              'An analogue sensor produces a varying signal.',
              'ADC converts an analogue input to a digital representation.',
              'Resolution and reference voltage determine measurement steps.',
              'Calibration maps readings to physical units.',
              'Sensor wiring and grounding affect measurement quality.',
            ],
            example:
              'Conceptual measurement flow:\nSensor voltage → ADC reading → Calibration formula → Temperature value',
            exercise: 'Explain how a potentiometer can be used to demonstrate ADC readings.',
            interviewQuestions: [
              'What is ADC?',
              'What is ADC resolution?',
              'Why is calibration needed?',
            ],
          },
          {
            id: 'iot-2-3',
            title: 'Motors, Relays and Actuators',
            explanation:
              'Actuators convert electrical signals into physical action. Motors and relays often require driver circuits because microcontroller GPIO pins cannot directly supply the current needed by many loads.',
            keyPoints: [
              'A relay is an electrically controlled switch.',
              'DC motors need suitable driver circuits.',
              'Inductive loads can produce voltage spikes.',
              'Use appropriate protection and driver components.',
              'Never connect high-power loads directly to GPIO.',
            ],
            example:
              'Microcontroller GPIO → Driver stage → Motor\n\nThe driver provides the required current and protection.',
            exercise: 'Draw a safe low-voltage motor-control block diagram.',
            interviewQuestions: [
              'Why is a motor driver required?',
              'What is a relay?',
              'Why is inductive-load protection important?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Why is a current-limiting resistor used with an LED?',
            options: ['To limit current', 'To increase frequency', 'To store code', 'To measure temperature'],
            answer: 0,
            explanation: 'The resistor limits LED current to a safe value.',
          },
          {
            question: 'What does ADC do?',
            options: ['Converts analogue input to digital data', 'Converts text to audio', 'Stores files', 'Controls Wi-Fi passwords'],
            answer: 0,
            explanation: 'ADC converts an analogue signal into a digital representation.',
          },
        ],
      },
      {
        id: 'iot-module-3',
        title: 'Programming and Sensor Integration',
        description: 'Build programs that collect and process sensor data.',
        lessons: [
          {
            id: 'iot-3-1',
            title: 'Reading Sensors',
            explanation:
              'Sensor interfacing involves supplying power, connecting the appropriate signal pins, reading measurements and converting them into engineering units. Sensor documentation defines wiring and timing requirements.',
            keyPoints: [
              'Read the sensor datasheet.',
              'Check supply voltage and pinout.',
              'Use the correct communication interface.',
              'Apply calibration and filtering where appropriate.',
              'Handle sensor errors and disconnected devices.',
            ],
            example:
              'Sensor workflow:\nInitialise interface\nRead raw measurement\nCheck validity\nConvert to engineering units\nDisplay result',
            exercise: 'Create pseudocode to read a sensor every two seconds and display the result.',
            interviewQuestions: [
              'What is sensor interfacing?',
              'Why is a datasheet important?',
              'What is sensor calibration?',
            ],
          },
        ],
        quiz: [
          {
            question: 'What should be checked before connecting a sensor?',
            options: ['Voltage and pinout', 'Only its colour', 'Only its size', 'Nothing'],
            answer: 0,
            explanation: 'Voltage requirements and pinout are essential for safe interfacing.',
          },
        ],
      },
      {
        id: 'iot-module-4',
        title: 'Wireless Communication and IoT',
        description: 'Understand networking, dashboards and device communication.',
        lessons: [
          {
            id: 'iot-4-1',
            title: 'Wi-Fi and Bluetooth Basics',
            explanation:
              'Wireless communication allows embedded devices to exchange information without a wired data connection. Wi-Fi commonly connects devices to IP networks, while Bluetooth supports short-range personal-area communication.',
            keyPoints: [
              'Wi-Fi supports network connectivity.',
              'Bluetooth supports short-range communication.',
              'Security and authentication matter.',
              'Wireless range depends on environment and hardware.',
              'Avoid hard-coding private credentials into public code.',
            ],
            example:
              'ESP32 → Wi-Fi router → Local server → Monitoring dashboard',
            exercise: 'Draw a block diagram for a wireless temperature monitoring system.',
            interviewQuestions: [
              'Differentiate Wi-Fi and Bluetooth.',
              'What is an IoT device?',
              'Why is wireless security important?',
            ],
          },
          {
            id: 'iot-4-2',
            title: 'IoT Data and MQTT Introduction',
            explanation:
              'IoT applications send measurements to other devices or servers. MQTT is a lightweight publish-subscribe messaging protocol often used in IoT. Devices publish messages to topics and subscribers receive matching messages through a broker.',
            keyPoints: [
              'MQTT uses a broker.',
              'Publishers send messages to topics.',
              'Subscribers receive messages for subscribed topics.',
              'Quality of Service affects delivery guarantees.',
              'Authentication and transport security should be configured.',
            ],
            example:
              'Sensor device → MQTT broker → Dashboard subscriber',
            exercise: 'Design topic names for room temperature and humidity readings.',
            interviewQuestions: [
              'What is MQTT?',
              'What is a broker?',
              'Differentiate publisher and subscriber.',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which MQTT component routes messages between clients?',
            options: ['Broker', 'GPIO', 'ADC', 'Compiler'],
            answer: 0,
            explanation: 'The MQTT broker receives and distributes messages.',
          },
          {
            question: 'Which wireless technology is commonly used for local IP network access?',
            options: ['Wi-Fi', 'UART', 'SPI', 'I2C'],
            answer: 0,
            explanation: 'Wi-Fi commonly connects devices to IP networks.',
          },
        ],
      },
      {
        id: 'iot-module-5',
        title: 'IoT Projects and Troubleshooting',
        description: 'Combine sensors, microcontrollers and wireless connectivity.',
        lessons: [
          {
            id: 'iot-5-1',
            title: 'Designing an IoT Project',
            explanation:
              'An IoT project starts with a problem statement and requirements. The design identifies sensors, processing, connectivity, data storage, user interface, security and testing needs.',
            keyPoints: [
              'Define the problem and success criteria.',
              'Select appropriate sensors and hardware.',
              'Plan power and connectivity.',
              'Protect credentials and user data.',
              'Test failure cases and document results.',
            ],
            example:
              'Smart room monitor:\nTemperature sensor → ESP32 → Wi-Fi → Dashboard\n\nThe dashboard displays measurements and alerts when configured thresholds are crossed.',
            exercise: 'Prepare a bill of materials and block diagram for a smart room monitor.',
            interviewQuestions: [
              'What are the main blocks of an IoT system?',
              'How do you choose a sensor?',
              'What security risks affect IoT devices?',
            ],
          },
        ],
        quiz: [
          {
            question: 'What should be defined before selecting project hardware?',
            options: ['Problem and requirements', 'Final certificate design', 'Marketing slogan', 'None'],
            answer: 0,
            explanation: 'Requirements guide the selection of suitable hardware and software.',
          },
        ],
      },
    ],
    projects: [
      {
        title: 'Smart Room Monitor',
        description: 'Measure room conditions and display the readings locally or wirelessly.',
        requirements: ['ESP32 or Arduino with suitable connectivity', 'Temperature sensor', 'Display or dashboard', 'Threshold alert'],
        outcome: 'A room-monitoring prototype.',
      },
      {
        title: 'Automatic Plant Monitoring',
        description: 'Monitor soil moisture and indicate when watering may be required.',
        requirements: ['Microcontroller', 'Soil moisture sensor', 'Status indicator', 'Safe low-voltage design'],
        outcome: 'A plant monitoring prototype. Any pump must use a suitable driver and power source.',
      },
    ],
  },

  // --------------------------------------------------
  // 5. VLSI AND VERILOG HDL
  // --------------------------------------------------
  {
    id: 'vlsi-verilog',
    title: 'VLSI and Verilog HDL',
    branch: 'ECE',
    level: 'Intermediate',
    duration: '6 Weeks',
    description:
      'Learn digital logic, hardware description languages, RTL design, simulation and fundamental VLSI concepts.',
    prerequisites: ['Digital electronics', 'Basic Boolean algebra'],
    modules: [
      {
        id: 'vlsi-module-1',
        title: 'Digital Design Fundamentals',
        description: 'Revise logic gates, Boolean algebra and combinational circuits.',
        lessons: [
          {
            id: 'vlsi-1-1',
            title: 'Introduction to VLSI',
            explanation:
              'Very Large Scale Integration is the process of integrating a large number of electronic devices onto a semiconductor chip. VLSI design involves specification, logic design, verification, physical implementation and testing.',
            keyPoints: [
              'ICs contain interconnected electronic components.',
              'VLSI enables complex digital systems on chips.',
              'Design starts from specifications.',
              'Verification checks that the design behaves as intended.',
              'Manufacturing introduces physical and process constraints.',
            ],
            example:
              'Digital design flow:\nSpecification → RTL design → Simulation → Synthesis → Physical design → Fabrication → Testing',
            exercise: 'Draw and explain the main stages of a digital IC design flow.',
            interviewQuestions: [
              'What is VLSI?',
              'What is RTL?',
              'Why is verification important?',
            ],
          },
          {
            id: 'vlsi-1-2',
            title: 'Logic Gates and Boolean Algebra',
            explanation:
              'Logic gates perform Boolean operations on binary inputs. Boolean algebra provides rules for simplifying logic expressions, reducing circuit complexity and supporting efficient digital design.',
            keyPoints: [
              'AND, OR and NOT are basic gates.',
              'NAND and NOR are universal gates.',
              'XOR detects differing binary inputs.',
              'Boolean identities simplify expressions.',
              'Truth tables describe logic behaviour.',
            ],
            example:
              'AND gate:\nA B | Y\n0 0 | 0\n0 1 | 0\n1 0 | 0\n1 1 | 1',
            exercise: 'Create truth tables for AND, OR, NOT, NAND and XOR gates.',
            interviewQuestions: [
              'What is a universal gate?',
              'State De Morgan laws.',
              'What is a truth table?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which gates are universal gates?',
            options: ['AND and OR', 'NAND and NOR', 'XOR and NOT', 'None'],
            answer: 1,
            explanation: 'NAND and NOR can each implement any Boolean function.',
          },
          {
            question: 'What does RTL stand for?',
            options: ['Register Transfer Level', 'Real Time Logic', 'Resistor Transistor Layout', 'None'],
            answer: 0,
            explanation: 'RTL describes digital hardware in terms of registers and data transfers.',
          },
        ],
      },
      {
        id: 'vlsi-module-2',
        title: 'Verilog HDL Fundamentals',
        description: 'Write synthesizable digital hardware descriptions.',
        lessons: [
          {
            id: 'vlsi-2-1',
            title: 'Introduction to Verilog',
            explanation:
              'Verilog is a hardware description language used to describe and verify digital circuits. A module represents a hardware block with inputs, outputs and internal logic.',
            keyPoints: [
              'module defines a design block.',
              'input and output declare ports.',
              'assign describes continuous combinational assignment.',
              'Verilog models hardware rather than ordinary sequential software.',
              'Simulation tests behaviour over time.',
            ],
            example:
              'module and_gate(\n    input a,\n    input b,\n    output y\n);\nassign y = a & b;\nendmodule',
            exercise: 'Write a Verilog module for an OR gate.',
            interviewQuestions: [
              'What is Verilog?',
              'What is a module?',
              'Differentiate HDL and software programming languages.',
            ],
          },
          {
            id: 'vlsi-2-2',
            title: 'Data Types and Operators',
            explanation:
              'Verilog provides net and variable data types to represent digital signals and stored values. Operators describe logical, bitwise, arithmetic and comparison behaviour in a hardware design.',
            keyPoints: [
              'wire represents a net.',
              'reg is a variable type used in procedural assignments in traditional Verilog.',
              'Vectors represent multiple bits.',
              'Bitwise and logical operators have different meanings.',
              'Use widths carefully to avoid unintended truncation.',
            ],
            example:
              'module logic_example(\n    input [3:0] a,\n    input [3:0] b,\n    output [3:0] y\n);\nassign y = a & b;\nendmodule',
            exercise: 'Create a four-bit AND operation and explain the result for two input vectors.',
            interviewQuestions: [
              'Differentiate wire and reg.',
              'What is a vector?',
              'What is the difference between & and &&?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which keyword begins a Verilog module?',
            options: ['module', 'program', 'class', 'function'],
            answer: 0,
            explanation: 'The module keyword declares a hardware design block.',
          },
          {
            question: 'Which construct is commonly used for continuous assignment?',
            options: ['assign', 'always only', 'return', 'print'],
            answer: 0,
            explanation: 'assign creates a continuous assignment to a net.',
          },
        ],
      },
      {
        id: 'vlsi-module-3',
        title: 'Combinational and Sequential Design',
        description: 'Design multiplexers, adders, flip-flops and counters.',
        lessons: [
          {
            id: 'vlsi-3-1',
            title: 'Combinational Circuits',
            explanation:
              'Combinational circuits produce outputs based on current inputs. They do not store previous input values. Common blocks include adders, multiplexers, decoders and encoders.',
            keyPoints: [
              'Output depends on present input values.',
              'A multiplexer selects one input.',
              'A decoder activates an output based on input code.',
              'An adder performs binary addition.',
              'Logic depth affects propagation delay.',
            ],
            example:
              'module mux2(\n    input a,\n    input b,\n    input sel,\n    output y\n);\nassign y = sel ? b : a;\nendmodule',
            exercise: 'Write Verilog code for a two-to-one multiplexer.',
            interviewQuestions: [
              'What is a combinational circuit?',
              'What is a multiplexer?',
              'Differentiate encoder and decoder.',
            ],
          },
          {
            id: 'vlsi-3-2',
            title: 'Sequential Circuits',
            explanation:
              'Sequential circuits contain state and can depend on past inputs. Flip-flops store bits, and counters use state transitions to produce counting sequences. Clocking and reset behaviour are important in synchronous design.',
            keyPoints: [
              'Sequential circuits contain memory.',
              'Flip-flops store binary states.',
              'Clock edges control synchronous updates.',
              'Reset establishes a known initial state.',
              'Counters use defined state transitions.',
            ],
            example:
              'always @(posedge clk or posedge reset) begin\n    if (reset)\n        q <= 1\'b0;\n    else\n        q <= d;\nend',
            exercise: 'Explain how a D flip-flop stores one bit of information.',
            interviewQuestions: [
              'What is a flip-flop?',
              'What is a clock edge?',
              'Differentiate synchronous and asynchronous reset.',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which circuit stores one bit?',
            options: ['Decoder', 'Flip-flop', 'Multiplexer', 'Adder'],
            answer: 1,
            explanation: 'A flip-flop stores one binary state bit.',
          },
          {
            question: 'What does a multiplexer do?',
            options: ['Selects an input', 'Stores a byte', 'Measures voltage', 'Generates a clock only'],
            answer: 0,
            explanation: 'A multiplexer selects one of several inputs.',
          },
        ],
      },
      {
        id: 'vlsi-module-4',
        title: 'Simulation and Verification',
        description: 'Test RTL designs and understand simulation workflows.',
        lessons: [
          {
            id: 'vlsi-4-1',
            title: 'Testbenches',
            explanation:
              'A testbench is a simulation environment that applies inputs to a design and checks the resulting outputs. It is not normally synthesised into hardware. Good testbenches cover expected, boundary and unusual conditions.',
            keyPoints: [
              'Instantiate the design under test.',
              'Generate input stimulus.',
              'Observe output signals.',
              'Check expected behaviour.',
              'Include boundary and corner cases.',
            ],
            example:
              'module tb;\n  reg a, b;\n  wire y;\n  and_gate dut(.a(a), .b(b), .y(y));\n  initial begin\n    a=0; b=0;\n    #10 a=1; b=1;\n    #10 $finish;\n  end\nendmodule',
            exercise: 'Create a testbench for an AND gate covering all four input combinations.',
            interviewQuestions: [
              'What is a testbench?',
              'What is the design under test?',
              'Why is verification required?',
            ],
          },
        ],
        quiz: [
          {
            question: 'What is the primary purpose of a testbench?',
            options: ['Apply stimulus and verify design behaviour', 'Fabricate the chip', 'Draw a PCB', 'Measure temperature'],
            answer: 0,
            explanation: 'A testbench exercises and checks the design during simulation.',
          },
        ],
      },
      {
        id: 'vlsi-module-5',
        title: 'Synthesis and VLSI Design Flow',
        description: 'Understand how RTL becomes a physical integrated circuit.',
        lessons: [
          {
            id: 'vlsi-5-1',
            title: 'Synthesis and Physical Design',
            explanation:
              'Synthesis converts RTL into a gate-level representation using a target cell library and constraints. Physical design places cells, builds clock and routing structures, and checks timing and physical requirements.',
            keyPoints: [
              'Synthesis maps RTL to logic cells.',
              'Constraints describe timing and design requirements.',
              'Placement positions cells.',
              'Routing connects cells.',
              'Static timing analysis checks timing paths.',
            ],
            example:
              'RTL → Synthesis → Placement → Clock tree → Routing → Sign-off checks',
            exercise: 'Explain the difference between RTL simulation and gate-level implementation.',
            interviewQuestions: [
              'What is synthesis?',
              'What is placement?',
              'What is static timing analysis?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which stage maps RTL into logic cells?',
            options: ['Synthesis', 'Routing', 'Fabrication', 'Packaging'],
            answer: 0,
            explanation: 'Synthesis maps the RTL design into a gate-level implementation.',
          },
        ],
      },
    ],
    projects: [
      {
        title: 'Digital Logic Design Collection',
        description: 'Create and simulate a collection of basic combinational modules.',
        requirements: ['Verilog modules', 'Truth tables', 'Testbenches', 'Simulation waveforms'],
        outcome: 'A verified set of digital logic building blocks.',
      },
      {
        title: 'Digital Counter',
        description: 'Design and verify a clock-driven digital counter.',
        requirements: ['Clock input', 'Reset input', 'Counter RTL', 'Testbench and waveform'],
        outcome: 'A simulated sequential digital design.',
      },
    ],
  },

  // --------------------------------------------------
  // 6. MATLAB FOR COMMUNICATION
  // --------------------------------------------------
  {
    id: 'matlab-communication',
    title: 'MATLAB for Communication',
    branch: 'ECE',
    level: 'Intermediate',
    duration: '4 Weeks',
    description:
      'Learn numerical computing, signal generation, sampling, modulation and basic communication system simulation.',
    prerequisites: ['Basic mathematics', 'Signals and systems fundamentals'],
    modules: [
      {
        id: 'mat-module-1',
        title: 'MATLAB Fundamentals',
        description: 'Understand the MATLAB environment and numerical calculations.',
        lessons: [
          {
            id: 'mat-1-1',
            title: 'Introduction to MATLAB',
            explanation:
              'MATLAB is a numerical computing environment used in engineering analysis, simulation and visualisation. It provides matrix operations, built-in mathematical functions and specialised toolboxes.',
            keyPoints: [
              'MATLAB is designed for numerical computing.',
              'Matrices and arrays are central data structures.',
              'Scripts execute a sequence of commands.',
              'Plots visualise numerical results.',
              'Toolbox availability depends on the installation and licence.',
            ],
            example:
              'voltage = 12;\ncurrent = 2;\npower = voltage * current;\ndisp(power);',
            exercise: 'Calculate electrical power and display the result using MATLAB.',
            interviewQuestions: [
              'What is MATLAB?',
              'Why is MATLAB used in ECE?',
              'What is a MATLAB script?',
            ],
          },
          {
            id: 'mat-1-2',
            title: 'Vectors, Matrices and Plotting',
            explanation:
              'MATLAB represents numerical data using arrays and matrices. Engineers use vectors for sampled signals and plots to inspect amplitude, frequency and other characteristics.',
            keyPoints: [
              'A vector is a one-dimensional array.',
              'A matrix is a two-dimensional array.',
              'Colon notation creates regularly spaced values.',
              'plot() creates a two-dimensional line plot.',
              'Use axis labels and units.',
            ],
            example:
              't = 0:0.01:1;\nx = sin(2*pi*5*t);\nplot(t, x);\nxlabel("Time (s)");\nylabel("Amplitude");\ntitle("5 Hz Sine Wave");',
            exercise: 'Generate and plot a 10 Hz sine wave for one second.',
            interviewQuestions: [
              'What is a MATLAB matrix?',
              'What does colon notation do?',
              'Why are axes labelled?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which MATLAB function creates a basic line plot?',
            options: ['plot()', 'scan()', 'printf()', 'input()'],
            answer: 0,
            explanation: 'plot() creates a two-dimensional line plot.',
          },
          {
            question: 'Which symbol is commonly used for colon-based ranges?',
            options: [':', '#', '&', '$'],
            answer: 0,
            explanation: 'The colon operator creates regularly spaced ranges.',
          },
        ],
      },
      {
        id: 'mat-module-2',
        title: 'Signal Generation and Analysis',
        description: 'Generate continuous-time concepts and discrete sampled signals.',
        lessons: [
          {
            id: 'mat-2-1',
            title: 'Generating Basic Signals',
            explanation:
              'Communication systems use signals to carry information. MATLAB can generate sine waves, cosine waves, pulses and other sequences for analysis and simulation.',
            keyPoints: [
              'Amplitude describes signal magnitude.',
              'Frequency describes cycles per second.',
              'Period is the inverse of frequency.',
              'Phase shifts the waveform.',
              'Sampling represents a signal at discrete time instants.',
            ],
            example:
              'fs = 1000;\nt = 0:1/fs:1;\nf = 10;\nx = sin(2*pi*f*t);\nplot(t, x);',
            exercise: 'Generate sine waves at 5 Hz and 20 Hz and compare their plots.',
            interviewQuestions: [
              'Define frequency and period.',
              'What is phase?',
              'What is a sampled signal?',
            ],
          },
          {
            id: 'mat-2-2',
            title: 'Sampling Theorem',
            explanation:
              'Sampling converts a continuous-time signal into discrete samples. For a band-limited signal with maximum frequency B, ideal reconstruction requires a sampling frequency greater than twice B, under the theorem assumptions. Practical systems also need suitable anti-aliasing filters.',
            keyPoints: [
              'Sampling frequency is measured in samples per second.',
              'Nyquist rate is twice the highest signal frequency.',
              'Aliasing occurs when sampling is insufficient.',
              'An anti-aliasing filter limits input bandwidth.',
              'Real systems require practical design margins.',
            ],
            example:
              'Highest signal frequency = 100 Hz\nTheoretical Nyquist rate = 200 samples/second\n\nPractical sampling is commonly selected above this minimum.',
            exercise: 'For a signal with a maximum frequency of 3 kHz, calculate the theoretical Nyquist rate.',
            interviewQuestions: [
              'State the sampling theorem.',
              'What is aliasing?',
              'What is an anti-aliasing filter?',
            ],
          },
        ],
        quiz: [
          {
            question: 'What is the theoretical Nyquist rate for a 1 kHz band-limited signal?',
            options: ['500 samples/s', '1,000 samples/s', '2,000 samples/s', '4,000 samples/s'],
            answer: 2,
            explanation: 'The Nyquist rate is twice the highest frequency: 2 × 1,000 = 2,000 samples/s.',
          },
          {
            question: 'What causes aliasing?',
            options: ['Insufficient sampling', 'Correct labelling', 'High screen brightness', 'File compression only'],
            answer: 0,
            explanation: 'Insufficient sampling can make different frequencies appear indistinguishable.',
          },
        ],
      },
      {
        id: 'mat-module-3',
        title: 'Signal Processing',
        description: 'Study basic operations, transforms and filtering.',
        lessons: [
          {
            id: 'mat-3-1',
            title: 'Signal Operations',
            explanation:
              'Signal operations include addition, multiplication, scaling, shifting and reversal. MATLAB arrays allow engineers to perform these operations efficiently on sampled signals.',
            keyPoints: [
              'Addition combines signals.',
              'Scaling changes amplitude.',
              'Time shifting changes signal position.',
              'Multiplication can represent modulation.',
              'Use compatible vector sizes.',
            ],
            example:
              't = 0:0.001:1;\nx1 = sin(2*pi*5*t);\nx2 = 0.5*sin(2*pi*10*t);\ny = x1 + x2;\nplot(t, y);',
            exercise: 'Generate two sine waves and plot their sum.',
            interviewQuestions: [
              'What is signal scaling?',
              'What is time shifting?',
              'What happens when two signals are added?',
            ],
          },
          {
            id: 'mat-3-2',
            title: 'Fourier Transform and Frequency Analysis',
            explanation:
              'Fourier analysis represents a signal in terms of frequency components. The discrete Fourier transform and its efficient implementation, the FFT, help analyse sampled signals and identify frequency content.',
            keyPoints: [
              'Time-domain plots show signal variation over time.',
              'Frequency-domain plots show spectral content.',
              'FFT computes the DFT efficiently.',
              'Frequency resolution depends on sample rate and record length.',
              'Windowing can reduce spectral leakage.',
            ],
            example:
              'fs = 1000;\nt = 0:1/fs:1-1/fs;\nx = sin(2*pi*50*t);\nX = fft(x);\nf = (0:length(X)-1)*fs/length(X);\nplot(f, abs(X));',
            exercise: 'Generate a 50 Hz sine wave and inspect its FFT magnitude spectrum.',
            interviewQuestions: [
              'What is FFT?',
              'Differentiate time and frequency domains.',
              'What is spectral leakage?',
            ],
          },
          {
            id: 'mat-3-3',
            title: 'Digital Filtering',
            explanation:
              'A digital filter modifies a sampled signal to change its frequency content. Low-pass filters retain lower frequencies, high-pass filters retain higher frequencies and band-pass filters retain a selected range.',
            keyPoints: [
              'Filters shape signal frequency response.',
              'Low-pass filters attenuate high frequencies.',
              'High-pass filters attenuate low frequencies.',
              'Cutoff frequency defines an important response point.',
              'Filter order affects complexity and response.',
            ],
            example:
              'Conceptual filter workflow:\n1. Generate or load a sampled signal.\n2. Design a suitable filter.\n3. Apply the filter.\n4. Compare original and filtered signals.',
            exercise: 'Explain which filter is appropriate for removing high-frequency noise from a low-frequency sensor signal.',
            interviewQuestions: [
              'What is a low-pass filter?',
              'What is cutoff frequency?',
              'Differentiate FIR and IIR filters.',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which transform is commonly used to inspect signal frequency components?',
            options: ['Fourier transform', 'Coordinate translation only', 'Sorting', 'Database query'],
            answer: 0,
            explanation: 'Fourier analysis represents a signal in the frequency domain.',
          },
          {
            question: 'Which filter passes low frequencies?',
            options: ['High-pass', 'Low-pass', 'Band-stop only', 'None'],
            answer: 1,
            explanation: 'A low-pass filter retains frequencies below its designed cutoff region.',
          },
        ],
      },
      {
        id: 'mat-module-4',
        title: 'Analog and Digital Modulation',
        description: 'Simulate basic communication modulation techniques.',
        lessons: [
          {
            id: 'mat-4-1',
            title: 'Amplitude and Frequency Modulation',
            explanation:
              'Modulation changes a carrier signal according to information. In amplitude modulation the carrier amplitude varies with the message, while in frequency modulation the instantaneous carrier frequency varies with the message.',
            keyPoints: [
              'A carrier is used to transport information.',
              'AM varies carrier amplitude.',
              'FM varies instantaneous carrier frequency.',
              'Modulation supports practical transmission.',
              'Bandwidth depends on modulation and message properties.',
            ],
            example:
              'AM concept:\nCarrier × (1 + message signal)\n\nA practical simulation uses a high-frequency carrier and a lower-frequency message.',
            exercise: 'Draw an AM block diagram and explain the roles of carrier and message signals.',
            interviewQuestions: [
              'What is modulation?',
              'Differentiate AM and FM.',
              'Why is modulation used?',
            ],
          },
          {
            id: 'mat-4-2',
            title: 'Digital Modulation Basics',
            explanation:
              'Digital modulation maps digital information onto carrier signal properties. Common methods include ASK, FSK and PSK. Their performance can be studied using constellation diagrams and error-rate simulations.',
            keyPoints: [
              'ASK varies carrier amplitude.',
              'FSK varies carrier frequency.',
              'PSK varies carrier phase.',
              'Noise affects symbol detection.',
              'Bit error rate measures detection performance.',
            ],
            example:
              'Digital bits → Modulator → Channel with noise → Demodulator → Recovered bits',
            exercise: 'Compare ASK, FSK and PSK in terms of the carrier property being changed.',
            interviewQuestions: [
              'What is ASK?',
              'What is FSK?',
              'What is PSK?',
              'What is bit error rate?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which modulation technique changes carrier phase?',
            options: ['ASK', 'FSK', 'PSK', 'AM only'],
            answer: 2,
            explanation: 'Phase Shift Keying encodes information through carrier phase changes.',
          },
          {
            question: 'What does BER stand for?',
            options: ['Bit Error Rate', 'Binary Energy Ratio', 'Base Encoding Range', 'Bandwidth Equalisation Result'],
            answer: 0,
            explanation: 'BER is the proportion of received bits that are incorrect.',
          },
        ],
      },
      {
        id: 'mat-module-5',
        title: 'Communication System Simulation',
        description: 'Combine signal generation, modulation and analysis.',
        lessons: [
          {
            id: 'mat-5-1',
            title: 'End-to-End Communication Simulation',
            explanation:
              'A communication simulation models a transmitter, channel and receiver. It allows engineers to test signal generation, modulation, noise effects, demodulation and performance before implementing hardware.',
            keyPoints: [
              'Define system requirements.',
              'Generate source information.',
              'Modulate the information.',
              'Model channel effects.',
              'Demodulate and evaluate recovered data.',
            ],
            example:
              'Source bits → Modulator → Noisy channel → Demodulator → Recovered bits\n\nCompare transmitted and received data to calculate errors.',
            exercise: 'Prepare a block diagram for a digital communication simulation.',
            interviewQuestions: [
              'What is a communication channel?',
              'What is noise?',
              'Why is simulation useful before hardware implementation?',
            ],
          },
        ],
        quiz: [
          {
            question: 'Which block recovers information from a modulated carrier?',
            options: ['Demodulator', 'Power supply', 'Antenna stand', 'Compiler'],
            answer: 0,
            explanation: 'The demodulator recovers the transmitted information.',
          },
        ],
      },
    ],
    projects: [
      {
        title: 'Signal Generator and Analyser',
        description: 'Generate signals and study their time and frequency characteristics.',
        requirements: ['MATLAB or compatible environment', 'Signal generation', 'FFT analysis', 'Plots and observations'],
        outcome: 'A basic signal analysis report and simulation.',
      },
      {
        title: 'Digital Modulation Simulation',
        description: 'Simulate a simple digital modulation and recovery chain.',
        requirements: ['Generate digital bits', 'Implement a modulation method', 'Model noise', 'Compare recovered bits'],
        outcome: 'A digital communication simulation with error analysis.',
      },
    ],
  },
];


// --------------------------------------------------
// EEE BRANCH SKILL COURSES
// Each course uses the same lesson, quiz and project structure as ECE.
// --------------------------------------------------

const eeeLesson = (
  id: string,
  title: string,
  explanation: string,
  keyPoints: string[],
  example: string,
  exercise: string,
  interviewQuestions: string[],
): Lesson => ({ id, title, explanation, keyPoints, example, exercise, interviewQuestions });

const eeeModule = (
  id: string,
  title: string,
  description: string,
  lessons: Lesson[],
  quiz: Module['quiz'],
): Module => ({ id, title, description, lessons, quiz });

export const eeeCourses: SkillCourse[] = [
  {
    id: 'matlab-simulink',
    title: 'MATLAB and Simulink',
    branch: 'EEE',
    level: 'Beginner to Intermediate',
    duration: '5 Weeks',
    description: 'Learn MATLAB programming, numerical calculations, plotting, modelling and Simulink-based simulation for electrical engineering applications.',
    prerequisites: ['Basic mathematics', 'Fundamentals of electrical circuits', 'Basic computer knowledge'],
    modules: [
      eeeModule('matlab-module-1', 'MATLAB Fundamentals', 'Get familiar with the MATLAB environment, variables, commands and calculations.', [
        eeeLesson('matlab-1-1', 'MATLAB Environment and Workspace', 'MATLAB is a technical computing environment used for numerical calculations, data analysis, visualisation and modelling. The Command Window runs commands, the Workspace displays variables, and scripts store reusable sequences of instructions.', ['Use the Command Window for individual commands.', 'Use scripts to save and rerun code.', 'Variables are stored in the Workspace.', 'Use semicolons to suppress command-window output.', 'Use help and doc to learn functions.'], 'voltage = 230;\ncurrent = 5;\npower = voltage * current;\ndisp(power)', 'Create a script that calculates electrical power for three voltage and current pairs.', ['What is MATLAB used for?', 'What is the Workspace?', 'Why are scripts useful?']),
        eeeLesson('matlab-1-2', 'Variables, Vectors and Matrices', 'MATLAB stores numerical data naturally in vectors and matrices. Indexing starts at one. Matrix operations and element-wise operations use different operators and should be selected carefully.', ['Create row vectors with square brackets.', 'Use colon notation to create ranges.', 'Use semicolons to separate matrix rows.', 'Use A*B for matrix multiplication.', 'Use .* for element-wise multiplication.'], 'time = 0:0.1:1;\nvoltage = [10 12 14 16];\nA = [1 2; 3 4];\nB = A .* 2;', 'Create a 2-by-3 matrix of measured voltage values and calculate its maximum and average.', ['What is a matrix?', 'How does MATLAB indexing begin?', 'Differentiate * and .*?']),
      ], [
        { question: 'Which symbol is commonly used to create a row vector?', options: ['( )', '[ ]', '{ }', '< >'], answer: 1, explanation: 'Square brackets create row and column vectors in MATLAB.' },
        { question: 'Which operator performs element-wise multiplication?', options: ['*', '.*', '/', '^'], answer: 1, explanation: 'The dot before the operator requests element-wise multiplication.' },
      ]),
      eeeModule('matlab-module-2', 'Programming and Data Visualisation', 'Write reusable scripts and functions, use conditions and loops, and create engineering plots.', [
        eeeLesson('matlab-2-1', 'Conditions, Loops and Functions', 'MATLAB supports if, elseif and else decisions, for and while loops, and user-defined functions. Functions help organise calculations such as power, impedance and efficiency.', ['if selects a path based on a condition.', 'for repeats a known number of times.', 'while repeats while a condition remains true.', 'Functions can accept inputs and return outputs.', 'Validate input values before calculations.'], 'for k = 1:5\n    fprintf(\"Reading %d\\n\", k);\nend\n\nfunction p = calcPower(v, i)\n    p = v * i;\nend', 'Write a function that calculates single-phase real power from voltage, current and power factor.', ['What is the purpose of a function?', 'Differentiate for and while loops.', 'What does elseif do?']),
        eeeLesson('matlab-2-2', 'Engineering Plots and Data Import', 'Plots help engineers interpret measurements and simulation results. MATLAB can create line plots, labels, legends and grids, and import data from common text and spreadsheet formats.', ['Use plot(x,y) for line graphs.', 'Add xlabel, ylabel and title.', 'Use legend for multiple data series.', 'Use grid on to improve readability.', 'Check units and missing values in imported data.'], 't = 0:0.01:0.2;\nv = 230*sin(2*pi*50*t);\nplot(t,v);\nxlabel(\"Time (s)\"); ylabel(\"Voltage (V)\");\ntitle(\"50 Hz Voltage\"); grid on;', 'Plot a 50 Hz sinusoidal voltage and label its axes with correct units.', ['Why are axis labels important?', 'What does plot() do?', 'Why should imported data be checked?']),
      ], [
        { question: 'Which MATLAB statement repeats instructions a fixed number of times?', options: ['if', 'for', 'switch', 'try'], answer: 1, explanation: 'A for loop is commonly used when the iteration range is known.' },
        { question: 'Which command labels the horizontal axis?', options: ['ylabel', 'legend', 'xlabel', 'title'], answer: 2, explanation: 'xlabel assigns the horizontal-axis label.' },
      ]),
      eeeModule('matlab-module-3', 'Electrical Circuit Analysis', 'Apply MATLAB to DC networks, AC quantities, impedance and power calculations.', [
        eeeLesson('matlab-3-1', 'DC Circuit Calculations', 'MATLAB can automate Ohm’s law, series and parallel resistance, Kirchhoff-law calculations and power calculations. The engineer must still define the circuit model and verify units.', ['Ohm’s law is V = I R.', 'Series resistances add directly.', 'Parallel resistance uses reciprocal addition.', 'Power can be calculated using V I or I²R.', 'Check that units are consistent.'], 'R1 = 10; R2 = 20;\nRseries = R1 + R2;\nRparallel = 1/(1/R1 + 1/R2);\nV = 12; I = V/Rseries;\nP = V*I;', 'Write a script to calculate total resistance, current and power for a two-resistor series circuit.', ['State Ohm’s law.', 'How are series resistances combined?', 'How do you calculate electrical power?']),
        eeeLesson('matlab-3-2', 'AC Circuits and Impedance', 'In sinusoidal steady-state analysis, resistance and reactance are represented by complex impedance. MATLAB complex numbers can be used to calculate magnitude, phase, current and power factor.', ['Inductive reactance is XL = 2πfL.', 'Capacitive reactance magnitude is XC = 1/(2πfC).', 'Impedance has magnitude and phase.', 'Use complex numbers for phasor calculations.', 'Power factor is related to the phase difference.'], 'f = 50; R = 20; L = 0.1;\nXL = 2*pi*f*L;\nZ = R + 1i*XL;\nZmag = abs(Z);\nphaseDeg = angle(Z)*180/pi;', 'Calculate the impedance magnitude and phase of a series RL circuit at 50 Hz.', ['What is impedance?', 'What is inductive reactance?', 'What does power factor represent?']),
      ], [
        { question: 'Which law relates voltage, current and resistance?', options: ['Faraday law', 'Ohm law', 'Lenz law', 'Gauss law'], answer: 1, explanation: 'Ohm’s law states V = IR for an ohmic element under the stated conditions.' },
        { question: 'Which MATLAB value represents the imaginary unit?', options: ['pi', 'i or j', 'eps', 'NaN'], answer: 1, explanation: 'MATLAB uses i and j as the default imaginary-unit symbols.' },
      ]),
      eeeModule('matlab-module-4', 'Power Systems and Control Simulation', 'Explore basic power-system calculations, dynamic response and control-system modelling.', [
        eeeLesson('matlab-4-1', 'Power System Data and Load Calculations', 'MATLAB can process load data, calculate demand and plot load profiles. Simple models can compare connected load, maximum demand, load factor and energy use.', ['Record load values with time and units.', 'Demand is the load over a specified interval.', 'Load factor compares average load with peak load.', 'Energy is the integral of power over time.', 'Document assumptions in simplified models.'], 'time = 0:1:5;\nloadKW = [10 12 15 11 9 8];\npeakLoad = max(loadKW);\navgLoad = mean(loadKW);\nloadFactor = avgLoad/peakLoad;', 'Create a daily sample load profile and calculate its peak load and average load.', ['What is peak demand?', 'Define load factor.', 'How is energy related to power and time?']),
        eeeLesson('matlab-4-2', 'Introduction to Control Systems', 'A control system uses feedback to make a process follow a desired reference. MATLAB control-system tools can represent transfer functions and examine time responses when the relevant toolbox is available.', ['A reference is the desired value.', 'Feedback compares output with reference.', 'A controller acts on the error.', 'Transfer functions describe input-output behaviour.', 'Check model assumptions and stability.'], 's = tf(\"s\");\nG = 1/(s^2 + 3*s + 2);\nstep(G); grid on;\ntitle(\"Example Step Response\");', 'Draw a closed-loop speed-control block diagram and identify reference, controller, plant and feedback.', ['What is feedback?', 'What is a transfer function?', 'What is steady-state error?']),
      ], [
        { question: 'What does load factor compare?', options: ['Average load to peak load', 'Voltage to resistance', 'Frequency to time', 'Current to impedance'], answer: 0, explanation: 'Load factor is average load divided by peak load over the chosen period.' },
        { question: 'What is the purpose of feedback?', options: ['Compare output with reference', 'Remove all sensors', 'Increase resistance', 'Store energy'], answer: 0, explanation: 'Feedback uses measured output to compare system behaviour with the reference.' },
      ]),
      eeeModule('matlab-module-5', 'Simulink and Practical Projects', 'Build block-diagram models and complete basic electrical engineering simulations.', [
        eeeLesson('matlab-5-1', 'Simulink Interface and Blocks', 'Simulink is a block-diagram environment for modelling and simulating dynamic systems. Models connect source, processing and sink blocks, then run using selected solver and simulation settings.', ['A model is built from connected blocks.', 'Sources generate input signals.', 'Sinks display or record outputs.', 'Connections represent signal flow.', 'Solver settings affect simulation results.'], 'Example model: Step block → Transfer Function block → Scope block.\nSet model stop time, run the simulation and inspect the Scope output.', 'Build a simple step-input model using a source, a first-order transfer function and a Scope.', ['What is Simulink?', 'What is a block in a model?', 'What does a Scope display?']),
        eeeLesson('matlab-5-2', 'Model Validation and Reporting', 'A simulation is useful only when its assumptions and results are checked. Compare expected behaviour with output, vary parameters and document model settings, plots and limitations.', ['Check units and initial conditions.', 'Compare results with hand calculations.', 'Change one parameter at a time.', 'Record solver and simulation settings.', 'Explain limitations of the model.'], 'Validation checklist:\n1. Verify block connections.\n2. Check parameter units.\n3. Run a baseline case.\n4. Compare with an analytical estimate.\n5. Record plots and observations.', 'Prepare a short report for an RL circuit simulation with model diagram, parameter table, plot and conclusion.', ['Why is model validation necessary?', 'What is a solver?', 'Why should simulation assumptions be reported?']),
      ], [
        { question: 'Which Simulink block is commonly used to view a signal?', options: ['Scope', 'Constant only', 'Ground', 'Terminator'], answer: 0, explanation: 'A Scope displays signal behaviour over simulation time.' },
        { question: 'What should be done before trusting a simulation?', options: ['Validate the model', 'Hide the parameters', 'Ignore units', 'Remove the output'], answer: 0, explanation: 'Model validation checks whether the assumptions and results are reasonable.' },
      ]),
    ],
    projects: [
      { title: 'AC and DC Circuit Calculator', description: 'Create a MATLAB script that calculates circuit quantities and plots a waveform.', requirements: ['MATLAB or compatible environment', 'Ohm’s law calculations', 'AC impedance calculation', 'Clear plots and units'], outcome: 'A documented electrical calculation and visualisation tool.' },
      { title: 'Closed-Loop Motor Speed Model', description: 'Build a simple feedback model and study its response to a reference change.', requirements: ['Simulink or a documented block diagram', 'Reference and feedback path', 'Plant model', 'Response plot and observations'], outcome: 'A basic control-system simulation report.' },
    ],
  },
  {
    id: 'plc-programming',
    title: 'PLC Programming',
    branch: 'EEE',
    level: 'Beginner',
    duration: '5 Weeks',
    description: 'Learn programmable logic controller fundamentals, industrial inputs and outputs, ladder logic, timers, counters, troubleshooting and automation projects.',
    prerequisites: ['Basic electrical circuits', 'Digital logic fundamentals', 'Interest in industrial automation'],
    modules: [
      eeeModule('plc-module-1', 'PLC Fundamentals and Hardware', 'Understand industrial automation, PLC architecture, wiring concepts and safe commissioning.', [
        eeeLesson('plc-1-1', 'Introduction to PLCs', 'A programmable logic controller is an industrial computer designed to monitor inputs, execute a user program and control outputs. PLCs are used where reliable and maintainable machine control is required.', ['PLC reads input states.', 'The CPU executes the user program.', 'Outputs operate suitable devices through interfaces.', 'The scan cycle repeats continuously.', 'Safety functions require appropriate safety-rated design.'], 'Input sensors → PLC input module → CPU program → Output module → Indicator or actuator', 'Draw a PLC block diagram for a conveyor that detects an object and controls a motor starter.', ['What is a PLC?', 'What are the main PLC blocks?', 'What is a scan cycle?']),
        eeeLesson('plc-1-2', 'PLC Hardware and I/O', 'A PLC system may contain a power supply, CPU, digital and analogue I/O modules, communication interfaces and a programming device. Wiring must follow the exact controller and module documentation.', ['Digital inputs detect discrete states.', 'Digital outputs control compatible loads or interposing devices.', 'Analogue modules handle continuous signals.', 'Common signals include 24 V DC and 4–20 mA.', 'Check isolation, ratings and wiring diagrams.'], 'Example signal list:\nI0.0 = Start push button\nI0.1 = Stop push button\nI0.2 = Conveyor sensor\nQ0.0 = Motor contactor command', 'Prepare an I/O list for a tank with low-level and high-level switches and a pump command.', ['Differentiate digital and analogue I/O.', 'What is an I/O module?', 'Why is an interposing relay sometimes used?']),
      ], [
        { question: 'What is the primary role of a PLC?', options: ['Industrial control', 'Image editing', 'Web browsing', 'Audio recording'], answer: 0, explanation: 'PLCs execute control logic for industrial processes and machines.' },
        { question: 'Which is an example of an analogue signal?', options: ['4–20 mA level signal', 'Start push button state', 'Limit switch state', 'Emergency stop contact state'], answer: 0, explanation: 'A 4–20 mA signal represents a continuously varying process value.' },
      ]),
      eeeModule('plc-module-2', 'Ladder Logic Basics', 'Create contacts, coils, branches and simple interlocking logic.', [
        eeeLesson('plc-2-1', 'Ladder Diagram Elements', 'Ladder logic is a graphical PLC programming language that resembles relay control diagrams. Contacts represent logical conditions and coils represent output or internal bits, according to the PLC platform.', ['Normally open and normally closed instructions test logic states.', 'Coils write an output or internal bit.', 'Rungs are evaluated according to platform execution rules.', 'Use meaningful tag names.', 'Verify the actual instruction semantics in the PLC software.'], 'Conceptual rung:\n|----[ Start_PB ]----[/ Stop_PB ]--------( Motor )----|', 'Create a rung that turns on a pilot lamp when a start input is active and a stop input is inactive.', ['What is a rung?', 'What does a contact instruction represent?', 'What does a coil do?']),
        eeeLesson('plc-2-2', 'Seal-In and Interlocking', 'A seal-in circuit keeps a motor command active after a momentary start input, until a stop condition breaks the logic. Interlocks prevent incompatible operations from occurring together.', ['A seal-in path holds the run command.', 'A stop condition should remove the run command.', 'Interlocks enforce operating constraints.', 'Use feedback to confirm contactor or machine state.', 'Emergency-stop design must not rely solely on ordinary PLC logic.'], 'Conceptual logic:\nRun = (Start OR RunFeedback) AND NOT Stop\nAdd an interlock condition before energising the output.', 'Design a forward/reverse motor control logic diagram with mutual interlocking and explain its conditions.', ['What is a seal-in circuit?', 'Why are interlocks used?', 'Why is feedback useful?']),
      ], [
        { question: 'Which ladder element commonly represents an output command?', options: ['Coil', 'Rung number', 'Comment', 'Wire label'], answer: 0, explanation: 'A coil instruction writes a logical output or internal bit.' },
        { question: 'What is the purpose of an interlock?', options: ['Prevent conflicting operations', 'Increase screen brightness', 'Store a backup file', 'Change motor colour'], answer: 0, explanation: 'Interlocks prevent unsafe or incompatible states.' },
      ]),
      eeeModule('plc-module-3', 'Timers, Counters and Comparisons', 'Use time-based and count-based instructions for common automation sequences.', [
        eeeLesson('plc-3-1', 'PLC Timer Instructions', 'Timer instructions create time-dependent logic. Common timer types include on-delay, off-delay and retentive timers; exact names and behaviour vary by PLC platform.', ['On-delay activates after a preset time.', 'Off-delay delays deactivation.', 'Retentive timers preserve accumulated time under defined conditions.', 'Preset and accumulated values use configured time units.', 'Test timer reset behaviour.'], 'Sequence concept:\nStart condition becomes true → TON timer starts → Done bit becomes true after preset time.', 'Design a delayed-start indicator that turns on five seconds after a sensor is detected.', ['What is an on-delay timer?', 'What is a preset time?', 'How does a retentive timer differ?']),
        eeeLesson('plc-3-2', 'Counters and Compare Instructions', 'Counters track events such as product pulses. Comparison instructions evaluate values and can trigger alarms or process actions when thresholds are reached.', ['Up counters increment on qualifying events.', 'Down counters decrement.', 'Reset counters deliberately.', 'Compare instructions include greater-than and equality.', 'Consider sensor bounce and missed pulses.'], 'Conceptual sequence:\nProduct sensor pulse → Counter increments\nIf count >= 10 → Set Batch_Complete', 'Create a batch counter that stops a conveyor after ten detected products and resets for the next batch.', ['What is a counter?', 'Why is reset needed?', 'What is a comparison instruction?']),
      ], [
        { question: 'Which timer delays activation until a preset time has elapsed?', options: ['On-delay timer', 'Counter', 'Comparator', 'High-speed output'], answer: 0, explanation: 'An on-delay timer delays its done condition after the input becomes true.' },
        { question: 'Which instruction is used to test whether a count reached ten?', options: ['Comparison', 'Comment', 'Upload', 'Watch table'], answer: 0, explanation: 'A comparison instruction evaluates the counter value against the target.' },
      ]),
      eeeModule('plc-module-4', 'Analogue Signals and Industrial Communication', 'Understand analogue scaling, sensor signals, tags and communication basics.', [
        eeeLesson('plc-4-1', 'Analogue Input Scaling', 'Analogue modules convert a physical signal into a digital value. Scaling maps the raw module range to engineering units such as pressure, temperature or level.', ['Read module input ranges from documentation.', 'Scale raw values to engineering units.', 'Detect under-range and over-range conditions.', 'Use filtering carefully.', 'Calibrate and validate the measurement chain.'], 'Example linear scaling:\nEngineeringValue = (Raw - RawMin) * (EUmax - EUmin) / (RawMax - RawMin) + EUmin', 'Scale a hypothetical 4–20 mA transmitter range to 0–100 bar using the formula and sample values.', ['What is signal scaling?', 'Why are engineering units important?', 'What can an out-of-range signal indicate?']),
        eeeLesson('plc-4-2', 'Industrial Communication Basics', 'Industrial controllers exchange data with drives, remote I/O, HMIs and supervisory systems using communication protocols. Network choice depends on equipment support and application requirements.', ['Identify protocol and physical layer separately.', 'Use correct addressing and network settings.', 'Check cable, termination and topology requirements.', 'Use diagnostics to locate communication faults.', 'Apply access control and network segmentation.'], 'Communication path:\nPLC ↔ Industrial Ethernet switch ↔ HMI\nPLC ↔ Supported field device network ↔ Drive', 'Draw a network layout for a PLC, HMI and variable-frequency drive and label the data exchanged.', ['Why do PLCs communicate with HMIs?', 'What is a network address?', 'How can a communication fault be diagnosed?']),
      ], [
        { question: 'What does scaling convert?', options: ['Raw analogue value to engineering units', 'A ladder rung to a photograph', 'A motor into a sensor', 'A cable into a program'], answer: 0, explanation: 'Scaling maps module values to meaningful process units.' },
        { question: 'Which device commonly provides an operator interface to a PLC?', options: ['HMI', 'Fuse only', 'Terminal block', 'Contactor coil'], answer: 0, explanation: 'An HMI displays process information and allows authorised operator interaction.' },
      ]),
      eeeModule('plc-module-5', 'Commissioning, Troubleshooting and Projects', 'Plan, test and document a PLC application safely.', [
        eeeLesson('plc-5-1', 'PLC Testing and Troubleshooting', 'Systematic troubleshooting checks the power supply, controller status, I/O wiring, program logic and field devices. Online monitoring can help identify which condition is not behaving as expected.', ['Read controller diagnostic indicators.', 'Verify field input states.', 'Monitor logic conditions and output commands.', 'Check wiring against drawings.', 'Follow isolation and lockout procedures before electrical work.'], 'Troubleshooting order:\n1. Confirm safe state.\n2. Check supply and controller status.\n3. Verify input signals.\n4. Monitor program logic.\n5. Check output device and feedback.', 'Prepare a fault-finding checklist for a conveyor that does not start when the start button is pressed.', ['What is online monitoring?', 'Why check input status first?', 'What is lockout/tagout?']),
        eeeLesson('plc-5-2', 'Documentation and Commissioning', 'Commissioning confirms that the installed system matches its design and operates as intended. Documentation includes I/O lists, wiring diagrams, tag descriptions, test records and backup copies.', ['Review drawings before energising.', 'Test each input and output.', 'Verify normal and fault conditions.', 'Record changes and test results.', 'Back up the approved PLC project.'], 'Commissioning record:\nTest item | Expected result | Actual result | Pass/Fail | Remarks', 'Prepare a commissioning test sheet for a small tank-level pump controller.', ['What is commissioning?', 'Why are backups important?', 'What should an I/O test record contain?']),
      ], [
        { question: 'What should be checked before troubleshooting live industrial equipment?', options: ['Safe isolation procedure', 'Only the screen colour', 'The project title', 'The operator wallpaper'], answer: 0, explanation: 'Follow site safety procedures and isolate hazardous energy where required.' },
        { question: 'Which document lists PLC input and output signals?', options: ['I/O list', 'Marketing brochure', 'Invoice only', 'Attendance sheet'], answer: 0, explanation: 'An I/O list identifies field signals and their controller addresses or tags.' },
      ]),
    ],
    projects: [
      { title: 'Automatic Water Tank Controller', description: 'Design PLC logic to control a pump using low- and high-level switches.', requirements: ['PLC simulator or trainer', 'Two level inputs', 'Pump output command', 'Interlocks and test cases'], outcome: 'A documented tank-control program with operating sequence and tests.' },
      { title: 'Conveyor Batch Counter', description: 'Count products on a conveyor and stop after a target batch size.', requirements: ['Product sensor input', 'Counter instruction', 'Motor output logic', 'Reset and fault handling'], outcome: 'A simulated batch-counting automation project.' },
    ],
  },
  {
    id: 'scada-systems',
    title: 'SCADA Systems',
    branch: 'EEE',
    level: 'Beginner to Intermediate',
    duration: '4 Weeks',
    description: 'Understand supervisory control and data acquisition, HMI screens, tags, alarms, trends, communication and industrial monitoring.',
    prerequisites: ['Basic electrical engineering', 'Basic PLC awareness recommended', 'Computer fundamentals'],
    modules: [
      eeeModule('scada-module-1', 'SCADA Fundamentals and Architecture', 'Learn the purpose and main components of supervisory monitoring systems.', [
        eeeLesson('scada-1-1', 'Introduction to SCADA', 'SCADA stands for Supervisory Control and Data Acquisition. It allows operators to monitor distributed processes, view measurements, acknowledge alarms and issue authorised supervisory commands.', ['SCADA provides supervisory visibility.', 'Field devices measure process conditions.', 'Controllers perform local control.', 'SCADA gathers and presents process data.', 'Critical control should remain appropriately designed at the control-system level.'], 'Field sensors → PLC/RTU → Communication network → SCADA server → Operator HMI', 'Draw a SCADA architecture for monitoring a water-treatment plant with two pumping stations.', ['What does SCADA stand for?', 'What is supervisory control?', 'Why are PLCs used with SCADA?']),
        eeeLesson('scada-1-2', 'SCADA Components: PLC, RTU, Server and HMI', 'A SCADA architecture can include PLCs or RTUs, communication infrastructure, servers, historian services and operator workstations. Roles vary by system design and vendor.', ['PLC handles local machine or process logic.', 'RTU supports remote telemetry and control.', 'Servers collect and manage supervisory data.', 'HMI presents process information to operators.', 'Historian stores time-stamped process records.'], 'Example roles:\nPLC = local pump sequence\nRTU = remote reservoir telemetry\nSCADA server = data collection\nHMI = operator display', 'Create a component diagram for a remote substation monitoring system and describe each component.', ['What is an RTU?', 'What is an HMI?', 'What is a historian?']),
      ], [
        { question: 'What is the main purpose of SCADA?', options: ['Supervisory monitoring and data acquisition', 'Word processing', 'Graphic design', 'Personal messaging'], answer: 0, explanation: 'SCADA supports monitoring and supervisory operation of industrial processes.' },
        { question: 'Which component commonly displays process values to an operator?', options: ['HMI', 'Fuse', 'Cable gland', 'Transformer core'], answer: 0, explanation: 'The HMI presents process data and operator controls.' },
      ]),
      eeeModule('scada-module-2', 'HMI Design and Tag Management', 'Design readable operator screens and organise process tags.', [
        eeeLesson('scada-2-1', 'HMI Screen Design', 'An HMI screen should communicate process state clearly and consistently. Good design uses meaningful labels, units, sensible grouping and restrained colour to help operators identify abnormal conditions.', ['Show process values with units.', 'Use consistent symbols and navigation.', 'Distinguish alarm states clearly.', 'Avoid unnecessary decoration and clutter.', 'Provide context for commands and confirmations.'], 'Example screen elements:\nPump P-101: RUNNING\nDischarge pressure: 4.2 bar\nTank level: 68 %\nAlarm banner: Low suction pressure', 'Sketch an HMI screen for two pumps and one storage tank, including status, level, pressure and alarm information.', ['What makes an HMI screen usable?', 'Why display engineering units?', 'Why should colours be used consistently?']),
        eeeLesson('scada-2-2', 'Tags, Data Types and I/O Mapping', 'A SCADA tag represents a process value, state or command. Tags map controller addresses to readable names and may include data type, scaling, units and update settings.', ['Use descriptive tag names.', 'Choose suitable data types.', 'Map tags to correct controller addresses.', 'Document units and scaling.', 'Separate status feedback from command tags.'], 'Example tags:\nPump01_RunFeedback : Boolean\nPump01_StartCommand : Boolean\nTank_Level_Percent : Real\nHeader_Pressure_bar : Real', 'Prepare a tag list for a motor, a pressure transmitter and a tank-level transmitter.', ['What is a SCADA tag?', 'Why is tag naming important?', 'Differentiate command and feedback tags?']),
      ], [
        { question: 'Which tag type is suitable for a pump running state?', options: ['Boolean', 'Image file', 'Audio stream', 'Paragraph'], answer: 0, explanation: 'A running state is typically represented as a Boolean status.' },
        { question: 'Why should a process value include units?', options: ['To interpret the measurement correctly', 'To increase network speed', 'To change the sensor', 'To remove alarms'], answer: 0, explanation: 'Units give meaning and prevent ambiguity in displayed values.' },
      ]),
      eeeModule('scada-module-3', 'Alarms, Events and Trends', 'Understand alarm management, event records and historical trend analysis.', [
        eeeLesson('scada-3-1', 'Alarm Management', 'An alarm informs an operator of an abnormal condition that requires attention or action. Alarm design should focus on meaningful, actionable conditions rather than generating excessive notifications.', ['Define alarm limits from process requirements.', 'Provide clear alarm messages.', 'Prioritise by consequence and urgency.', 'Record acknowledgement and timestamps.', 'Review nuisance and repeated alarms.'], 'Example alarm:\nTag: Tank_Level\nCondition: Level below 15 %\nMessage: Storage tank level low\nOperator response: Verify inlet supply and follow site procedure', 'Create a small alarm list for high temperature, low tank level and motor overload, with message and suggested operator response.', ['What is an alarm?', 'What is alarm acknowledgement?', 'What is a nuisance alarm?']),
        eeeLesson('scada-3-2', 'Trends and Historian Data', 'Trends show how process values change over time. Historical records help engineers investigate events, compare operating periods and identify recurring problems.', ['Live trends show current behaviour.', 'Historical trends use stored records.', 'Select an appropriate time range.', 'Use clear scales and units.', 'Check sampling and data gaps before analysis.'], 'Trend study:\nPlot motor current and discharge pressure against time.\nCompare both traces around a pump start event.', 'Describe how a trend of motor current and vibration could help investigate repeated equipment trips.', ['What is a trend?', 'What is a historian?', 'Why are timestamps important?']),
      ], [
        { question: 'What should a good alarm message provide?', options: ['Clear condition and useful context', 'Only a random number', 'A decorative image', 'No information'], answer: 0, explanation: 'An alarm should communicate the abnormal condition clearly so the operator can respond.' },
        { question: 'What is the main use of a historical trend?', options: ['Study process behaviour over time', 'Edit a PLC circuit board', 'Replace all sensors', 'Change cable insulation'], answer: 0, explanation: 'Historical trends support analysis of past process behaviour.' },
      ]),
      eeeModule('scada-module-4', 'Communication and System Security', 'Learn data exchange between control devices and supervisory software, plus essential security principles.', [
        eeeLesson('scada-4-1', 'Industrial Protocols and Data Exchange', 'SCADA systems use supported protocols to exchange values and commands with controllers and remote devices. Configuration includes endpoints, addressing, data mapping and update rates.', ['Use protocols supported by both endpoints.', 'Confirm address and register mapping.', 'Check update rates and timeouts.', 'Validate data quality and stale values.', 'Use vendor documentation for exact configuration.'], 'Communication checklist:\nDevice address → Protocol settings → Tag mapping → Quality status → Test value updates', 'Draw the data path for a pressure transmitter connected to a PLC whose pressure tag is displayed on an HMI.', ['Why is tag mapping needed?', 'What does stale data mean?', 'Why should communication timeouts be configured?']),
        eeeLesson('scada-4-2', 'SCADA Cybersecurity Basics', 'Industrial control systems need security controls that protect availability, integrity and authorised operation. Security should be designed around the operational environment and applicable standards.', ['Use unique accounts and least privilege.', 'Segment business and control networks.', 'Restrict remote access and monitor it.', 'Maintain tested backups and recovery plans.', 'Apply changes through controlled procedures.'], 'Defence-in-depth examples:\nUser access control\nNetwork segmentation\nApproved remote access\nBackups and recovery testing\nSecurity event monitoring', 'Prepare a basic security checklist for a small PLC-SCADA training network.', ['Why is network segmentation useful?', 'What is least privilege?', 'Why should backups be tested?']),
      ], [
        { question: 'What does stale SCADA data indicate?', options: ['The value may not be updating', 'The sensor is always perfect', 'The alarm is deleted', 'The display is a photograph'], answer: 0, explanation: 'Stale data may indicate a communication or update problem.' },
        { question: 'Which practice limits users to the access they need?', options: ['Least privilege', 'Shared administrator password', 'Open access', 'No authentication'], answer: 0, explanation: 'Least privilege reduces unnecessary permissions.' },
      ]),
      eeeModule('scada-module-5', 'SCADA Testing and Practical Projects', 'Plan system tests, troubleshoot common faults and document a small supervisory application.', [
        eeeLesson('scada-5-1', 'Testing and Troubleshooting', 'SCADA troubleshooting checks the complete path from field measurement through controller, network, server and HMI. The displayed value should be compared with controller data and field measurements.', ['Confirm field instrument operation.', 'Check PLC or RTU data first.', 'Verify network and server status.', 'Inspect tag address, type and scaling.', 'Record symptoms and corrective actions.'], 'Fault isolation:\nField sensor → PLC input → PLC tag → Network → SCADA tag → HMI display', 'Prepare a step-by-step test plan for an HMI that displays zero even though a pressure transmitter is operating.', ['Where should troubleshooting begin?', 'Why compare field and controller values?', 'What is a data-quality indicator?']),
        eeeLesson('scada-5-2', 'Documentation and Project Reporting', 'A SCADA project report describes process requirements, architecture, tag database, screen layouts, alarms, trends, security assumptions and test evidence.', ['Document architecture and data flow.', 'Maintain a tag database.', 'List alarms and priorities.', 'Include screen captures or drawings.', 'Record test results and known limitations.'], 'Report outline:\nObjective → Architecture → Tag list → HMI design → Alarm list → Test cases → Results', 'Prepare a project report outline for a water-tank monitoring dashboard.', ['What belongs in a SCADA report?', 'Why maintain a tag database?', 'What is a test case?']),
      ], [
        { question: 'If an HMI value is wrong, what is a useful first comparison?', options: ['Compare field and PLC values', 'Change screen colours', 'Delete the tag database', 'Ignore the transmitter'], answer: 0, explanation: 'Comparing field and controller values helps locate where the incorrect value enters the system.' },
        { question: 'Which document records SCADA tag names and properties?', options: ['Tag database/list', 'Attendance register', 'Invoice', 'Poster'], answer: 0, explanation: 'The tag list records names, addresses, types, units and related configuration.' },
      ]),
    ],
    projects: [
      { title: 'Water Tank SCADA Dashboard', description: 'Design a supervisory screen for tank level, pump status and alarms.', requirements: ['HMI mock-up or SCADA training software', 'Tag list', 'Level trend', 'Low-level and high-level alarms'], outcome: 'A documented monitoring dashboard design.' },
      { title: 'Substation Monitoring Overview', description: 'Create a conceptual SCADA overview for selected electrical measurements and breaker statuses.', requirements: ['Single-line overview', 'Voltage and current tags', 'Breaker status tags', 'Alarm and event list'], outcome: 'A basic electrical monitoring screen and tag specification.' },
    ],
  },
  {
    id: 'etap',
    title: 'ETAP Power System Analysis',
    branch: 'EEE',
    level: 'Intermediate',
    duration: '5 Weeks',
    description: 'Learn the fundamentals of electrical power-system modelling and analysis using ETAP-style workflows, including load flow, short circuit, protection and reporting.',
    prerequisites: ['Power system fundamentals', 'Three-phase circuit basics', 'Per-unit system recommended'],
    modules: [
      eeeModule('etap-module-1', 'Power System Modelling Fundamentals', 'Understand one-line diagrams, equipment data and project model setup.', [
        eeeLesson('etap-1-1', 'Introduction to ETAP and Power System Studies', 'ETAP is an engineering software platform used for modelling and analysing electrical power systems. Engineers create a network model and run studies such as load flow, short circuit and protection coordination.', ['A model represents an electrical network.', 'A one-line diagram simplifies a three-phase system.', 'Equipment data strongly affects results.', 'Study assumptions must be recorded.', 'Software results require engineering review.'], 'Typical network:\nUtility source → Transformer → Main bus → Feeder → Motor load', 'Draw a one-line diagram for a utility supply, transformer, main bus and two outgoing feeders.', ['What is a one-line diagram?', 'Name three power-system studies.', 'Why must equipment data be accurate?']),
        eeeLesson('etap-1-2', 'Buses, Cables, Transformers and Loads', 'A power-system model uses buses as connection nodes and includes sources, transformers, cables, switchgear and loads. Ratings, impedances and operating conditions are entered from reliable equipment data.', ['Buses connect network elements.', 'Transformers change voltage levels.', 'Cable impedance affects voltage drop and fault current.', 'Loads may be represented by suitable load models.', 'Use nameplate and manufacturer data where available.'], 'Model data examples:\nTransformer: rated kVA, primary/secondary voltage, impedance\nCable: length, conductor, installation and impedance\nLoad: kW, kvar or kVA and operating demand', 'Prepare a data-collection sheet for a transformer, cable feeder and induction motor before modelling.', ['What is a bus?', 'Which transformer data is needed?', 'Why does cable length matter?']),
      ], [
        { question: 'What does a one-line diagram represent?', options: ['Simplified electrical network', 'Mechanical assembly only', 'Software source code', 'Building floor plan'], answer: 0, explanation: 'A one-line diagram presents a simplified view of an electrical power system.' },
        { question: 'Which item is a network connection node?', options: ['Bus', 'Bearing', 'Piston', 'Thermocouple only'], answer: 0, explanation: 'Buses are nodes where power-system elements connect.' },
      ]),
      eeeModule('etap-module-2', 'Load Flow Analysis', 'Understand steady-state voltage, power flow, losses and operating limits.', [
        eeeLesson('etap-2-1', 'Load Flow Concepts and Inputs', 'Load flow calculates steady-state bus voltages, phase angles, branch power flows and losses for a defined network operating condition. Results depend on source settings, network impedances and load assumptions.', ['Specify source and operating conditions.', 'Enter loads and equipment impedances.', 'Bus types and control settings affect the solution.', 'Check voltage magnitude and phase angle.', 'Review convergence and warnings.'], 'Study workflow:\nBuild network → Enter data → Set operating case → Run load flow → Review bus and branch results', 'List the minimum input information needed to run a basic load-flow study of a transformer-fed load bus.', ['What does load flow calculate?', 'What is a bus voltage profile?', 'Why can a load-flow case fail to converge?']),
        eeeLesson('etap-2-2', 'Voltage Profile, Losses and Corrections', 'Load-flow results help identify low or high voltage, heavily loaded equipment and system losses. Possible remedies must be evaluated against the network design and operating requirements.', ['Check bus voltage against applicable limits.', 'Review transformer and cable loading.', 'Identify real and reactive power losses.', 'Power-factor correction can reduce reactive demand.', 'Tap changes and capacitor placement need engineering assessment.'], 'Example review:\nBus voltage = 0.92 pu\nCheck study limits and feeder loading before selecting a corrective action.', 'Write a short interpretation of a load-flow report showing one low-voltage bus and an overloaded feeder.', ['What is per-unit voltage?', 'How can reactive power affect voltage?', 'What does feeder loading indicate?']),
      ], [
        { question: 'Which study calculates steady-state bus voltages and power flows?', options: ['Load flow', 'Harmonic animation', 'Cable drawing', 'Thermal imaging'], answer: 0, explanation: 'Load-flow analysis solves steady-state voltage and power distribution.' },
        { question: 'What does a per-unit value of 1.0 represent?', options: ['The chosen base value', 'Zero voltage', 'Infinite current', 'A cable length'], answer: 0, explanation: 'A per-unit value of 1.0 equals the selected base quantity.' },
      ]),
      eeeModule('etap-module-3', 'Short-Circuit Analysis', 'Understand fault types, fault levels and the importance of equipment interrupting ratings.', [
        eeeLesson('etap-3-1', 'Fault Types and Short-Circuit Current', 'Short-circuit analysis estimates currents during abnormal connections such as three-phase, line-to-line and line-to-ground faults. The result depends on source strength and network impedances.', ['Three-phase faults are balanced faults.', 'Line-to-ground faults involve earth return paths.', 'Fault current depends on source and network impedance.', 'Fault location changes the available fault level.', 'Use the standard and assumptions required by the project.'], 'Fault study examples:\nThree-phase fault at main bus\nLine-to-ground fault at feeder end\nCompare calculated fault levels at both locations.', 'Create a table comparing three-phase, line-to-line and single-line-to-ground faults.', ['What is a short circuit?', 'Which fault is balanced?', 'Why does fault current vary by location?']),
        eeeLesson('etap-3-2', 'Fault Duty and Equipment Ratings', 'Calculated fault current is compared with the interrupting and withstand capabilities of switchgear and other equipment. Correct ratings and coordination are essential for safe system design.', ['Compare fault duty with equipment ratings.', 'Consider making and breaking capacity.', 'Check busbar and cable withstand.', 'Use correct voltage and equipment data.', 'Final selection requires applicable standards and qualified engineering review.'], 'Review method:\nCalculated fault current → Equipment interrupting rating → Adequacy check → Document result', 'Prepare a fault-duty review table for a main switchboard and an outgoing feeder breaker using hypothetical values.', ['What is interrupting capacity?', 'What is short-time withstand current?', 'Why compare fault current with equipment ratings?']),
      ], [
        { question: 'Which fault is generally classified as balanced?', options: ['Three-phase fault', 'Single-line-to-ground fault', 'Line-to-line fault', 'Open conductor'], answer: 0, explanation: 'A three-phase fault is symmetrical under the usual balanced fault assumption.' },
        { question: 'Why is calculated fault current compared with breaker rating?', options: ['To check interruption capability', 'To choose paint colour', 'To calculate room size', 'To measure lighting'], answer: 0, explanation: 'The breaker must be capable of safely interrupting the prospective fault current under its rated conditions.' },
      ]),
      eeeModule('etap-module-4', 'Protection Coordination and Motor Starting', 'Study protective-device settings and motor-starting effects in a model.', [
        eeeLesson('etap-4-1', 'Protection Coordination Basics', 'Protection coordination aims to isolate the faulted part of a network while keeping healthy sections energised where possible. Time-current characteristics and device settings are reviewed together.', ['Protective devices detect abnormal conditions.', 'Time-current curves show operating behaviour.', 'Coordination compares upstream and downstream devices.', 'Settings depend on load and fault conditions.', 'Protection design must follow standards and equipment data.'], 'Coordination concept:\nDownstream feeder protection should generally clear its intended fault before upstream backup protection, subject to the design criteria.', 'Explain the coordination sequence for a feeder breaker and an upstream incomer using a simple one-line diagram.', ['What is selectivity?', 'What does a time-current curve show?', 'Why is backup protection required?']),
        eeeLesson('etap-4-2', 'Motor Starting Analysis', 'Motor starting can cause high current and voltage dips. A motor-starting study evaluates the network response during acceleration and helps assess starting methods and supply capability.', ['Starting current is higher than normal running current.', 'Starting method affects current and torque.', 'Voltage dip can affect nearby loads.', 'Motor and load data affect acceleration.', 'Evaluate the entire supply network.'], 'Study checklist:\nMotor rating and starting method\nSource and transformer capacity\nFeeder impedance\nStarting time\nVoltage profile during start', 'Prepare a motor-starting data checklist for a large induction motor connected to a plant bus.', ['Why is motor starting current high?', 'What is voltage dip?', 'Name two motor starting methods?']),
      ], [
        { question: 'What is the aim of protection coordination?', options: ['Isolate the faulted section selectively', 'Trip every breaker for every event', 'Increase all load currents', 'Disable protection'], answer: 0, explanation: 'Coordination seeks selective fault isolation with appropriate backup.' },
        { question: 'What can a motor-starting study evaluate?', options: ['Voltage dip during starting', 'Building paint quality', 'Internet speed', 'Lighting colour'], answer: 0, explanation: 'Motor starting studies examine network voltage and current behaviour during acceleration.' },
      ]),
      eeeModule('etap-module-5', 'Reports, Validation and Practical Projects', 'Validate a model, interpret results and prepare an engineering study report.', [
        eeeLesson('etap-5-1', 'Model Validation and Result Review', 'Before using study results, verify network topology, equipment ratings, operating cases and data sources. Unexpected results may indicate modelling errors or genuine system issues.', ['Check connectivity and open/closed device states.', 'Confirm equipment ratings and impedances.', 'Review warnings and convergence messages.', 'Compare selected calculations independently.', 'Record assumptions and model version.'], 'Validation sequence:\nReview one-line → Check equipment data → Run base case → Compare expected values → Resolve warnings', 'Create a model-validation checklist for a small industrial distribution system.', ['Why validate a power-system model?', 'What can cause unexpected load-flow results?', 'Why record assumptions?']),
        eeeLesson('etap-5-2', 'Study Reports and Engineering Communication', 'A technical report should identify the network, study purpose, assumptions, input data, software settings, results, limitations and recommendations. Results should be presented with units and clear references to the model case.', ['State the purpose and scope.', 'List standards and assumptions used.', 'Include one-line diagrams and key settings.', 'Summarise important results and limitations.', 'Have qualified engineers review design decisions.'], 'Report structure:\nScope → Model description → Input data → Study method → Results → Findings → Recommendations', 'Prepare a report outline for a load-flow and short-circuit study of a small plant network.', ['What belongs in a study report?', 'Why include limitations?', 'Why are recommendations linked to results?']),
      ], [
        { question: 'What should be checked before accepting simulation results?', options: ['Model data and assumptions', 'Only the file name', 'Desktop wallpaper', 'No checks'], answer: 0, explanation: 'Input data, topology and assumptions must be reviewed before results are used.' },
        { question: 'Which information belongs in a technical study report?', options: ['Method, assumptions and results', 'Only a title', 'Only a logo', 'Personal messages'], answer: 0, explanation: 'A report should make the study reproducible and its conclusions understandable.' },
      ]),
    ],
    projects: [
      { title: 'Industrial Load Flow Study', description: 'Model a small utility-transformer-feeder-load network and interpret its voltage profile.', requirements: ['One-line diagram', 'Equipment input data', 'Load-flow case', 'Result review and report'], outcome: 'A basic load-flow study report with assumptions.' },
      { title: 'Short-Circuit and Protection Review', description: 'Prepare a conceptual fault-level and equipment-duty review for a sample distribution network.', requirements: ['Network one-line', 'Fault locations', 'Calculated fault levels from a training model', 'Equipment rating comparison'], outcome: 'A documented short-circuit review exercise.' },
    ],
  },
  {
    id: 'electrical-machines',
    title: 'Electrical Machines',
    branch: 'EEE',
    level: 'Beginner to Intermediate',
    duration: '6 Weeks',
    description: 'Build practical understanding of transformers, DC machines, induction motors, synchronous machines, testing, performance and industrial applications.',
    prerequisites: ['Basic electrical circuits', 'Electromagnetic induction fundamentals', 'Three-phase basics recommended'],
    modules: [
      eeeModule('machines-module-1', 'Magnetic Circuits and Transformer Fundamentals', 'Understand magnetic principles and the operation of single-phase transformers.', [
        eeeLesson('machines-1-1', 'Magnetic Circuits and Electromagnetic Induction', 'Electrical machines convert energy using magnetic fields. Faraday’s law explains induced EMF when magnetic flux linkage changes, while Lenz’s law gives the direction opposing the change.', ['Magnetic flux is measured in webers.', 'Flux density is measured in tesla.', 'Faraday’s law relates induced EMF to flux change.', 'Lenz’s law determines the opposing direction.', 'Core material and air gaps affect magnetic behaviour.'], 'Induced EMF magnitude is related to the rate of change of flux linkage:\ne = -N(dΦ/dt)', 'Explain how changing magnetic flux through a coil produces an induced voltage.', ['State Faraday’s law.', 'What does Lenz’s law explain?', 'What is magnetic flux density?']),
        eeeLesson('machines-1-2', 'Single-Phase Transformer Working', 'A transformer transfers AC power between circuits through mutual induction. Its voltage ratio is approximately related to the turns ratio under ideal conditions.', ['A transformer requires changing flux.', 'Primary and secondary windings share a magnetic core.', 'Voltage ratio follows turns ratio ideally.', 'Current ratio is inverse to turns ratio ideally.', 'Real transformers have losses and voltage regulation.'], 'Ideal transformer:\nV1/V2 = N1/N2\nFor N1 = 1000 turns and N2 = 200 turns, the ideal voltage ratio is 5:1.', 'Calculate the secondary voltage of an ideal transformer with a 230 V primary and a 5:1 turns ratio.', ['What is mutual induction?', 'What is the turns ratio?', 'Why does a transformer not operate normally on steady DC?']),
      ], [
        { question: 'Which law gives the direction of induced EMF?', options: ['Lenz law', 'Ohm law', 'Kirchhoff current law', 'Coulomb law'], answer: 0, explanation: 'Lenz’s law determines the direction of induced effects opposing the flux change.' },
        { question: 'What does an ideal transformer voltage ratio depend on?', options: ['Turns ratio', 'Core colour', 'Room temperature only', 'Cable length only'], answer: 0, explanation: 'For an ideal transformer, voltage ratio equals the winding turns ratio.' },
      ]),
      eeeModule('machines-module-2', 'Transformer Tests and Performance', 'Study equivalent circuits, losses, efficiency and voltage regulation.', [
        eeeLesson('machines-2-1', 'Open-Circuit and Short-Circuit Tests', 'The open-circuit test helps estimate core loss and shunt branch parameters. The short-circuit test helps estimate equivalent series parameters and copper loss at the test current.', ['Open-circuit test is commonly performed at rated voltage.', 'Short-circuit test uses reduced applied voltage.', 'Measure voltage, current and power.', 'Use test conditions in calculations.', 'Follow laboratory safety procedures and instrument ratings.'], 'Test observations:\nOC: V0, I0, W0\nSC: Vsc, Isc, Wsc\nUse measured values to estimate equivalent circuit parameters.', 'Prepare a lab observation table for transformer OC and SC tests, including instrument ranges and measured quantities.', ['What does the OC test estimate?', 'What does the SC test estimate?', 'Why is reduced voltage used in the SC test?']),
        eeeLesson('machines-2-2', 'Efficiency and Voltage Regulation', 'Transformer efficiency compares useful output power with input power. Voltage regulation describes the change in secondary terminal voltage between specified load conditions.', ['Efficiency = output power / input power.', 'Core loss is approximately constant at fixed voltage and frequency.', 'Copper loss varies with winding current.', 'Power factor affects voltage regulation.', 'State the load and reference conditions used.'], 'Efficiency (%) = (Output power / Input power) × 100\nApproximate losses = Input power - Output power', 'Calculate transformer efficiency when input is 5 kW and output is 4.8 kW, then state the total loss.', ['Define transformer efficiency.', 'How does copper loss vary with current?', 'What is voltage regulation?']),
      ], [
        { question: 'Which transformer test is commonly used to estimate core loss?', options: ['Open-circuit test', 'Short-circuit test', 'Blocked-rotor test', 'Load shedding test'], answer: 0, explanation: 'The open-circuit test at rated voltage is used to estimate core loss.' },
        { question: 'Which loss varies approximately with the square of winding current?', options: ['Copper loss', 'Core loss', 'Dielectric colour', 'Mechanical noise'], answer: 0, explanation: 'Winding copper loss is I²R.' },
      ]),
      eeeModule('machines-module-3', 'DC Machines', 'Understand DC generators and motors, characteristics, speed control and basic testing.', [
        eeeLesson('machines-3-1', 'DC Generator and Motor Principles', 'A DC generator converts mechanical input into electrical output through electromagnetic induction. A DC motor converts electrical input into mechanical torque through the interaction of current and magnetic field.', ['Generated EMF depends on flux and speed.', 'Motor torque depends on flux and armature current.', 'Commutator supports unidirectional terminal output or torque.', 'Field and armature circuits have distinct roles.', 'Machine type affects characteristics.'], 'Conceptual energy conversion:\nGenerator: Mechanical → Electrical\nMotor: Electrical → Mechanical', 'Draw labelled block diagrams of a DC generator and a DC motor and identify the energy input and output.', ['What is back EMF?', 'What is the role of a commutator?', 'How does a DC motor produce torque?']),
        eeeLesson('machines-3-2', 'DC Motor Characteristics and Speed Control', 'DC motor speed is influenced by back EMF, armature voltage and field flux. Speed-control methods depend on machine type and must remain within current, thermal and commutation limits.', ['Back EMF increases with speed and flux.', 'Armature voltage control changes speed.', 'Field weakening can increase speed within limits.', 'Starting current can be high.', 'Use appropriate starter and protection.'], 'Approximate relationship:\nSpeed ∝ (Armature voltage - IaRa) / Flux\nThis relation is simplified and assumes a suitable steady operating condition.', 'Explain why a DC motor starter is needed and compare armature-voltage and field-control methods.', ['What is back EMF?', 'Why is starting current high?', 'How does field flux affect speed?']),
      ], [
        { question: 'What energy conversion occurs in a DC motor?', options: ['Electrical to mechanical', 'Mechanical to chemical', 'Thermal to nuclear', 'Optical to electrical only'], answer: 0, explanation: 'A motor converts electrical energy into mechanical energy.' },
        { question: 'Why can a DC motor draw high current at starting?', options: ['Back EMF is initially low', 'Resistance becomes infinite', 'Speed is maximum', 'Flux is always zero'], answer: 0, explanation: 'At standstill, back EMF is absent or very small, so current can be high.' },
      ]),
      eeeModule('machines-module-4', 'Three-Phase Induction and Synchronous Machines', 'Learn rotating magnetic fields, induction motor operation and synchronous machine principles.', [
        eeeLesson('machines-4-1', 'Three-Phase Induction Motor', 'A three-phase stator supply produces a rotating magnetic field. This field induces rotor currents, and their interaction produces torque. The rotor runs below synchronous speed in normal motoring operation.', ['Three-phase currents create a rotating field.', 'Synchronous speed depends on frequency and pole count.', 'Slip is the relative speed difference.', 'Rotor current is induced by relative motion.', 'Motor load affects operating slip.'], 'Synchronous speed in rpm:\nNs = 120 f / P\nSlip = (Ns - Nr) / Ns', 'Calculate synchronous speed for a four-pole induction motor supplied at 50 Hz and explain the meaning of slip.', ['What is synchronous speed?', 'Define slip.', 'Why does an induction motor need slip to produce torque?']),
        eeeLesson('machines-4-2', 'Synchronous Machines and Applications', 'Synchronous machines operate with rotor speed locked to the rotating magnetic field in steady operation. They are used as alternators and, in some applications, synchronous motors.', ['Alternators convert mechanical power to AC electrical power.', 'Synchronous speed depends on frequency and pole count.', 'Rotor excitation establishes the magnetic field.', 'Power factor behaviour depends on excitation and load.', 'Synchronising conditions must be met before grid connection.'], 'Synchronising checks include:\nVoltage magnitude\nFrequency\nPhase sequence\nPhase angle', 'List the conditions that must be checked before synchronising an alternator with a live busbar.', ['What is an alternator?', 'What determines synchronous speed?', 'Why is synchronisation necessary?']),
      ], [
        { question: 'What is the synchronous speed of a four-pole, 50 Hz machine?', options: ['750 rpm', '1000 rpm', '1500 rpm', '3000 rpm'], answer: 2, explanation: 'Ns = 120 × 50 / 4 = 1500 rpm.' },
        { question: 'Which condition is essential before synchronising an alternator?', options: ['Matching frequency and phase sequence', 'Different voltage at all times', 'Open rotor winding', 'No excitation'], answer: 0, explanation: 'Synchronising requires compatible voltage, frequency, phase sequence and phase angle.' },
      ]),
      eeeModule('machines-module-5', 'Testing, Maintenance and Industrial Applications', 'Apply machine knowledge to practical inspection, testing and fault diagnosis.', [
        eeeLesson('machines-5-1', 'Electrical Machine Testing and Measurements', 'Machine testing verifies electrical and mechanical condition. Tests may include winding resistance, insulation resistance, no-load and load tests, vibration and temperature checks, depending on the machine and safety procedure.', ['Use instruments with suitable ratings.', 'Isolate equipment before resistance tests.', 'Follow manufacturer test procedures.', 'Record ambient and operating conditions.', 'Compare results with applicable limits and baseline data.'], 'Inspection record:\nMachine ID | Test | Instrument | Reading | Acceptance criterion | Remarks', 'Prepare an inspection sheet for a three-phase induction motor before commissioning.', ['Why measure winding resistance?', 'What does insulation resistance indicate?', 'Why record test conditions?']),
        eeeLesson('machines-5-2', 'Maintenance and Fault Diagnosis', 'Common machine problems include overheating, bearing wear, insulation deterioration, imbalance, misalignment and supply issues. Diagnosis combines electrical measurements, mechanical inspection and operating history.', ['Check supply voltage and phase balance.', 'Inspect cooling and ventilation.', 'Listen for unusual noise and vibration.', 'Check bearings and alignment.', 'Use safe isolation before physical inspection.'], 'Fault investigation:\nSymptom: Motor overheating\nCheck load, voltage balance, ventilation, bearing condition and starting frequency.', 'Create a troubleshooting table for an induction motor that trips on overload after running for several minutes.', ['Name common causes of motor overheating.', 'Why is phase imbalance harmful?', 'What is preventive maintenance?']),
      ], [
        { question: 'Which test is commonly used to assess winding insulation condition?', options: ['Insulation resistance test', 'Paint thickness test', 'Sound level only', 'Speed calculation only'], answer: 0, explanation: 'An insulation resistance test evaluates insulation condition under the prescribed test procedure.' },
        { question: 'Which condition can contribute to motor overheating?', options: ['Phase imbalance', 'Correct ventilation', 'Proper loading', 'Healthy bearings'], answer: 0, explanation: 'Phase imbalance can increase losses and heating.' },
      ]),
    ],
    projects: [
      { title: 'Transformer Performance Study', description: 'Prepare a transformer test and performance report using sample OC and SC readings.', requirements: ['Transformer nameplate data', 'OC and SC test observations', 'Efficiency calculation', 'Voltage regulation discussion'], outcome: 'A transformer equivalent-circuit and performance report.' },
      { title: 'Induction Motor Inspection Plan', description: 'Create a practical inspection and troubleshooting plan for a three-phase induction motor.', requirements: ['Motor nameplate', 'Electrical inspection checklist', 'Mechanical inspection checklist', 'Fault-symptom table'], outcome: 'A structured motor maintenance and commissioning document.' },
    ],
  },
];

export function getBranchCourses(branch: string): SkillCourse[] {
  const selectedBranch = branch.toLowerCase();
  if (selectedBranch === 'ece') return eceCourses;
  if (selectedBranch === 'eee') return eeeCourses;
  return [];
}

export function getSkillCourse(skillId: string): SkillCourse | undefined {
  return [...eceCourses, ...eeeCourses].find((course) => course.id === skillId);
}
