import { router } from 'expo-router';
import { useMemo, useState } from 'react';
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
import { featureThemes } from '../lib/featureThemes';

type Lesson = {
  title: string;
  level: string;
  explanation: string;
  syntax: string;
  example: string;
  output: string;
  keyPoints: string[];
};

type LanguageData = {
  name: string;
  icon: string;
  description: string;
  lessons: Lesson[];
};

const languages: LanguageData[] = [
  {
    name: 'Python',
    icon: '🐍',
    description: 'Learn Python from fundamentals to advanced programming.',
    lessons: [
      {
        title: 'Introduction and Basics',
        level: 'Beginner',
        explanation:
          'Python is a high-level, interpreted programming language. It is popular in web development, automation, data science and artificial intelligence. Python uses indentation to define code blocks.',
        syntax: 'print("Hello World")',
        example: 'print("Hello, Student!")\nprint("Welcome to Python")',
        output: 'Hello, Student!\nWelcome to Python',
        keyPoints: [
          'Python is case-sensitive.',
          'Indentation is important.',
          'Use # to write a single-line comment.',
          'The print() function displays output.',
        ],
      },
      {
        title: 'Variables and Data Types',
        level: 'Beginner',
        explanation:
          'Variables store information. Python automatically determines the type of a variable when a value is assigned.',
        syntax: 'name = "Student"\nage = 20\nmarks = 85.5\nis_active = True',
        example:
          'name = "Rahul"\nage = 21\nmarks = 92.5\nprint(name)\nprint(age)\nprint(marks)',
        output: 'Rahul\n21\n92.5',
        keyPoints: [
          'str stores text.',
          'int stores whole numbers.',
          'float stores decimal numbers.',
          'bool stores True or False.',
          'Use type(variable) to inspect its type.',
        ],
      },
      {
        title: 'Operators',
        level: 'Beginner',
        explanation:
          'Operators perform calculations and comparisons. Python supports arithmetic, comparison, logical and assignment operators.',
        syntax: '+  -  *  /  //  %  **',
        example:
          'a = 10\nb = 3\nprint(a + b)\nprint(a * b)\nprint(a % b)\nprint(a ** 2)',
        output: '13\n30\n1\n100',
        keyPoints: [
          '+ addition',
          '- subtraction',
          '* multiplication',
          '/ division',
          '// floor division',
          '% remainder',
          '** exponentiation',
        ],
      },
      {
        title: 'Conditional Statements',
        level: 'Beginner',
        explanation:
          'Conditional statements allow a program to make decisions. The if, elif and else keywords execute different blocks depending on conditions.',
        syntax: 'if condition:\n    statement\nelse:\n    statement',
        example:
          'marks = 75\nif marks >= 40:\n    print("Pass")\nelse:\n    print("Fail")',
        output: 'Pass',
        keyPoints: [
          'if checks a condition.',
          'elif checks another condition.',
          'else handles remaining cases.',
          'Use indentation inside each block.',
        ],
      },
      {
        title: 'Loops',
        level: 'Beginner',
        explanation:
          'Loops repeat instructions. Python provides for loops and while loops.',
        syntax:
          'for item in sequence:\n    statement\n\nwhile condition:\n    statement',
        example:
          'for number in range(1, 6):\n    print(number)',
        output: '1\n2\n3\n4\n5',
        keyPoints: [
          'for iterates over a sequence.',
          'while repeats while a condition is true.',
          'break stops a loop.',
          'continue skips to the next iteration.',
          'range() generates a sequence of numbers.',
        ],
      },
      {
        title: 'Functions',
        level: 'Intermediate',
        explanation:
          'Functions are reusable blocks of code. They help organize programs and avoid repeating instructions.',
        syntax:
          'def function_name(parameters):\n    statements\n    return value',
        example:
          'def add(a, b):\n    return a + b\n\nresult = add(10, 20)\nprint(result)',
        output: '30',
        keyPoints: [
          'Use def to define a function.',
          'Parameters receive input.',
          'return sends a result back.',
          'Functions can be called multiple times.',
        ],
      },
      {
        title: 'Lists and Tuples',
        level: 'Intermediate',
        explanation:
          'Lists store multiple values and can be modified. Tuples also store multiple values but cannot be changed after creation.',
        syntax:
          'numbers = [10, 20, 30]\nvalues = (10, 20, 30)',
        example:
          'numbers = [10, 20, 30]\nnumbers.append(40)\nprint(numbers)\nprint(numbers[0])',
        output: '[10, 20, 30, 40]\n10',
        keyPoints: [
          'Lists use square brackets.',
          'Tuples use parentheses.',
          'Indexing starts at zero.',
          'append() adds an item to a list.',
          'len() returns the number of elements.',
        ],
      },
      {
        title: 'Dictionaries and Sets',
        level: 'Intermediate',
        explanation:
          'Dictionaries store key-value pairs. Sets store unique elements and remove duplicates.',
        syntax:
          'student = {"name": "Anu", "age": 20}\nunique_numbers = {1, 2, 3}',
        example:
          'student = {"name": "Anu", "age": 20}\nprint(student["name"])\n\nnumbers = {1, 2, 2, 3}\nprint(numbers)',
        output: 'Anu\n{1, 2, 3}',
        keyPoints: [
          'Dictionary values are accessed using keys.',
          'Sets contain unique values.',
          'Use get() to safely access dictionary values.',
          'Use add() to add an item to a set.',
        ],
      },
      {
        title: 'Object-Oriented Programming',
        level: 'Advanced',
        explanation:
          'Object-oriented programming organizes code using classes and objects. It supports encapsulation, inheritance and polymorphism.',
        syntax:
          'class Student:\n    def __init__(self, name):\n        self.name = name',
        example:
          'class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def display(self):\n        print(self.name)\n\ns = Student("Anu")\ns.display()',
        output: 'Anu',
        keyPoints: [
          'A class defines a blueprint.',
          'An object is an instance of a class.',
          '__init__ initializes an object.',
          'self refers to the current instance.',
          'Inheritance allows classes to reuse behaviour.',
        ],
      },
      {
        title: 'Exception Handling and File Handling',
        level: 'Advanced',
        explanation:
          'Exception handling manages errors without abruptly stopping a program. File handling allows programs to read and write files.',
        syntax:
          'try:\n    statements\nexcept Exception:\n    statements\n\nwith open("file.txt") as file:\n    content = file.read()',
        example:
          'try:\n    number = int("abc")\nexcept ValueError:\n    print("Invalid number")',
        output: 'Invalid number',
        keyPoints: [
          'try contains code that may fail.',
          'except handles errors.',
          'finally runs whether an error occurs or not.',
          'with open() manages file resources safely.',
        ],
      },
    ],
  },
  {
    name: 'Java',
    icon: '☕',
    description: 'Study Java programming and object-oriented development.',
    lessons: [
      {
        title: 'Java Introduction',
        level: 'Beginner',
        explanation:
          'Java is a strongly typed, object-oriented programming language. Java source code is compiled into bytecode and executed by the Java Virtual Machine.',
        syntax:
          'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello World");\n    }\n}',
        example:
          'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Welcome to Java");\n    }\n}',
        output: 'Welcome to Java',
        keyPoints: [
          'Java is case-sensitive.',
          'Programs are organized into classes.',
          'Statements usually end with semicolons.',
          'The main method is a common application entry point.',
        ],
      },
      {
        title: 'Variables and Data Types',
        level: 'Beginner',
        explanation:
          'Java requires variables to have declared types. Primitive types include int, double, char and boolean.',
        syntax:
          'int age = 20;\ndouble price = 99.5;\nchar grade = \'A\';\nboolean active = true;',
        example:
          'public class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        String name = "Ravi";\n        System.out.println(name);\n        System.out.println(age);\n    }\n}',
        output: 'Ravi\n20',
        keyPoints: [
          'int stores integers.',
          'double stores decimal values.',
          'char stores one character.',
          'boolean stores true or false.',
          'String stores text.',
        ],
      },
      {
        title: 'Operators',
        level: 'Beginner',
        explanation:
          'Java operators perform arithmetic, comparison, logical and assignment operations.',
        syntax: '+  -  *  /  %  ==  !=  &&  ||',
        example:
          'int a = 10;\nint b = 3;\nSystem.out.println(a + b);\nSystem.out.println(a % b);',
        output: '13\n1',
        keyPoints: [
          'Arithmetic operators perform calculations.',
          'Comparison operators return boolean results.',
          '&& means logical AND.',
          '|| means logical OR.',
          '! means logical NOT.',
        ],
      },
      {
        title: 'Conditional Statements',
        level: 'Beginner',
        explanation:
          'if, else if and else allow Java programs to select different execution paths.',
        syntax:
          'if (condition) {\n    // statements\n} else {\n    // statements\n}',
        example:
          'int marks = 80;\nif (marks >= 40) {\n    System.out.println("Pass");\n} else {\n    System.out.println("Fail");\n}',
        output: 'Pass',
        keyPoints: [
          'if checks a condition.',
          'else if checks additional conditions.',
          'else handles other cases.',
          'switch is useful for multiple fixed choices.',
        ],
      },
      {
        title: 'Loops',
        level: 'Beginner',
        explanation:
          'Loops repeat code. Java supports for, while, do-while and enhanced for loops.',
        syntax:
          'for (int i = 0; i < 5; i++) {\n    // statements\n}',
        example:
          'for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}',
        output: '1\n2\n3\n4\n5',
        keyPoints: [
          'for is useful when iteration count is known.',
          'while checks the condition before each iteration.',
          'do-while executes at least once.',
          'break exits a loop.',
          'continue skips an iteration.',
        ],
      },
      {
        title: 'Methods',
        level: 'Intermediate',
        explanation:
          'Methods are reusable blocks of code that perform tasks. They may accept parameters and return values.',
        syntax:
          'static int add(int a, int b) {\n    return a + b;\n}',
        example:
          'public class Main {\n    static int add(int a, int b) {\n        return a + b;\n    }\n    public static void main(String[] args) {\n        System.out.println(add(5, 7));\n    }\n}',
        output: '12',
        keyPoints: [
          'Methods are declared inside classes.',
          'Parameters receive input.',
          'return sends a value back.',
          'void means no return value.',
          'Method overloading uses different parameter lists.',
        ],
      },
      {
        title: 'Arrays and Strings',
        level: 'Intermediate',
        explanation:
          'Arrays store a fixed-size collection of elements of the same type. Strings represent text and provide useful methods.',
        syntax:
          'int[] numbers = {10, 20, 30};\nString name = "Java";',
        example:
          'int[] numbers = {10, 20, 30};\nSystem.out.println(numbers[0]);\nSystem.out.println("Java".length());',
        output: '10\n4',
        keyPoints: [
          'Array indexing starts at zero.',
          'Use array.length for array size.',
          'Strings are immutable.',
          'equals() compares String content.',
        ],
      },
      {
        title: 'Classes and Objects',
        level: 'Intermediate',
        explanation:
          'Classes define fields and methods. Objects are created from classes and hold their own state.',
        syntax:
          'class Student {\n    String name;\n    Student(String name) {\n        this.name = name;\n    }\n}',
        example:
          'class Student {\n    String name;\n    Student(String name) {\n        this.name = name;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student("Maya");\n        System.out.println(s.name);\n    }\n}',
        output: 'Maya',
        keyPoints: [
          'A class is a blueprint.',
          'An object is an instance.',
          'Constructors initialize objects.',
          'this refers to the current object.',
          'Access modifiers control visibility.',
        ],
      },
      {
        title: 'Inheritance and Polymorphism',
        level: 'Advanced',
        explanation:
          'Inheritance lets one class extend another. Polymorphism allows an overridden method to behave differently depending on the actual object.',
        syntax:
          'class Dog extends Animal {\n    @Override\n    void sound() {\n        System.out.println("Bark");\n    }\n}',
        example:
          'class Animal {\n    void sound() {\n        System.out.println("Animal sound");\n    }\n}\nclass Dog extends Animal {\n    void sound() {\n        System.out.println("Bark");\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        a.sound();\n    }\n}',
        output: 'Bark',
        keyPoints: [
          'extends creates an inheritance relationship.',
          'Overriding changes inherited behaviour.',
          'super refers to parent-class members.',
          'Polymorphism supports flexible code.',
        ],
      },
      {
        title: 'Exception Handling and Collections',
        level: 'Advanced',
        explanation:
          'Exceptions represent problems during execution. Collections provide flexible ways to store and manage groups of objects.',
        syntax:
          'try {\n    // risky code\n} catch (Exception e) {\n    // handle error\n}\n\nArrayList<String> names = new ArrayList<>();',
        example:
          'try {\n    int value = Integer.parseInt("abc");\n} catch (NumberFormatException e) {\n    System.out.println("Invalid input");\n}',
        output: 'Invalid input',
        keyPoints: [
          'try and catch handle exceptions.',
          'finally can perform cleanup.',
          'ArrayList is a resizable list.',
          'HashMap stores key-value pairs.',
          'Generics provide type safety.',
        ],
      },
    ],
  },
  {
    name: 'C',
    icon: '🔧',
    description: 'Understand structured programming and low-level fundamentals.',
    lessons: [
      {
        title: 'Introduction to C',
        level: 'Beginner',
        explanation:
          'C is a procedural programming language widely used in operating systems, embedded systems and performance-sensitive software.',
        syntax:
          '#include <stdio.h>\nint main() {\n    printf("Hello World");\n    return 0;\n}',
        example:
          '#include <stdio.h>\nint main() {\n    printf("Welcome to C");\n    return 0;\n}',
        output: 'Welcome to C',
        keyPoints: [
          '#include adds header files.',
          'main() is the program entry point.',
          'printf() displays output.',
          'Statements usually end with semicolons.',
        ],
      },
      {
        title: 'Variables and Data Types',
        level: 'Beginner',
        explanation:
          'C variables must be declared with a data type before use. Common types include int, char, float and double.',
        syntax:
          'int age = 20;\nfloat price = 12.5f;\nchar grade = \'A\';',
        example:
          '#include <stdio.h>\nint main() {\n    int age = 20;\n    float marks = 85.5f;\n    printf("%d\\n", age);\n    printf("%.1f", marks);\n    return 0;\n}',
        output: '20\n85.5',
        keyPoints: [
          'int stores integers.',
          'float stores decimal values.',
          'double provides greater floating-point precision.',
          'char stores a character.',
          'Use format specifiers with printf().',
        ],
      },
      {
        title: 'Operators',
        level: 'Beginner',
        explanation:
          'Operators perform arithmetic, relational, logical and assignment operations.',
        syntax: '+  -  *  /  %  ==  !=  &&  ||',
        example:
          '#include <stdio.h>\nint main() {\n    int a = 10, b = 3;\n    printf("%d\\n", a + b);\n    printf("%d", a % b);\n    return 0;\n}',
        output: '13\n1',
        keyPoints: [
          'Arithmetic operators perform calculations.',
          'Relational operators compare values.',
          'Logical operators combine conditions.',
          'Assignment operators update variables.',
        ],
      },
      {
        title: 'Conditional Statements',
        level: 'Beginner',
        explanation:
          'C uses if, else if, else and switch to execute code based on conditions.',
        syntax:
          'if (condition) {\n    // statements\n} else {\n    // statements\n}',
        example:
          '#include <stdio.h>\nint main() {\n    int marks = 75;\n    if (marks >= 40) {\n        printf("Pass");\n    } else {\n        printf("Fail");\n    }\n    return 0;\n}',
        output: 'Pass',
        keyPoints: [
          'if evaluates a condition.',
          'else handles the alternative.',
          'switch handles multiple cases.',
          'Use break to prevent switch fall-through when needed.',
        ],
      },
      {
        title: 'Loops',
        level: 'Beginner',
        explanation:
          'Loops repeat statements. C supports for, while and do-while loops.',
        syntax:
          'for (int i = 0; i < 5; i++) {\n    // statements\n}',
        example:
          '#include <stdio.h>\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        printf("%d\\n", i);\n    }\n    return 0;\n}',
        output: '1\n2\n3\n4\n5',
        keyPoints: [
          'for is useful for counted repetition.',
          'while checks before execution.',
          'do-while executes at least once.',
          'break exits a loop.',
          'continue skips the current iteration.',
        ],
      },
      {
        title: 'Functions',
        level: 'Intermediate',
        explanation:
          'Functions divide a program into reusable parts. A function may accept arguments and return a value.',
        syntax:
          'int add(int a, int b) {\n    return a + b;\n}',
        example:
          '#include <stdio.h>\nint add(int a, int b) {\n    return a + b;\n}\nint main() {\n    printf("%d", add(5, 7));\n    return 0;\n}',
        output: '12',
        keyPoints: [
          'Declare or define functions before use as required.',
          'Parameters receive values.',
          'return sends a result back.',
          'void indicates no return value.',
          'Recursion means a function calls itself.',
        ],
      },
      {
        title: 'Arrays and Strings',
        level: 'Intermediate',
        explanation:
          'Arrays store multiple elements of the same type. C strings are character arrays terminated by a null character.',
        syntax:
          'int numbers[3] = {10, 20, 30};\nchar name[] = "C Language";',
        example:
          '#include <stdio.h>\nint main() {\n    int numbers[3] = {10, 20, 30};\n    printf("%d\\n", numbers[0]);\n    printf("%s", "Hello");\n    return 0;\n}',
        output: '10\nHello',
        keyPoints: [
          'Array indexes start at zero.',
          'Array size is fixed after declaration.',
          'Strings end with \\0.',
          'string.h provides common string functions.',
        ],
      },
      {
        title: 'Pointers',
        level: 'Advanced',
        explanation:
          'Pointers store memory addresses. They are useful for dynamic memory, arrays and passing data by reference.',
        syntax:
          'int number = 10;\nint *pointer = &number;',
        example:
          '#include <stdio.h>\nint main() {\n    int number = 10;\n    int *pointer = &number;\n    printf("%d", *pointer);\n    return 0;\n}',
        output: '10',
        keyPoints: [
          '& obtains an address.',
          '* declares or dereferences a pointer.',
          'NULL represents a null pointer.',
          'Use pointers carefully to avoid invalid memory access.',
        ],
      },
      {
        title: 'Structures and Unions',
        level: 'Advanced',
        explanation:
          'Structures group related variables of different types. Unions share the same memory location among their members.',
        syntax:
          'struct Student {\n    int id;\n    char grade;\n};',
        example:
          '#include <stdio.h>\nstruct Student {\n    int id;\n};\nint main() {\n    struct Student s = {101};\n    printf("%d", s.id);\n    return 0;\n}',
        output: '101',
        keyPoints: [
          'struct groups multiple fields.',
          'Access members using the dot operator.',
          'Pointers to structures use the arrow operator.',
          'Union members share storage.',
        ],
      },
      {
        title: 'Dynamic Memory and File Handling',
        level: 'Advanced',
        explanation:
          'Dynamic memory allocation reserves memory while a program runs. File handling allows programs to store and retrieve information.',
        syntax:
          'int *numbers = malloc(5 * sizeof(int));\nfree(numbers);\n\nFILE *file = fopen("data.txt", "r");',
        example:
          '#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    int *number = malloc(sizeof(int));\n    if (number != NULL) {\n        *number = 25;\n        printf("%d", *number);\n        free(number);\n    }\n    return 0;\n}',
        output: '25',
        keyPoints: [
          'malloc() allocates memory.',
          'calloc() allocates and zero-initializes memory.',
          'realloc() changes allocated size.',
          'free() releases allocated memory.',
          'fopen() opens a file.',
          'fclose() closes a file.',
        ],
      },
    ],
  },
  {
    name: 'C++',
    icon: '⚙️',
    description: 'Learn C++ programming, OOP and modern development concepts.',
    lessons: [
      {
        title: 'Introduction to C++',
        level: 'Beginner',
        explanation:
          'C++ is a general-purpose programming language that supports procedural, object-oriented and generic programming.',
        syntax:
          '#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Hello World";\n    return 0;\n}',
        example:
          '#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Welcome to C++";\n    return 0;\n}',
        output: 'Welcome to C++',
        keyPoints: [
          '#include adds libraries.',
          'iostream supports input and output.',
          'cout displays output.',
          'cin reads input.',
          'Statements usually end with semicolons.',
        ],
      },
      {
        title: 'Variables and Data Types',
        level: 'Beginner',
        explanation:
          'C++ supports built-in types such as int, float, double, char and bool. The string class stores text.',
        syntax:
          'int age = 20;\ndouble price = 25.5;\nstring name = "Student";',
        example:
          '#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string name = "Asha";\n    int age = 20;\n    cout << name << "\\n" << age;\n    return 0;\n}',
        output: 'Asha\n20',
        keyPoints: [
          'int stores integers.',
          'double stores decimal values.',
          'char stores one character.',
          'bool stores true or false.',
          'string stores text.',
        ],
      },
      {
        title: 'Operators and Conditions',
        level: 'Beginner',
        explanation:
          'C++ operators perform calculations and comparisons. Conditional statements control which instructions execute.',
        syntax:
          'if (condition) {\n    // statements\n} else {\n    // statements\n}',
        example:
          '#include <iostream>\nusing namespace std;\nint main() {\n    int marks = 80;\n    if (marks >= 40) cout << "Pass";\n    else cout << "Fail";\n    return 0;\n}',
        output: 'Pass',
        keyPoints: [
          'Arithmetic operators perform calculations.',
          'Comparison operators compare values.',
          '&& means AND.',
          '|| means OR.',
          'switch supports multiple cases.',
        ],
      },
      {
        title: 'Loops',
        level: 'Beginner',
        explanation:
          'Loops repeat code. C++ supports for, while, do-while and range-based for loops.',
        syntax:
          'for (int i = 0; i < 5; i++) {\n    // statements\n}',
        example:
          '#include <iostream>\nusing namespace std;\nint main() {\n    for (int i = 1; i <= 5; i++) cout << i << "\\n";\n    return 0;\n}',
        output: '1\n2\n3\n4\n5',
        keyPoints: [
          'for repeats a controlled number of times.',
          'while checks a condition before each iteration.',
          'do-while executes at least once.',
          'break exits a loop.',
          'continue skips an iteration.',
        ],
      },
      {
        title: 'Functions',
        level: 'Intermediate',
        explanation:
          'Functions organize code into reusable blocks. C++ also supports function overloading and default arguments.',
        syntax:
          'int add(int a, int b) {\n    return a + b;\n}',
        example:
          '#include <iostream>\nusing namespace std;\nint add(int a, int b) {\n    return a + b;\n}\nint main() {\n    cout << add(10, 20);\n    return 0;\n}',
        output: '30',
        keyPoints: [
          'Functions can return values.',
          'void means no return value.',
          'Overloading allows multiple functions with the same name.',
          'Default arguments provide optional parameter values.',
        ],
      },
      {
        title: 'Arrays, Strings and Vectors',
        level: 'Intermediate',
        explanation:
          'Arrays store fixed-size sequences. std::string stores text, while std::vector provides a resizable sequence.',
        syntax:
          'int numbers[3] = {1, 2, 3};\nvector<int> values = {1, 2, 3};',
        example:
          '#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> values = {10, 20};\n    values.push_back(30);\n    cout << values.size();\n    return 0;\n}',
        output: '3',
        keyPoints: [
          'Array size is fixed.',
          'vector can grow dynamically.',
          'push_back() adds an element.',
          'size() returns the number of elements.',
          'string provides text operations.',
        ],
      },
      {
        title: 'Classes and Objects',
        level: 'Intermediate',
        explanation:
          'C++ classes combine data and functions. Objects are instances of classes.',
        syntax:
          'class Student {\npublic:\n    string name;\n    void display() {\n        cout << name;\n    }\n};',
        example:
          '#include <iostream>\n#include <string>\nusing namespace std;\nclass Student {\npublic:\n    string name;\n};\nint main() {\n    Student s;\n    s.name = "Riya";\n    cout << s.name;\n    return 0;\n}',
        output: 'Riya',
        keyPoints: [
          'Classes define objects.',
          'public members are accessible from outside.',
          'private members restrict direct access.',
          'Constructors initialize objects.',
          'Destructors clean up objects.',
        ],
      },
      {
        title: 'Inheritance and Polymorphism',
        level: 'Advanced',
        explanation:
          'Inheritance allows one class to reuse another class. Polymorphism allows different objects to respond differently through a common interface.',
        syntax:
          'class Dog : public Animal {\n    // additional behaviour\n};',
        example:
          '#include <iostream>\nusing namespace std;\nclass Animal {\npublic:\n    virtual void sound() { cout << "Animal"; }\n};\nclass Dog : public Animal {\npublic:\n    void sound() override { cout << "Bark"; }\n};\nint main() {\n    Dog d;\n    Animal* a = &d;\n    a->sound();\n    return 0;\n}',
        output: 'Bark',
        keyPoints: [
          'Inheritance reuses class behaviour.',
          'virtual enables runtime polymorphism.',
          'override marks an overridden method.',
          'Encapsulation protects internal data.',
        ],
      },
      {
        title: 'Pointers and Memory Management',
        level: 'Advanced',
        explanation:
          'Pointers store addresses. Modern C++ also provides smart pointers to manage dynamically allocated objects more safely.',
        syntax:
          'int number = 10;\nint* pointer = &number;',
        example:
          '#include <iostream>\nusing namespace std;\nint main() {\n    int number = 10;\n    int* pointer = &number;\n    cout << *pointer;\n    return 0;\n}',
        output: '10',
        keyPoints: [
          '& obtains an address.',
          '* dereferences a pointer.',
          'nullptr represents no object.',
          'Prefer smart pointers for owned dynamic resources.',
          'Understand stack and heap memory.',
        ],
      },
      {
        title: 'STL and File Handling',
        level: 'Advanced',
        explanation:
          'The Standard Template Library provides containers, algorithms and iterators. File streams read and write files.',
        syntax:
          '#include <vector>\n#include <algorithm>\n#include <fstream>',
        example:
          '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> numbers = {3, 1, 2};\n    sort(numbers.begin(), numbers.end());\n    for (int n : numbers) cout << n << " ";\n    return 0;\n}',
        output: '1 2 3',
        keyPoints: [
          'vector stores dynamic sequences.',
          'map stores ordered key-value pairs.',
          'set stores unique sorted values.',
          'sort() sorts a range.',
          'fstream supports file operations.',
        ],
      },
    ],
  },
  {
    name: 'JavaScript',
    icon: '🟨',
    description: 'Learn JavaScript for interactive websites and applications.',
    lessons: [
      {
        title: 'JavaScript Introduction',
        level: 'Beginner',
        explanation:
          'JavaScript is a programming language used to create interactive websites and applications. It runs in browsers and server environments.',
        syntax: 'console.log("Hello World");',
        example:
          'console.log("Welcome to JavaScript");\nconsole.log(10 + 20);',
        output: 'Welcome to JavaScript\n30',
        keyPoints: [
          'JavaScript is case-sensitive.',
          'Use console.log() to display console output.',
          'JavaScript can run in browsers.',
          'Node.js allows JavaScript to run on servers.',
        ],
      },
      {
        title: 'Variables and Data Types',
        level: 'Beginner',
        explanation:
          'JavaScript uses let and const for variable declarations. It supports strings, numbers, booleans, objects, arrays, null and undefined.',
        syntax:
          'let age = 20;\nconst name = "Student";\nlet active = true;',
        example:
          'let name = "Maya";\nlet age = 20;\nconsole.log(name);\nconsole.log(age);',
        output: 'Maya\n20',
        keyPoints: [
          'let declares a reassignable variable.',
          'const declares a binding that cannot be reassigned.',
          'var is an older declaration keyword.',
          'JavaScript is dynamically typed.',
        ],
      },
      {
        title: 'Operators and Conditions',
        level: 'Beginner',
        explanation:
          'Operators perform calculations and comparisons. if, else and switch control program decisions.',
        syntax:
          'if (condition) {\n    // statements\n} else {\n    // statements\n}',
        example:
          'let marks = 75;\nif (marks >= 40) {\n  console.log("Pass");\n} else {\n  console.log("Fail");\n}',
        output: 'Pass',
        keyPoints: [
          'Use arithmetic operators for calculations.',
          '=== checks strict equality.',
          '&& means AND.',
          '|| means OR.',
          '! means NOT.',
        ],
      },
      {
        title: 'Loops',
        level: 'Beginner',
        explanation:
          'Loops repeat instructions. JavaScript provides for, while, do-while and iteration methods.',
        syntax:
          'for (let i = 0; i < 5; i++) {\n    // statements\n}',
        example:
          'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}',
        output: '1\n2\n3\n4\n5',
        keyPoints: [
          'for repeats a controlled sequence.',
          'while checks a condition before each iteration.',
          'do-while runs at least once.',
          'break exits a loop.',
          'for...of iterates over iterable values.',
        ],
      },
      {
        title: 'Functions and Arrow Functions',
        level: 'Intermediate',
        explanation:
          'Functions package reusable logic. Arrow functions provide a shorter function syntax.',
        syntax:
          'function add(a, b) {\n    return a + b;\n}\n\nconst multiply = (a, b) => a * b;',
        example:
          'const add = (a, b) => a + b;\nconsole.log(add(10, 20));',
        output: '30',
        keyPoints: [
          'Functions may accept parameters.',
          'return provides a result.',
          'Arrow functions use =>.',
          'Functions can be passed as values.',
        ],
      },
      {
        title: 'Arrays and Objects',
        level: 'Intermediate',
        explanation:
          'Arrays store ordered collections. Objects store related information using key-value properties.',
        syntax:
          'const numbers = [10, 20, 30];\nconst student = { name: "Asha", age: 20 };',
        example:
          'const student = { name: "Asha", age: 20 };\nconsole.log(student.name);\n\nconst numbers = [1, 2, 3];\nconsole.log(numbers.length);',
        output: 'Asha\n3',
        keyPoints: [
          'Arrays use zero-based indexes.',
          'Objects store properties.',
          'map() transforms array elements.',
          'filter() selects matching elements.',
          'find() returns the first matching element.',
        ],
      },
      {
        title: 'DOM Manipulation',
        level: 'Intermediate',
        explanation:
          'The Document Object Model represents an HTML page as objects. JavaScript can select elements and change their content or attributes.',
        syntax:
          'document.querySelector("#title").textContent = "Hello";',
        example:
          'const heading = document.querySelector("h1");\nif (heading) {\n  heading.textContent = "Welcome!";\n}',
        output: 'The first h1 element displays: Welcome!',
        keyPoints: [
          'querySelector() selects an element.',
          'textContent changes text.',
          'classList changes CSS classes.',
          'addEventListener() handles events.',
          'DOM code normally runs in a browser.',
        ],
      },
      {
        title: 'Promises and Async/Await',
        level: 'Advanced',
        explanation:
          'Promises represent the eventual result of asynchronous operations. async and await make asynchronous code easier to read.',
        syntax:
          'async function loadData() {\n    const response = await fetch(url);\n    return response.json();\n}',
        example:
          'async function getMessage() {\n  return "Data loaded";\n}\ngetMessage().then(console.log);',
        output: 'Data loaded',
        keyPoints: [
          'A Promise can be pending, fulfilled or rejected.',
          'then() handles successful results.',
          'catch() handles errors.',
          'await waits for a Promise inside an async function.',
          'Always handle possible request errors.',
        ],
      },
    ],
  },
  {
    name: 'HTML',
    icon: '🌐',
    description: 'Learn how to structure web pages using HTML.',
    lessons: [
      {
        title: 'HTML Introduction and Structure',
        level: 'Beginner',
        explanation:
          'HTML stands for HyperText Markup Language. It defines the structure and content of web pages using elements and tags.',
        syntax:
          '<!DOCTYPE html>\n<html>\n<head>\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>',
        example:
          '<!DOCTYPE html>\n<html>\n<head>\n  <title>Student Page</title>\n</head>\n<body>\n  <h1>Welcome Students</h1>\n  <p>Learn HTML step by step.</p>\n</body>\n</html>',
        output:
          'A web page showing the heading "Welcome Students" and a paragraph below it.',
        keyPoints: [
          '<!DOCTYPE html> declares HTML5.',
          '<html> contains the page.',
          '<head> contains metadata.',
          '<title> sets the browser tab title.',
          '<body> contains visible content.',
        ],
      },
      {
        title: 'Headings and Paragraphs',
        level: 'Beginner',
        explanation:
          'HTML provides six heading levels, from h1 to h6. Paragraphs use the p element. Use headings to organize content logically.',
        syntax:
          '<h1>Main Heading</h1>\n<h2>Subheading</h2>\n<p>Paragraph text.</p>',
        example:
          '<h1>My Career</h1>\n<h2>About Us</h2>\n<p>We help students learn skills.</p>',
        output:
          'A large heading, a smaller subheading and a paragraph.',
        keyPoints: [
          'Use h1 for the main page heading.',
          'Use h2 through h6 for nested sections.',
          'Use p for paragraphs.',
          'Use br for a line break when appropriate.',
        ],
      },
      {
        title: 'Links and Images',
        level: 'Beginner',
        explanation:
          'The a element creates hyperlinks. The img element displays images. Provide meaningful alternative text for images.',
        syntax:
          '<a href="https://example.com">Visit Website</a>\n<img src="photo.jpg" alt="Description">',
        example:
          '<a href="https://developer.mozilla.org/">Learn HTML</a>\n<img src="student.jpg" alt="Student learning">',
        output:
          'A clickable link and an image if the image file exists.',
        keyPoints: [
          'href specifies a link destination.',
          'src specifies an image source.',
          'alt describes an image.',
          'Use meaningful link text.',
          'External links should be checked before use.',
        ],
      },
      {
        title: 'Lists and Tables',
        level: 'Beginner',
        explanation:
          'HTML supports ordered lists, unordered lists and tables for structured information.',
        syntax:
          '<ul><li>Item</li></ul>\n<ol><li>First</li></ol>',
        example:
          '<h2>Skills</h2>\n<ul>\n  <li>Python</li>\n  <li>Java</li>\n</ul>\n<table>\n  <tr><th>Name</th><th>Age</th></tr>\n  <tr><td>Asha</td><td>20</td></tr>\n</table>',
        output:
          'A bullet list of skills and a table with student information.',
        keyPoints: [
          'ul creates an unordered list.',
          'ol creates an ordered list.',
          'li defines a list item.',
          'table creates a table.',
          'tr, th and td define rows and cells.',
        ],
      },
      {
        title: 'Forms and Input Elements',
        level: 'Intermediate',
        explanation:
          'Forms collect user input. Input types include text, email, password, number and checkbox. Labels improve accessibility.',
        syntax:
          '<form>\n  <label for="email">Email</label>\n  <input id="email" type="email">\n  <button type="submit">Submit</button>\n</form>',
        example:
          '<form>\n  <label for="name">Your Name</label>\n  <input id="name" type="text" placeholder="Enter name">\n  <button type="submit">Register</button>\n</form>',
        output:
          'A form containing a name field and a Register button.',
        keyPoints: [
          'form groups input controls.',
          'label describes an input.',
          'input creates a form field.',
          'button creates an action button.',
          'HTML validation is useful but server-side validation is still needed.',
        ],
      },
      {
        title: 'Semantic HTML',
        level: 'Intermediate',
        explanation:
          'Semantic elements describe the purpose of page sections. They improve accessibility, maintainability and document structure.',
        syntax:
          '<header>...</header>\n<nav>...</nav>\n<main>...</main>\n<section>...</section>\n<footer>...</footer>',
        example:
          '<header><h1>My Career</h1></header>\n<nav>Home | Courses</nav>\n<main>\n  <section><h2>Courses</h2><p>Learn programming.</p></section>\n</main>\n<footer>Copyright 2026</footer>',
        output:
          'A page organized into header, navigation, main content and footer.',
        keyPoints: [
          'header introduces a page or section.',
          'nav contains navigation links.',
          'main contains primary content.',
          'section groups related content.',
          'footer contains closing information.',
        ],
      },
    ],
  },
  {
    name: 'CSS',
    icon: '🎨',
    description: 'Learn styling, layouts, responsive design and animations.',
    lessons: [
      {
        title: 'CSS Introduction',
        level: 'Beginner',
        explanation:
          'CSS stands for Cascading Style Sheets. It controls the appearance of HTML pages, including colours, spacing, typography and layout.',
        syntax:
          'selector {\n  property: value;\n}',
        example:
          'h1 {\n  color: blue;\n  font-size: 32px;\n}\n\np {\n  color: #334155;\n}',
        output:
          'Headings become blue and larger. Paragraphs use a dark text colour.',
        keyPoints: [
          'CSS rules contain selectors and declarations.',
          'Properties define what changes.',
          'Values define how it changes.',
          'CSS can be inline, internal or external.',
        ],
      },
      {
        title: 'Selectors and Specificity',
        level: 'Beginner',
        explanation:
          'Selectors target HTML elements. Specificity helps determine which rule applies when multiple rules match the same element.',
        syntax:
          'p { color: blue; }\n.card { padding: 16px; }\n#header { background: navy; }',
        example:
          'p {\n  color: blue;\n}\n.highlight {\n  background-color: yellow;\n}\n#main-title {\n  font-size: 30px;\n}',
        output:
          'Paragraphs become blue, highlighted elements get a yellow background, and the selected title becomes larger.',
        keyPoints: [
          'Element selectors target tags.',
          'Class selectors begin with a dot.',
          'ID selectors begin with #.',
          'Specificity affects which rule wins.',
          'Avoid excessive use of !important.',
        ],
      },
      {
        title: 'Colours, Fonts and Box Model',
        level: 'Beginner',
        explanation:
          'The CSS box model describes content, padding, border and margin. Typography and colours help create readable interfaces.',
        syntax:
          '.card {\n  margin: 10px;\n  padding: 20px;\n  border: 1px solid gray;\n}',
        example:
          '.card {\n  background: white;\n  color: #1e293b;\n  padding: 20px;\n  margin: 12px;\n  border: 1px solid #ddd;\n  border-radius: 12px;\n}',
        output:
          'A white card with internal spacing, an outer margin and rounded corners.',
        keyPoints: [
          'Content is the inner area.',
          'Padding adds space inside the border.',
          'Border surrounds padding and content.',
          'Margin adds outside spacing.',
          'box-sizing: border-box simplifies sizing.',
        ],
      },
      {
        title: 'Flexbox Layout',
        level: 'Intermediate',
        explanation:
          'Flexbox is a one-dimensional layout system for arranging items in a row or column.',
        syntax:
          '.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}',
        example:
          '.container {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}',
        output:
          'Items are arranged in a row with space between them and aligned vertically.',
        keyPoints: [
          'display: flex enables Flexbox.',
          'flex-direction sets the main axis.',
          'justify-content aligns along the main axis.',
          'align-items aligns along the cross axis.',
          'gap adds space between items.',
        ],
      },
      {
        title: 'CSS Grid',
        level: 'Intermediate',
        explanation:
          'CSS Grid is a two-dimensional layout system for arranging content in rows and columns.',
        syntax:
          '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}',
        example:
          '.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 20px;\n}',
        output:
          'A grid layout with two equal-width columns.',
        keyPoints: [
          'display: grid enables Grid.',
          'grid-template-columns defines columns.',
          'grid-template-rows defines rows.',
          'fr represents a fraction of available space.',
          'gap adds space between grid cells.',
        ],
      },
      {
        title: 'Responsive Design and Media Queries',
        level: 'Intermediate',
        explanation:
          'Responsive design makes websites adapt to different screen sizes. Media queries apply styles based on viewport conditions.',
        syntax:
          '@media (max-width: 600px) {\n  .container {\n    flex-direction: column;\n  }\n}',
        example:
          '.cards {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}\n\n@media (max-width: 700px) {\n  .cards {\n    grid-template-columns: 1fr;\n  }\n}',
        output:
          'The cards display in three columns on larger screens and one column on smaller screens.',
        keyPoints: [
          'Use flexible widths.',
          'Use media queries for breakpoints.',
          'Test on mobile and desktop sizes.',
          'Avoid fixed widths when possible.',
          'Design mobile-friendly navigation.',
        ],
      },
      {
        title: 'Transitions and Animations',
        level: 'Advanced',
        explanation:
          'CSS transitions animate property changes. Keyframe animations define sequences of visual changes.',
        syntax:
          'transition: transform 0.3s ease;\n\n@keyframes fade {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}',
        example:
          '.button {\n  transition: transform 0.2s ease;\n}\n.button:hover {\n  transform: scale(1.05);\n}',
        output:
          'The button smoothly grows slightly when hovered.',
        keyPoints: [
          'transition animates property changes.',
          'transform changes position, scale or rotation.',
          '@keyframes defines animation steps.',
          'animation-duration controls timing.',
          'Respect reduced-motion preferences.',
        ],
      },
    ],
  },
  {
    name: 'Kotlin',
    icon: '🟣',
    description: 'Learn Kotlin for Android and modern application development.',
    lessons: [
      {
        title: 'Kotlin Introduction',
        level: 'Beginner',
        explanation:
          'Kotlin is a modern, statically typed language commonly used for Android development. It interoperates with Java.',
        syntax: 'fun main() {\n    println("Hello World")\n}',
        example:
          'fun main() {\n    println("Welcome to Kotlin")\n    println(10 + 20)\n}',
        output: 'Welcome to Kotlin\n30',
        keyPoints: [
          'fun declares a function.',
          'println() displays output.',
          'Kotlin uses concise syntax.',
          'Kotlin supports Java interoperability.',
        ],
      },
      {
        title: 'Variables and Data Types',
        level: 'Beginner',
        explanation:
          'Kotlin uses val for read-only references and var for reassignable variables. Type inference often determines types automatically.',
        syntax:
          'val name = "Student"\nvar age = 20\nval active: Boolean = true',
        example:
          'fun main() {\n    val name = "Asha"\n    var age = 20\n    println(name)\n    println(age)\n}',
        output: 'Asha\n20',
        keyPoints: [
          'val cannot be reassigned.',
          'var can be reassigned.',
          'String stores text.',
          'Int stores whole numbers.',
          'Boolean stores true or false.',
        ],
      },
      {
        title: 'Conditions and when',
        level: 'Beginner',
        explanation:
          'Kotlin supports if expressions and the when expression for branching. An if expression can return a value.',
        syntax:
          'if (condition) {\n    // statements\n} else {\n    // statements\n}',
        example:
          'fun main() {\n    val marks = 80\n    val result = if (marks >= 40) "Pass" else "Fail"\n    println(result)\n}',
        output: 'Pass',
        keyPoints: [
          'if checks a condition.',
          'else provides an alternative.',
          'when handles multiple branches.',
          'Conditions use Boolean expressions.',
        ],
      },
      {
        title: 'Loops and Ranges',
        level: 'Beginner',
        explanation:
          'Kotlin provides for, while and do-while loops. Ranges represent sequences of values.',
        syntax:
          'for (i in 1..5) {\n    println(i)\n}',
        example:
          'fun main() {\n    for (i in 1..5) {\n        println(i)\n    }\n}',
        output: '1\n2\n3\n4\n5',
        keyPoints: [
          '1..5 includes both endpoints.',
          'until excludes the upper endpoint.',
          'downTo creates a descending range.',
          'while repeats while a condition is true.',
        ],
      },
      {
        title: 'Functions',
        level: 'Intermediate',
        explanation:
          'Functions package reusable instructions. Kotlin supports parameters, return types, default arguments and named arguments.',
        syntax:
          'fun add(a: Int, b: Int): Int {\n    return a + b\n}',
        example:
          'fun add(a: Int, b: Int): Int = a + b\n\nfun main() {\n    println(add(10, 20))\n}',
        output: '30',
        keyPoints: [
          'fun declares a function.',
          'Parameters have declared types.',
          'Return types appear after a colon.',
          'Single-expression functions can use =.',
        ],
      },
      {
        title: 'Null Safety',
        level: 'Intermediate',
        explanation:
          'Kotlin distinguishes nullable and non-nullable types. This helps prevent many common null reference errors.',
        syntax:
          'var name: String? = null\nval length = name?.length',
        example:
          'fun main() {\n    val name: String? = null\n    println(name?.length ?: 0)\n}',
        output: '0',
        keyPoints: [
          'String is non-nullable.',
          'String? can contain null.',
          '?. safely accesses a nullable value.',
          '?: provides an alternative value.',
          '!! forces non-null access and should be used carefully.',
        ],
      },
      {
        title: 'Classes and Objects',
        level: 'Intermediate',
        explanation:
          'Kotlin classes define objects. Primary constructors and data classes reduce repetitive code.',
        syntax:
          'class Student(val name: String, val age: Int)',
        example:
          'data class Student(val name: String, val age: Int)\n\nfun main() {\n    val s = Student("Riya", 20)\n    println(s.name)\n}',
        output: 'Riya',
        keyPoints: [
          'class defines a class.',
          'Constructors initialize objects.',
          'data class provides useful generated methods.',
          'Properties use val or var.',
          'Kotlin classes are final by default.',
        ],
      },
      {
        title: 'Collections and Lambdas',
        level: 'Advanced',
        explanation:
          'Kotlin collections include lists, sets and maps. Lambda expressions provide concise function values.',
        syntax:
          'val numbers = listOf(1, 2, 3)\nval doubled = numbers.map { it * 2 }',
        example:
          'fun main() {\n    val numbers = listOf(1, 2, 3)\n    val doubled = numbers.map { it * 2 }\n    println(doubled)\n}',
        output: '[2, 4, 6]',
        keyPoints: [
          'listOf creates a read-only list.',
          'mutableListOf creates a mutable list.',
          'setOf stores unique values.',
          'map transforms elements.',
          'filter selects matching elements.',
        ],
      },
    ],
  },
  {
    name: 'SQL',
    icon: '🗄️',
    description: 'Learn database queries and relational database concepts.',
    lessons: [
      {
        title: 'Database and SQL Introduction',
        level: 'Beginner',
        explanation:
          'SQL stands for Structured Query Language. It is used to create, read, update and delete data in relational databases.',
        syntax:
          'SELECT column_name\nFROM table_name;',
        example:
          'SELECT * FROM students;',
        output:
          'Returns all columns and rows from the students table.',
        keyPoints: [
          'A database stores organized information.',
          'A table contains rows and columns.',
          'SQL queries retrieve or change data.',
          'SQL syntax can vary slightly between database systems.',
        ],
      },
      {
        title: 'SELECT and WHERE',
        level: 'Beginner',
        explanation:
          'SELECT retrieves columns. WHERE filters rows according to a condition.',
        syntax:
          'SELECT name, age\nFROM students\nWHERE age >= 18;',
        example:
          'SELECT name\nFROM students\nWHERE marks >= 80;',
        output:
          'Returns the names of students whose marks are at least 80.',
        keyPoints: [
          'SELECT chooses columns.',
          'FROM chooses a table.',
          'WHERE filters rows.',
          'ORDER BY sorts results.',
          'LIMIT restricts returned rows in supported databases.',
        ],
      },
      {
        title: 'INSERT, UPDATE and DELETE',
        level: 'Beginner',
        explanation:
          'These commands modify table data. Always use suitable WHERE conditions with UPDATE and DELETE.',
        syntax:
          'INSERT INTO students (name, age)\nVALUES ("Asha", 20);',
        example:
          'INSERT INTO students (name, age)\nVALUES ("Ravi", 21);\n\nUPDATE students\nSET age = 22\nWHERE name = "Ravi";',
        output:
          'Adds Ravi and then updates his age to 22.',
        keyPoints: [
          'INSERT adds rows.',
          'UPDATE changes existing rows.',
          'DELETE removes rows.',
          'Check WHERE conditions before changing data.',
        ],
      },
      {
        title: 'Aggregate Functions',
        level: 'Intermediate',
        explanation:
          'Aggregate functions calculate results from multiple rows. GROUP BY groups rows, and HAVING filters groups.',
        syntax:
          'SELECT department, COUNT(*)\nFROM employees\nGROUP BY department;',
        example:
          'SELECT department, AVG(salary)\nFROM employees\nGROUP BY department;',
        output:
          'Returns the average salary for each department.',
        keyPoints: [
          'COUNT counts rows or values.',
          'SUM adds values.',
          'AVG calculates an average.',
          'MIN and MAX find extremes.',
          'HAVING filters grouped results.',
        ],
      },
      {
        title: 'Joins',
        level: 'Intermediate',
        explanation:
          'Joins combine related rows from tables. Common types include INNER JOIN, LEFT JOIN, RIGHT JOIN and FULL OUTER JOIN where supported.',
        syntax:
          'SELECT students.name, courses.title\nFROM students\nINNER JOIN courses\nON students.course_id = courses.id;',
        example:
          'SELECT employees.name, departments.name\nFROM employees\nINNER JOIN departments\nON employees.department_id = departments.id;',
        output:
          'Returns employees together with their matching department names.',
        keyPoints: [
          'INNER JOIN returns matching rows.',
          'LEFT JOIN keeps all left-side rows.',
          'RIGHT JOIN keeps all right-side rows where supported.',
          'Join conditions match related columns.',
        ],
      },
      {
        title: 'Keys, Constraints and Indexes',
        level: 'Advanced',
        explanation:
          'Keys identify records and connect tables. Constraints enforce data rules. Indexes can speed up suitable queries.',
        syntax:
          'CREATE TABLE students (\n  id INT PRIMARY KEY,\n  email VARCHAR(100) UNIQUE,\n  age INT CHECK (age >= 0)\n);',
        example:
          'CREATE TABLE departments (\n  id INT PRIMARY KEY,\n  name VARCHAR(100) NOT NULL\n);',
        output:
          'Creates a departments table with a primary key and required name.',
        keyPoints: [
          'PRIMARY KEY uniquely identifies a row.',
          'FOREIGN KEY references another table.',
          'UNIQUE prevents duplicate values.',
          'NOT NULL requires a value.',
          'Indexes improve some read queries but add storage and write costs.',
        ],
      },
    ],
  },
  {
    name: 'PHP',
    icon: '🐘',
    description: 'Learn PHP for server-side web development.',
    lessons: [
      {
        title: 'PHP Introduction',
        level: 'Beginner',
        explanation:
          'PHP is a server-side scripting language often used to build dynamic websites and web applications.',
        syntax: '<?php\necho "Hello World";\n?>',
        example:
          '<?php\necho "Welcome to PHP";\n?>',
        output: 'Welcome to PHP',
        keyPoints: [
          'PHP code commonly starts with <?php.',
          'echo displays output.',
          'Variables begin with $.',
          'PHP statements commonly end with semicolons.',
        ],
      },
      {
        title: 'Variables and Data Types',
        level: 'Beginner',
        explanation:
          'PHP variables begin with a dollar sign. PHP supports strings, integers, floats, booleans, arrays and objects.',
        syntax:
          '$name = "Student";\n$age = 20;\n$active = true;',
        example:
          '<?php\n$name = "Asha";\n$age = 20;\necho $name . "\\n";\necho $age;\n?>',
        output: 'Asha\n20',
        keyPoints: [
          'Variables begin with $.',
          'Strings contain text.',
          'Integers contain whole numbers.',
          'The dot operator concatenates strings.',
        ],
      },
      {
        title: 'Conditions and Loops',
        level: 'Beginner',
        explanation:
          'PHP supports if, else, elseif, switch and common loop types such as for, while and foreach.',
        syntax:
          'if ($age >= 18) {\n    echo "Adult";\n} else {\n    echo "Minor";\n}',
        example:
          '<?php\nfor ($i = 1; $i <= 5; $i++) {\n    echo $i . "\\n";\n}\n?>',
        output: '1\n2\n3\n4\n5',
        keyPoints: [
          'if checks conditions.',
          'switch handles multiple choices.',
          'foreach iterates over arrays.',
          'break exits a loop.',
        ],
      },
      {
        title: 'Functions and Arrays',
        level: 'Intermediate',
        explanation:
          'Functions organize reusable code. PHP arrays can act as indexed or associative collections.',
        syntax:
          'function add($a, $b) {\n    return $a + $b;\n}',
        example:
          '<?php\nfunction add($a, $b) {\n    return $a + $b;\n}\necho add(10, 20);\n?>',
        output: '30',
        keyPoints: [
          'function declares a function.',
          'return sends a result back.',
          'Indexed arrays use numeric keys.',
          'Associative arrays use named keys.',
        ],
      },
      {
        title: 'Forms and Server-Side Input',
        level: 'Intermediate',
        explanation:
          'PHP can process submitted form data using request methods such as POST and GET. Input must be validated and safely handled.',
        syntax:
          'if ($_SERVER["REQUEST_METHOD"] === "POST") {\n    $name = $_POST["name"] ?? "";\n}',
        example:
          '<?php\n$name = $_POST["name"] ?? "";\necho htmlspecialchars($name, ENT_QUOTES, "UTF-8");\n?>',
        output:
          'Displays escaped user input when the form submits a name.',
        keyPoints: [
          'GET data is sent in the URL.',
          'POST data is sent in the request body.',
          'Validate all user input.',
          'Escape output to reduce XSS risk.',
          'Do not store passwords as plain text.',
        ],
      },
      {
        title: 'Object-Oriented PHP',
        level: 'Advanced',
        explanation:
          'PHP supports classes, objects, properties, methods, constructors, inheritance and interfaces.',
        syntax:
          'class Student {\n    public function greet() {\n        return "Hello";\n    }\n}',
        example:
          '<?php\nclass Student {\n    public function greet() {\n        return "Hello Student";\n    }\n}\n$s = new Student();\necho $s->greet();\n?>',
        output: 'Hello Student',
        keyPoints: [
          'class defines a class.',
          'new creates an object.',
          '-> accesses object members.',
          'extends supports inheritance.',
          'Interfaces define required method contracts.',
        ],
      },
    ],
  },
  {
    name: 'C#',
    icon: '🔷',
    description: 'Learn C# for .NET applications, desktop apps and web development.',
    lessons: [
      {
        title: 'C# Introduction',
        level: 'Beginner',
        explanation:
          'C# is a strongly typed, object-oriented language used with the .NET platform for web, desktop, cloud and game development.',
        syntax:
          'Console.WriteLine("Hello World");',
        example:
          'using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Welcome to C#");\n    }\n}',
        output: 'Welcome to C#',
        keyPoints: [
          'C# is case-sensitive.',
          'Console.WriteLine displays output.',
          'Statements commonly end with semicolons.',
          '.NET provides runtime libraries and tools.',
        ],
      },
      {
        title: 'Variables and Data Types',
        level: 'Beginner',
        explanation:
          'C# uses declared types such as int, double, char, bool and string. The var keyword allows local type inference.',
        syntax:
          'int age = 20;\nstring name = "Student";\nbool active = true;',
        example:
          'using System;\nclass Program {\n    static void Main() {\n        string name = "Maya";\n        int age = 20;\n        Console.WriteLine(name);\n        Console.WriteLine(age);\n    }\n}',
        output: 'Maya\n20',
        keyPoints: [
          'int stores integers.',
          'double stores decimal values.',
          'bool stores true or false.',
          'string stores text.',
          'var infers a local variable type.',
        ],
      },
      {
        title: 'Conditions and Loops',
        level: 'Beginner',
        explanation:
          'C# uses if, else, switch and loops to control program execution.',
        syntax:
          'if (condition) {\n    // statements\n} else {\n    // statements\n}',
        example:
          'using System;\nclass Program {\n    static void Main() {\n        for (int i = 1; i <= 5; i++) {\n            Console.WriteLine(i);\n        }\n    }\n}',
        output: '1\n2\n3\n4\n5',
        keyPoints: [
          'if and else control decisions.',
          'switch selects among cases.',
          'for repeats a known number of times.',
          'while checks a condition.',
          'foreach iterates through collections.',
        ],
      },
      {
        title: 'Methods and Arrays',
        level: 'Intermediate',
        explanation:
          'Methods provide reusable behaviour. Arrays store fixed-size sequences of elements of the same type.',
        syntax:
          'static int Add(int a, int b) {\n    return a + b;\n}',
        example:
          'using System;\nclass Program {\n    static int Add(int a, int b) => a + b;\n    static void Main() {\n        Console.WriteLine(Add(10, 20));\n    }\n}',
        output: '30',
        keyPoints: [
          'Methods can accept parameters.',
          'return sends a value back.',
          'void means no return value.',
          'Arrays use zero-based indexes.',
          'List<T> is a resizable collection.',
        ],
      },
      {
        title: 'Classes and Objects',
        level: 'Intermediate',
        explanation:
          'Classes define data and behaviour. Objects are instances created from classes.',
        syntax:
          'class Student {\n    public string Name { get; set; }\n}',
        example:
          'using System;\nclass Student {\n    public string Name { get; set; }\n}\nclass Program {\n    static void Main() {\n        Student s = new Student();\n        s.Name = "Asha";\n        Console.WriteLine(s.Name);\n    }\n}',
        output: 'Asha',
        keyPoints: [
          'Classes define types.',
          'Objects are instances.',
          'Properties expose data.',
          'Constructors initialize objects.',
          'Access modifiers control visibility.',
        ],
      },
      {
        title: 'Inheritance, Interfaces and LINQ',
        level: 'Advanced',
        explanation:
          'C# supports inheritance and interfaces. LINQ provides a consistent way to query collections and other data sources.',
        syntax:
          'var result = numbers.Where(n => n > 10).ToList();',
        example:
          'using System;\nusing System.Linq;\nclass Program {\n    static void Main() {\n        int[] numbers = { 5, 10, 15, 20 };\n        var result = numbers.Where(n => n > 10);\n        foreach (var n in result) Console.WriteLine(n);\n    }\n}',
        output: '15\n20',
        keyPoints: [
          'Inheritance reuses class functionality.',
          'Interfaces define contracts.',
          'LINQ filters and transforms data.',
          'Lambda expressions represent functions.',
          'Async and await support asynchronous operations.',
        ],
      },
    ],
  },
];

const starterCode: Record<string, string> = {
  Python: 'print("Hello World")',
  C: '#include <stdio.h>\n\nint main() {\n    printf("Hello World");\n    return 0;\n}',
  'C++': '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello World";\n    return 0;\n}',
  Java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello World");\n    }\n}',
  JavaScript: 'console.log("Hello World");',
};

const compilerLanguageIds: Record<string, number> = {
  C: 50,
  'C++': 54,
  Java: 62,
  JavaScript: 63,
  Python: 71,
};

export default function CodingPracticeScreen() {
  const handlePageBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };
  const [activeSection, setActiveSection] = useState<'Study' | 'Editor'>('Study');
  const [screen, setScreen] = useState<'courses' | 'chapters' | 'topics' | 'detail'>('courses');
  const [selectedLanguage, setSelectedLanguage] = useState('Python');
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState('Explanation');

  const [code, setCode] = useState(starterCode.Python);
  const [customInput, setCustomInput] = useState('');
  const [output, setOutput] = useState('');
  const [hasRunAttempt, setHasRunAttempt] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const currentLanguage = useMemo(
    () => languages.find((item) => item.name === selectedLanguage) || languages[0],
    [selectedLanguage]
  );
  const currentLesson = currentLanguage.lessons[selectedLessonIndex];

  const topicItems = [
    { title: 'Explanation', icon: '📘', content: currentLesson.explanation },
    { title: 'Syntax', icon: '⌨️', content: currentLesson.syntax },
    { title: 'Practical Example', icon: '💻', content: currentLesson.example },
    { title: 'Expected Output', icon: '📟', content: currentLesson.output },
    { title: 'Important Points', icon: '⭐', content: currentLesson.keyPoints },
  ];
  const activeTopic = topicItems.find((item) => item.title === selectedTopic) || topicItems[0];

  const selectLanguage = (language: string) => {
    setSelectedLanguage(language);
    setSelectedLessonIndex(0);
    setScreen('chapters');
    setOutput('');
    setHasRunAttempt(false);
    setCode(starterCode[language] || `// ${language} study example`);
  };

  const handleRunCode = async () => {
    if (!code.trim()) {
      Alert.alert('Empty Code', 'Please write some code before running it.');
      return;
    }
    const languageId = compilerLanguageIds[selectedLanguage];
    if (!languageId) {
      Alert.alert('Study Mode', `${selectedLanguage} study material is available, but this language is not enabled in the current online compiler.`);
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
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ source_code: code, language_id: languageId, stdin: customInput }),
        }
      );
      if (!submissionResponse.ok) throw new Error(`Compiler submission failed (HTTP ${submissionResponse.status}).`);
      const submission = await submissionResponse.json();
      if (!submission.token) throw new Error('The compiler did not return a submission token.');
      let result: any = null;
      for (let attempt = 0; attempt < 30; attempt++) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const resultResponse = await fetch(
          `https://ce.judge0.com/submissions/${submission.token}?base64_encoded=false`
        );
        if (!resultResponse.ok) throw new Error(`Could not retrieve execution result (HTTP ${resultResponse.status}).`);
        result = await resultResponse.json();
        if (result.status && result.status.id > 2) break;
      }
      if (!result || !result.status || result.status.id <= 2) {
        setOutput('The compiler is taking longer than expected. Please try again.');
        setHasRunAttempt(true);
        return;
      }
      const outputParts = [
        `Status: ${result.status.description || 'Finished'}`,
        result.stdout ? `Output:\n${result.stdout}` : '',
        result.compile_output ? `Compilation Error:\n${result.compile_output}` : '',
        result.stderr ? `Runtime Error:\n${result.stderr}` : '',
        result.message ? `Message:\n${result.message}` : '',
        result.time ? `Execution Time: ${result.time} seconds` : '',
        result.memory ? `Memory Used: ${result.memory} KB` : '',
      ].filter(Boolean);
      setOutput(outputParts.length ? outputParts.join('\n\n') : 'Execution finished. The program did not produce any output.');
      setHasRunAttempt(true);
    } catch (error: any) {
      setOutput(error?.message || 'Unable to connect to the compiler. Check your internet connection.');
      setHasRunAttempt(true);
    } finally {
      setIsRunning(false);
    }
  };

  const goBack = () => {
    if (screen === 'detail') setScreen('topics');
    else if (screen === 'topics') setScreen('chapters');
    else setScreen('courses');
  };

  const openTopic = (title: string) => {
    setSelectedTopic(title);
    setScreen('detail');
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.backHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handlePageBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.backArrow}>←</Text>
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.header}>
          <Text style={styles.headerIcon}>📚</Text>
          <Text style={styles.headerTitle}>Programming Study Centre</Text>
          <Text style={styles.headerSubtitle}>Choose a course, explore its chapters and learn one topic at a time.</Text>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity style={[styles.tabButton, activeSection === 'Study' && styles.activeTab]} onPress={() => setActiveSection('Study')}>
            <Text style={[styles.tabText, activeSection === 'Study' && styles.activeTabText]}>📖 Study Courses</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tabButton, activeSection === 'Editor' && styles.activeTab]} onPress={() => setActiveSection('Editor')}>
            <Text style={[styles.tabText, activeSection === 'Editor' && styles.activeTabText]}>👨‍💻 Code Editor</Text>
          </TouchableOpacity>
        </View>

        {activeSection === 'Study' ? (
          <View style={styles.studyContainer}>
            {screen === 'courses' ? (
              <>
                <Text style={styles.sectionTitle}>Choose Your Course</Text>
                <Text style={styles.editorDescription}>Select a programming or web development course to view its chapters.</Text>
                <View style={styles.languageGrid}>
                  {languages.map((language) => (
                    <TouchableOpacity key={language.name} style={styles.languageCard} onPress={() => selectLanguage(language.name)}>
                      <Text style={styles.languageIcon}>{language.icon}</Text>
                      <Text style={styles.languageName}>{language.name}</Text>
                      <Text style={styles.topicLevel}>{language.lessons.length} chapters</Text>
                      <Text style={styles.topicArrow}>Explore ›</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            ) : (
              <>
                <TouchableOpacity onPress={goBack} style={styles.navigationButton}>
                  <Text style={styles.navigationText}>← {screen === 'chapters' ? 'All Courses' : 'Back'}</Text>
                </TouchableOpacity>
                <View style={styles.introCard}>
                  <Text style={styles.introTitle}>{currentLanguage.icon} {currentLanguage.name}</Text>
                  <Text style={styles.introText}>{currentLanguage.description}</Text>
                  <Text style={styles.introMeta}>{currentLanguage.lessons.length} chapters available</Text>
                </View>
              </>
            )}

            {screen === 'chapters' && (
              <>
                <Text style={styles.sectionTitle}>Course Chapters</Text>
                {currentLanguage.lessons.map((lesson, index) => (
                  <TouchableOpacity key={lesson.title} style={styles.topicCard} onPress={() => { setSelectedLessonIndex(index); setScreen('topics'); }}>
                    <View style={styles.topicNumber}><Text style={styles.topicNumberText}>{index + 1}</Text></View>
                    <View style={styles.topicInfo}>
                      <Text style={styles.topicTitle}>{lesson.title}</Text>
                      <Text style={styles.topicLevel}>{lesson.level} · 5 learning topics</Text>
                    </View>
                    <Text style={styles.topicArrow}>›</Text>
                  </TouchableOpacity>
                ))}
              </>
            )}

            {screen === 'topics' && (
              <>
                <Text style={styles.sectionTitle}>{currentLesson.title}</Text>
                <Text style={styles.editorDescription}>Choose a topic to study in this chapter.</Text>
                {topicItems.map((topic, index) => (
                  <TouchableOpacity key={topic.title} style={styles.topicCard} onPress={() => openTopic(topic.title)}>
                    <View style={styles.topicNumber}><Text style={styles.topicNumberText}>{index + 1}</Text></View>
                    <View style={styles.topicInfo}><Text style={styles.topicTitle}>{topic.icon} {topic.title}</Text></View>
                    <Text style={styles.topicArrow}>›</Text>
                  </TouchableOpacity>
                ))}
                <TouchableOpacity style={styles.practiceButton} onPress={() => setActiveSection('Editor')}>
                  <Text style={styles.practiceButtonText}>👨‍💻 Practise in Code Editor</Text>
                </TouchableOpacity>
              </>
            )}

            {screen === 'detail' && (
              <View style={styles.lessonCard}>
                <Text style={styles.lessonBadge}>{currentLesson.level} · {currentLanguage.name}</Text>
                <Text style={styles.lessonTitle}>{activeTopic.icon} {activeTopic.title}</Text>
                {Array.isArray(activeTopic.content) ? (
                  activeTopic.content.map((point, index) => (
                    <View key={index} style={styles.pointRow}>
                      <Text style={styles.pointBullet}>✓</Text><Text style={styles.pointText}>{point}</Text>
                    </View>
                  ))
                ) : (
                  <Text style={selectedTopic === 'Explanation' ? styles.lessonText : selectedTopic === 'Expected Output' ? styles.outputBlock : styles.codeBlock}>{activeTopic.content}</Text>
                )}
                <View style={styles.lessonNavigation}>
                  <TouchableOpacity style={styles.navigationButton} onPress={() => {
                    const index = topicItems.findIndex((item) => item.title === selectedTopic);
                    if (index > 0) setSelectedTopic(topicItems[index - 1].title);
                    else setScreen('topics');
                  }}>
                    <Text style={styles.navigationText}>← Previous</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.navigationButton} onPress={() => {
                    const index = topicItems.findIndex((item) => item.title === selectedTopic);
                    if (index < topicItems.length - 1) setSelectedTopic(topicItems[index + 1].title);
                    else setScreen('topics');
                  }}>
                    <Text style={styles.navigationText}>Next →</Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.practiceButton} onPress={() => setActiveSection('Editor')}>
                  <Text style={styles.practiceButtonText}>👨‍💻 Practise in Code Editor</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ) : (
          <View style={styles.editorContainer}>
            <Text style={styles.editorHeading}>Online Code Editor</Text>
            <Text style={styles.editorDescription}>Write your program, provide custom input and run it using the existing Judge0 online compiler.</Text>
            <View style={styles.editorCard}>
              <View style={styles.editorTopBar}>
                <Text style={styles.editorLabel}>✏️ Write Your Code</Text>
                <Text style={styles.editorLanguageLabel}>{selectedLanguage}</Text>
              </View>
              <View style={styles.languageGrid}>
                {Object.keys(compilerLanguageIds).map((language) => (
                  <TouchableOpacity key={language} style={[styles.languageCard, selectedLanguage === language && styles.selectedLanguageCard]} onPress={() => {
                    setSelectedLanguage(language);
                    setCode(starterCode[language]);
                    setOutput('');
                    setHasRunAttempt(false);
                  }}>
                    <Text style={[styles.languageName, selectedLanguage === language && styles.selectedLanguageText]}>{language}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TextInput style={styles.codeInput} multiline textAlignVertical="top" value={code} onChangeText={(text) => { setCode(text); setOutput(''); setHasRunAttempt(false); }} autoCapitalize="none" autoCorrect={false} spellCheck={false} placeholder="Write your code here..." placeholderTextColor="#94A3B8" />
              <Text style={styles.inputLabel}>Custom Input (Optional)</Text>
              <TextInput style={styles.customInput} multiline textAlignVertical="top" value={customInput} onChangeText={setCustomInput} autoCapitalize="none" placeholder="Enter input for your program..." placeholderTextColor="#94A3B8" />
              <TouchableOpacity style={[styles.runButton, isRunning && styles.disabledRunButton]} onPress={handleRunCode} disabled={isRunning}>
                <Text style={styles.runButtonText}>{isRunning ? '⏳ Running...' : '▶ Run Code'}</Text>
              </TouchableOpacity>
              <View style={styles.outputCard}>
                <Text style={styles.outputHeading}>📟 Program Output</Text>
                <Text style={styles.outputText}>{isRunning ? output : hasRunAttempt ? output : 'Your program output will appear here after execution.'}</Text>
              </View>
            </View>
            <View style={styles.noticeCard}>
              <Text style={styles.noticeTitle}>🔒 Safe Code Practice</Text>
              <Text style={styles.noticeText}>Code submitted to Judge0 is processed by an external compiler service. Never enter passwords, API keys, personal information or confidential code.</Text>
            </View>
          </View>
        )}
        <View style={{ height: 35 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  backHeader: {
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 18,
    paddingTop: 8,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    minHeight: 42,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  backArrow: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '600',
    marginRight: 6,
    lineHeight: 20,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  header: {
    backgroundColor: featureThemes.coding.dark,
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
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    color: featureThemes.coding.soft,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 9,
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
    backgroundColor: featureThemes.coding.dark,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
    marginHorizontal: 18,
    marginTop: 17,
    marginBottom: 12,
  },
  languageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 13,
  },
  languageCard: {
    backgroundColor: '#FFFFFF',
    width: '29%',
    margin: '2%',
    paddingVertical: 15,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedLanguageCard: {
    backgroundColor: featureThemes.coding.dark,
    borderColor: featureThemes.coding.dark,
  },
  languageIcon: {
    fontSize: 25,
  },
  languageName: {
    color: '#334155',
    fontWeight: 'bold',
    fontSize: 13,
    marginTop: 7,
  },
  selectedLanguageText: {
    color: '#FFFFFF',
  },
  studyContainer: {
    paddingBottom: 10,
  },
  introCard: {
    backgroundColor: '#EFF6FF',
    margin: 18,
    padding: 17,
    borderRadius: 14,
    borderLeftWidth: 4,
    borderLeftColor: featureThemes.coding.primary,
  },
  introTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E40AF',
  },
  introText: {
    color: '#334155',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
  introMeta: {
    color: featureThemes.coding.primary,
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 10,
  },
  topicCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginBottom: 9,
    borderRadius: 11,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectedTopicCard: {
    borderColor: featureThemes.coding.primary,
    backgroundColor: '#EFF6FF',
  },
  topicNumber: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: featureThemes.coding.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topicNumberText: {
    color: featureThemes.coding.dark,
    fontWeight: 'bold',
  },
  topicInfo: {
    flex: 1,
    marginLeft: 12,
  },
  topicTitle: {
    color: '#1E293B',
    fontWeight: 'bold',
    fontSize: 14,
  },
  topicLevel: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 4,
  },
  topicArrow: {
    color: featureThemes.coding.primary,
    fontSize: 19,
    paddingHorizontal: 5,
  },
  selectedTopicText: {
    color: featureThemes.coding.dark,
  },
  lessonCard: {
    backgroundColor: '#FFFFFF',
    margin: 18,
    padding: 17,
    borderRadius: 16,
    elevation: 2,
  },
  lessonBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCFCE7',
    color: '#166534',
    fontSize: 11,
    fontWeight: 'bold',
    paddingVertical: 6,
    paddingHorizontal: 11,
    borderRadius: 15,
    overflow: 'hidden',
  },
  lessonTitle: {
    color: '#1E293B',
    fontWeight: 'bold',
    fontSize: 21,
    marginTop: 13,
    marginBottom: 8,
  },
  contentHeading: {
    color: featureThemes.coding.dark,
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 21,
    marginBottom: 9,
  },
  lessonText: {
    color: '#475569',
    fontSize: 14,
    lineHeight: 23,
  },
  codeBlock: {
    backgroundColor: '#0F172A',
    color: '#E2E8F0',
    padding: 14,
    borderRadius: 9,
    fontSize: 12,
    lineHeight: 20,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    overflow: 'hidden',
  },
  outputBlock: {
    backgroundColor: '#ECFDF5',
    color: '#166534',
    padding: 14,
    borderRadius: 9,
    fontSize: 13,
    lineHeight: 21,
    overflow: 'hidden',
  },
  pointRow: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  pointBullet: {
    color: '#059669',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },
  pointText: {
    flex: 1,
    color: '#475569',
    fontSize: 13,
    lineHeight: 20,
  },
  lessonNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
  },
  navigationButton: {
    backgroundColor: featureThemes.coding.soft,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 9,
  },
  disabledNavigation: {
    opacity: 0.35,
  },
  navigationText: {
    color: featureThemes.coding.dark,
    fontWeight: 'bold',
    fontSize: 12,
  },
  practiceButton: {
    backgroundColor: '#047857',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  practiceButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  editorContainer: {
    paddingBottom: 10,
  },
  editorHeading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    marginHorizontal: 18,
    marginTop: 17,
  },
  editorDescription: {
    fontSize: 13,
    color: '#64748B',
    marginHorizontal: 18,
    marginTop: 7,
    lineHeight: 21,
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
    color: featureThemes.coding.primary,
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
  disabledRunButton: {
    opacity: 0.6,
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
  studyOnlyNotice: {
    backgroundColor: '#EFF6FF',
    padding: 14,
    borderRadius: 10,
    marginTop: 18,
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