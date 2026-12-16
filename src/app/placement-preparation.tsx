import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { featureThemes } from '../lib/featureThemes';
import AsyncStorage from '../lib/userStorage';

const PROGRESS_KEY = '@my_career_placement_lessons';
const RESULTS_KEY = '@my_career_placement_mock_results';

type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type Lesson = {
  id: string;
  category: string;
  title: string;
  duration: string;
  introduction: string;
  notes: string[];
  example: string;
  questions: Question[];
};

type MockResult = {
  category: string;
  score: number;
  total: number;
  date: string;
};

const q = (
  question: string,
  options: string[],
  answer: number,
  explanation: string
): Question => ({ question, options, answer, explanation });

const lesson = (
  id: string,
  category: string,
  title: string,
  introduction: string,
  notes: string[],
  example: string,
  questions: Question[]
): Lesson => ({
  id,
  category,
  title,
  duration: '25 minutes',
  introduction,
  notes,
  example,
  questions,
});

const categories = [
  'Quantitative Aptitude',
  'Logical Reasoning',
  'Verbal Ability',
  'Programming & Coding',
  'Technical Interview',
  'Communication & HR',
];

const lessons: Lesson[] = [
  // QUANTITATIVE APTITUDE
  lesson(
    'percentage',
    'Quantitative Aptitude',
    'Percentages',
    'Percentages express a value as a part of 100. They are used in marks, discounts, profit calculations and data interpretation.',
    [
      'x% means x out of 100.',
      'Percentage of a number = (Percentage × Number) / 100.',
      'Percentage change = (Change / Original value) × 100.',
      'New value after an increase of r% = Original × (100 + r) / 100.',
      'New value after a decrease of r% = Original × (100 - r) / 100.',
      'For successive changes a% and b%, net change = a + b + ab/100. Use negative values for decreases.',
    ],
    'Find 25% of 400.\n25/100 × 400 = 100.\n\nA price of ₹800 increases by 10%.\nIncrease = ₹80. New price = ₹880.',
    [
      q('What is 25% of 400?', ['50', '75', '100', '125'], 2, '25/100 × 400 = 100.'),
      q('A number increases from 200 to 250. Find the percentage increase.', ['20%', '25%', '30%', '50%'], 1, 'Increase = 50. Percentage increase = 50/200 × 100 = 25%.'),
      q('A ₹1,000 shirt has a 15% discount. What is its sale price?', ['₹750', '₹800', '₹850', '₹900'], 2, '15% of ₹1,000 is ₹150. Sale price = ₹850.'),
    ]
  ),
  lesson(
    'profit',
    'Quantitative Aptitude',
    'Profit and Loss',
    'Profit and loss questions compare the cost price of an item with its selling price.',
    [
      'Cost Price (CP): amount paid to purchase an item.',
      'Selling Price (SP): amount received when an item is sold.',
      'Profit = SP - CP, when SP is greater than CP.',
      'Loss = CP - SP, when CP is greater than SP.',
      'Profit percentage = (Profit / CP) × 100.',
      'Loss percentage = (Loss / CP) × 100.',
      'Discount = Marked Price - Selling Price.',
      'Discount percentage = (Discount / Marked Price) × 100.',
    ],
    'A bag is bought for ₹500 and sold for ₹600.\nProfit = ₹100.\nProfit percentage = 100/500 × 100 = 20%.',
    [
      q('An item costs ₹800 and sells for ₹1,000. Find the profit percentage.', ['10%', '20%', '25%', '30%'], 2, 'Profit = ₹200. Profit percentage = 200/800 × 100 = 25%.'),
      q('An item bought for ₹600 sells for ₹540. Find the loss percentage.', ['5%', '10%', '15%', '20%'], 1, 'Loss = ₹60. Loss percentage = 60/600 × 100 = 10%.'),
      q('Marked price is ₹2,000 with a 10% discount. Find the selling price.', ['₹1,700', '₹1,800', '₹1,900', '₹1,950'], 1, 'Discount = ₹200. Selling price = ₹1,800.'),
    ]
  ),
  lesson(
    'timework',
    'Quantitative Aptitude',
    'Time and Work',
    'These problems measure how long people or machines take to complete a task.',
    [
      'If A completes a job in x days, one-day work = 1/x.',
      'Add individual one-day work rates when people work together.',
      'Combined time = 1 / combined one-day work.',
      'Work = Efficiency × Time.',
      'More workers generally require less time if their efficiency is equal.',
      'For pipes, filling is positive work and emptying is negative work.',
    ],
    'A completes a job in 10 days and B in 15 days.\nCombined work per day = 1/10 + 1/15 = 1/6.\nTogether they finish in 6 days.',
    [
      q('A completes a job in 6 days. What is one-day work?', ['1/3', '1/6', '1/9', '1/12'], 1, 'One-day work = 1 divided by 6 = 1/6.'),
      q('A and B each complete a job in 10 days. How long together?', ['4 days', '5 days', '10 days', '20 days'], 1, 'Combined daily work = 1/5, so they need 5 days.'),
      q('Five workers finish a job in 12 days. Find worker-days.', ['17', '30', '60', '72'], 2, 'Worker-days = 5 × 12 = 60.'),
    ]
  ),
  lesson(
    'speed',
    'Quantitative Aptitude',
    'Time, Speed and Distance',
    'These problems connect distance travelled, speed and time taken.',
    [
      'Speed = Distance / Time.',
      'Distance = Speed × Time.',
      'Time = Distance / Speed.',
      'Convert km/h to m/s by multiplying by 5/18.',
      'Convert m/s to km/h by multiplying by 18/5.',
      'Average speed = Total distance / Total time.',
      'For equal distances at speeds a and b, average speed = 2ab/(a+b).',
      'Relative speed in opposite directions is the sum of speeds.',
    ],
    'A car travels 120 km in 2 hours.\nSpeed = 120/2 = 60 km/h.\n\n72 km/h in m/s = 72 × 5/18 = 20 m/s.',
    [
      q('A vehicle travels 150 km in 3 hours. Find average speed.', ['30 km/h', '40 km/h', '50 km/h', '60 km/h'], 2, 'Speed = 150/3 = 50 km/h.'),
      q('Convert 36 km/h into metres per second.', ['5 m/s', '10 m/s', '15 m/s', '20 m/s'], 1, '36 × 5/18 = 10 m/s.'),
      q('How far does a vehicle travel at 60 km/h in 30 minutes?', ['15 km', '20 km', '30 km', '60 km'], 2, '30 minutes = 0.5 hour. Distance = 60 × 0.5 = 30 km.'),
    ]
  ),
  lesson(
    'averages',
    'Quantitative Aptitude',
    'Averages',
    'An average represents the central value of a group of numbers.',
    [
      'Average = Sum of values / Number of values.',
      'Sum = Average × Number of values.',
      'When a value is added, calculate the new total before finding the new average.',
      'For equally spaced values, the average of the first and last values is the middle value.',
      'Weighted average = Sum of (value × weight) / Sum of weights.',
    ],
    'Average of 10, 20 and 30 = (10 + 20 + 30)/3 = 20.',
    [
      q('Find the average of 10, 20 and 30.', ['10', '15', '20', '30'], 2, 'Total = 60. Average = 60/3 = 20.'),
      q('The average of 5 numbers is 12. Find their sum.', ['17', '50', '60', '72'], 2, 'Sum = Average × Count = 12 × 5 = 60.'),
    ]
  ),
  lesson(
    'ratio',
    'Quantitative Aptitude',
    'Ratio and Proportion',
    'Ratios compare quantities, while proportions show that two ratios are equal.',
    [
      'A ratio a:b means a/b.',
      'Multiply or divide both terms by the same non-zero number to create an equivalent ratio.',
      'If a:b = c:d, then a × d = b × c.',
      'To divide an amount in a ratio, add the ratio parts and divide the total accordingly.',
    ],
    'Divide ₹600 in the ratio 2:3.\nTotal parts = 5.\nFirst share = 2/5 × 600 = ₹240.\nSecond share = 3/5 × 600 = ₹360.',
    [
      q('Simplify the ratio 10:15.', ['1:2', '2:3', '3:4', '5:6'], 1, 'Divide both terms by 5 to get 2:3.'),
      q('Divide 100 in the ratio 2:3. What is the first share?', ['20', '30', '40', '60'], 2, 'Total parts = 5. First share = 2/5 × 100 = 40.'),
    ]
  ),

  // LOGICAL REASONING
  lesson(
    'reasoning',
    'Logical Reasoning',
    'Logical Reasoning Basics',
    'Logical reasoning tests how you identify relationships, follow rules and draw conclusions.',
    [
      'For coding-decoding, compare how each letter or number changes.',
      'For blood relations, draw a small family tree.',
      'For directions, mark North, South, East and West before tracing movement.',
      'For syllogisms, use diagrams to represent groups.',
      'For seating arrangements, write fixed positions first.',
      'Do not assume information that is not stated.',
    ],
    'A person faces North and turns right. They face East. Another right turn points South.',
    [
      q('A person faces North and turns right. Which direction are they facing?', ['West', 'East', 'South', 'North'], 1, 'A right turn from North points East.'),
      q('Bird is to Fly as Fish is to _____.', ['Run', 'Swim', 'Walk', 'Climb'], 1, 'Birds fly and fish swim.'),
      q('All roses are flowers. Some flowers fade quickly. Can we conclude all roses fade quickly?', ['Yes', 'No', 'Always', 'Only at night'], 1, 'The statement does not establish that all roses fade quickly.'),
    ]
  ),
  lesson(
    'series',
    'Logical Reasoning',
    'Number Series',
    'Number series questions ask you to identify a pattern and find a missing or next number.',
    [
      'Check the difference between consecutive numbers.',
      'If differences are constant, the series may be an arithmetic progression.',
      'If ratios are constant, check multiplication or division patterns.',
      'Check squares, cubes, prime numbers and factorials.',
      'Look at differences of differences when necessary.',
      'Check for alternating patterns in odd and even positions.',
    ],
    '2, 6, 12, 20, 30, ?\nDifferences: 4, 6, 8, 10.\nNext difference = 12.\nAnswer = 42.',
    [
      q('Find the next number: 5, 10, 15, 20, ?', ['22', '25', '30', '35'], 1, 'Each number increases by 5.'),
      q('Find the next number: 3, 6, 12, 24, ?', ['30', '36', '42', '48'], 3, 'Each term is multiplied by 2.'),
      q('Find the next number: 1, 4, 9, 16, ?', ['20', '24', '25', '36'], 2, 'These are square numbers. The next is 5² = 25.'),
    ]
  ),
  lesson(
    'coding-decoding',
    'Logical Reasoning',
    'Coding and Decoding',
    'Coding-decoding questions replace letters, numbers or words according to a pattern.',
    [
      'Write the alphabet with its position: A=1, B=2, through Z=26.',
      'Check whether letters move forward or backward by a fixed number.',
      'Look for reversed words or alternating letter shifts.',
      'Apply the same pattern to every character.',
      'Check the pattern with more than one letter before selecting an answer.',
    ],
    'If CAT becomes DBU, each letter moves forward by one position: C→D, A→B, T→U.',
    [
      q('If CAT is coded as DBU, how is DOG coded using the same rule?', ['EPH', 'EOG', 'CNE', 'FPI'], 0, 'Each letter moves forward by one: D→E, O→P, G→H.'),
      q('What is the alphabet position of M?', ['11', '12', '13', '14'], 2, 'M is the 13th letter.'),
    ]
  ),
  lesson(
    'directions',
    'Logical Reasoning',
    'Direction Sense',
    'Direction questions test your ability to track movement and orientation.',
    [
      'Remember the four main directions: North, South, East and West.',
      'A right turn from North points East; a left turn points West.',
      'Opposite directions are North/South and East/West.',
      'Draw a simple path when several turns are involved.',
      'For shortest distance, use a right triangle when movement is perpendicular.',
    ],
    'Walk 3 km North and then 4 km East.\nShortest distance = √(3² + 4²) = 5 km.',
    [
      q('A person faces East and turns left. Which direction now?', ['North', 'South', 'West', 'East'], 0, 'A left turn from East points North.'),
      q('A person walks 3 km North and 4 km East. What is the shortest distance from the start?', ['4 km', '5 km', '6 km', '7 km'], 1, 'Using Pythagoras: √(9 + 16) = 5 km.'),
    ]
  ),

  // VERBAL ABILITY
  lesson(
    'grammar',
    'Verbal Ability',
    'English Grammar',
    'Grammar helps you construct clear and correct sentences in placement assessments and interviews.',
    [
      'A noun names a person, place, thing or idea.',
      'A verb expresses an action or state.',
      'An adjective describes a noun; an adverb modifies a verb, adjective or another adverb.',
      'Subject and verb should agree in number.',
      'Use consistent verb tenses when describing events.',
      'Articles a, an and the are used before nouns according to context.',
    ],
    'Incorrect: She go to college every day.\nCorrect: She goes to college every day.\n\nThe singular subject “She” takes “goes”.',
    [
      q('Choose the correct sentence.', ['He go to school.', 'He goes to school.', 'He going school.', 'He gone school.'], 1, 'A singular subject takes “goes” in the simple present tense.'),
      q('Which word is an adjective in “She has a beautiful bag”?', ['She', 'has', 'beautiful', 'bag'], 2, 'Beautiful describes the noun bag.'),
    ]
  ),
  lesson(
    'vocabulary',
    'Verbal Ability',
    'Vocabulary and Word Usage',
    'Vocabulary preparation improves comprehension, sentence completion and communication.',
    [
      'Learn common synonyms and antonyms.',
      'Understand words through context rather than memorizing isolated meanings.',
      'Learn common prefixes and suffixes.',
      'Practise commonly confused words such as their/there and affect/effect.',
      'Read regularly to understand how words are used in sentences.',
    ],
    'Synonym of “rapid” = fast.\nAntonym of “ancient” = modern.',
    [
      q('Choose the synonym of “rapid”.', ['Slow', 'Fast', 'Weak', 'Late'], 1, 'Rapid means fast or quick.'),
      q('Choose the antonym of “ancient”.', ['Old', 'Historic', 'Modern', 'Past'], 2, 'Modern is the opposite of ancient.'),
    ]
  ),
  lesson(
    'comprehension',
    'Verbal Ability',
    'Reading Comprehension',
    'Reading comprehension tests how well you understand a passage and identify information.',
    [
      'Read the passage carefully before answering.',
      'Identify the main idea and the author’s purpose.',
      'Separate facts stated in the passage from assumptions.',
      'Use context to understand unfamiliar words.',
      'For inference questions, choose only conclusions supported by the passage.',
    ],
    'If a passage says a company introduced flexible hours to improve employee satisfaction, the main purpose is to explain the reason for the policy.',
    [
      q('What should you do when answering a passage-based question?', ['Guess from the title', 'Use information in the passage', 'Ignore the passage', 'Choose the longest option'], 1, 'Answers should be supported by the passage.'),
      q('What is an inference?', ['A copied sentence', 'A conclusion supported by clues', 'A random guess', 'A spelling rule'], 1, 'An inference is a conclusion drawn from available information.'),
    ]
  ),

  // PROGRAMMING AND CODING
  lesson(
    'python',
    'Programming & Coding',
    'Python Programming Basics',
    'Python is a high-level programming language used in software development, automation and data analysis.',
    [
      'Variables store values. Example: score = 90.',
      'Common data types include int, float, str and bool.',
      'A list is ordered and mutable. A tuple is ordered and immutable.',
      'A dictionary stores key-value pairs.',
      'Use if, elif and else for conditional execution.',
      'A for loop iterates over a sequence; a while loop repeats while a condition is true.',
      'Define a function with def.',
      'Indentation defines Python code blocks.',
      'Use try and except to handle expected runtime errors.',
      'Python uses zero-based indexing.',
    ],
    'first = 10\nsecond = 20\nresult = first + second\nprint(result)\nOutput: 30\n\nFunction:\ndef greet(name):\n    return "Hello " + name',
    [
      q('Which keyword defines a function in Python?', ['function', 'define', 'def', 'fun'], 2, 'Python uses def to define a function.'),
      q('Which data type stores key-value pairs?', ['List', 'Tuple', 'Dictionary', 'Set'], 2, 'A dictionary stores key-value pairs.'),
      q('What is len("career")?', ['5', '6', '7', '8'], 1, 'The word career has six characters.'),
    ]
  ),
  lesson(
    'programming-fundamentals',
    'Programming & Coding',
    'Programming Fundamentals',
    'Programming fundamentals help you understand how software instructions are written and executed.',
    [
      'An algorithm is a sequence of steps to solve a problem.',
      'A variable stores a value that can be used by a program.',
      'A condition controls which statements execute.',
      'Loops repeat instructions.',
      'Functions divide a program into reusable blocks.',
      'Debugging is the process of finding and fixing errors.',
      'An array stores multiple values in an indexed structure.',
    ],
    'To find the larger of two numbers:\n1. Read A and B.\n2. If A > B, print A.\n3. Otherwise, print B.',
    [
      q('What is an algorithm?', ['A computer screen', 'A sequence of steps to solve a problem', 'A programming error', 'A database'], 1, 'An algorithm is a step-by-step method for solving a problem.'),
      q('What is debugging?', ['Writing a title', 'Finding and fixing errors', 'Deleting a program', 'Installing an app'], 1, 'Debugging identifies and fixes errors in code.'),
    ]
  ),
  lesson(
    'dsa',
    'Programming & Coding',
    'Data Structures and Algorithms',
    'Data structures organize information, while algorithms describe operations performed on that information.',
    [
      'An array stores elements in indexed positions.',
      'A linked list stores elements as connected nodes.',
      'A stack follows Last In, First Out (LIFO).',
      'A queue follows First In, First Out (FIFO).',
      'A tree represents hierarchical relationships.',
      'Searching finds an item; sorting arranges items in order.',
      'Time complexity describes how an algorithm’s running time grows with input size.',
      'O(1) is constant time; O(n) is linear time; O(n²) is quadratic time.',
    ],
    'A stack example: Push A, then B, then C. The first item removed is C because a stack follows LIFO.',
    [
      q('Which data structure follows LIFO?', ['Queue', 'Stack', 'Tree', 'Graph'], 1, 'A stack follows Last In, First Out.'),
      q('Which complexity represents linear growth?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 2, 'O(n) grows linearly with the input size.'),
    ]
  ),

  // TECHNICAL INTERVIEW
  lesson(
    'oop',
    'Technical Interview',
    'Object-Oriented Programming',
    'Object-Oriented Programming organizes software around classes and objects.',
    [
      'Class: a blueprint that defines data and behaviour.',
      'Object: an instance created from a class.',
      'Encapsulation: keeping data and related methods together and controlling access.',
      'Inheritance: creating a class that reuses or extends another class.',
      'Polymorphism: allowing the same interface to behave differently.',
      'Abstraction: exposing essential operations while hiding implementation details.',
      'A constructor initializes a new object.',
      'Composition builds complex objects by combining simpler objects.',
    ],
    'In Python:\nclass Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student("Ravi")\n\nStudent is the class. student1 is an object.',
    [
      q('What is an instance of a class called?', ['Variable', 'Object', 'Loop', 'Function'], 1, 'An object is an instance of a class.'),
      q('Which OOP concept allows a class to reuse another class?', ['Inheritance', 'Compilation', 'Iteration', 'Sorting'], 0, 'Inheritance allows a class to derive or reuse features from another class.'),
      q('Which concept hides implementation details?', ['Abstraction', 'Iteration', 'Indexing', 'Recursion'], 0, 'Abstraction exposes essential features while hiding implementation details.'),
    ]
  ),
  lesson(
    'dbms',
    'Technical Interview',
    'DBMS and SQL',
    'A Database Management System helps store, organize, retrieve and manage data.',
    [
      'A relational database stores data in tables made of rows and columns.',
      'A primary key uniquely identifies each row.',
      'A foreign key references a key in another table.',
      'SELECT retrieves data; INSERT adds rows; UPDATE modifies rows; DELETE removes rows.',
      'WHERE filters rows according to a condition.',
      'ORDER BY sorts query results.',
      'GROUP BY groups rows for aggregate calculations.',
      'COUNT, SUM, AVG, MIN and MAX are aggregate functions.',
      'A JOIN combines related rows from multiple tables.',
      'Normalization helps reduce unnecessary duplication.',
    ],
    'SELECT name, age\nFROM students\nWHERE age > 18\nORDER BY name;\n\nThis retrieves names and ages of students older than 18.',
    [
      q('Which SQL command retrieves data?', ['INSERT', 'UPDATE', 'SELECT', 'DELETE'], 2, 'SELECT retrieves data from a database table.'),
      q('Which key uniquely identifies each row?', ['Foreign key', 'Primary key', 'Duplicate key', 'Search key'], 1, 'A primary key uniquely identifies a row.'),
      q('Which SQL clause filters rows?', ['ORDER BY', 'GROUP BY', 'WHERE', 'JOIN'], 2, 'WHERE applies conditions to filter rows.'),
    ]
  ),
  lesson(
    'operating-systems',
    'Technical Interview',
    'Operating Systems',
    'An operating system manages computer hardware and provides services for applications.',
    [
      'A process is a program in execution.',
      'A thread is a unit of execution within a process.',
      'The scheduler decides which process or thread gets CPU time.',
      'Deadlock occurs when processes wait indefinitely for resources held by one another.',
      'Memory management controls how memory is allocated and used.',
      'Virtual memory uses secondary storage to extend the available memory space.',
      'Examples of operating systems include Windows, Linux, macOS and Android.',
    ],
    'A browser running on your computer is a process. It may use multiple threads to handle tasks such as rendering and network operations.',
    [
      q('What is a process?', ['A program in execution', 'A keyboard', 'A database table', 'A file extension'], 0, 'A process is a program that is currently executing.'),
      q('What is deadlock?', ['Fast execution', 'Indefinite waiting for resources', 'A type of memory', 'A programming language'], 1, 'Deadlock can occur when processes wait for resources held by one another.'),
    ]
  ),
  lesson(
    'networks',
    'Technical Interview',
    'Computer Networks',
    'Computer networks connect devices so that they can exchange information and share resources.',
    [
      'An IP address identifies a device on a network.',
      'A router forwards data between networks.',
      'DNS translates domain names into IP addresses.',
      'HTTP is used for web communication; HTTPS adds encryption through TLS.',
      'TCP provides reliable, ordered delivery of data.',
      'UDP is connectionless and does not guarantee delivery.',
      'A LAN covers a limited local area; a WAN covers a larger geographical area.',
    ],
    'When you enter a website name, DNS helps find its IP address. Your device can then connect to the website server.',
    [
      q('What does DNS do?', ['Encrypts files', 'Translates domain names to IP addresses', 'Creates passwords', 'Stores images'], 1, 'DNS resolves domain names to IP addresses.'),
      q('Which protocol provides reliable, ordered delivery?', ['UDP', 'TCP', 'DNS', 'HTML'], 1, 'TCP provides reliable and ordered delivery.'),
    ]
  ),

  // COMMUNICATION AND HR
  lesson(
    'hrintro',
    'Communication & HR',
    'Tell Me About Yourself',
    'This is a common opening interview question. Your answer should be clear, confident and relevant to the role.',
    [
      'Start with your current education or professional background.',
      'Mention two or three relevant skills.',
      'Briefly describe a project, internship or practical experience.',
      'Explain what kind of opportunity you are looking for.',
      'Keep the answer focused, usually around one to two minutes.',
      'Use a natural speaking style instead of memorizing a paragraph.',
      'Connect your experience to the role when possible.',
    ],
    'Sample structure:\n"Hello, I am [Name]. I am pursuing [Degree] at [College]. I am interested in [Area] and have been developing skills in [Skills]. I recently worked on [Project], where I learned [Learning]. I am looking for an opportunity to apply my knowledge and contribute to the team."\n\nReplace every bracket with true information about yourself.',
    [
      q('What should you include in your introduction?', ['Only hobbies', 'Relevant education, skills and experience', 'Unrelated personal details', 'Only family information'], 1, 'A strong introduction focuses on relevant education, skills, experience and career interests.'),
      q('How long should a typical fresher introduction be?', ['10 minutes', 'Around 1–2 minutes', '30 minutes', 'No preparation'], 1, 'A focused introduction of about one to two minutes is usually suitable.'),
    ]
  ),
  lesson(
    'hrstrength',
    'Communication & HR',
    'Strengths and Weaknesses',
    'Interviewers ask about strengths and weaknesses to understand your self-awareness and willingness to improve.',
    [
      'Choose strengths that are relevant to the job.',
      'Support each strength with a real example.',
      'Choose a genuine weakness that you are actively improving.',
      'Explain the practical steps you are taking to improve.',
      'Avoid saying you have no weaknesses.',
      'Be honest, concise and positive.',
    ],
    'Strength: "One of my strengths is problem-solving. During a college project, I helped my team identify an issue and divide it into smaller tasks."\n\nWeakness: "I used to feel nervous speaking in front of groups. I am improving by volunteering for presentations and practising regularly."',
    [
      q('What is the best way to explain a weakness?', ['Say you have no weaknesses', 'Blame others', 'Mention a genuine weakness and how you are improving', 'Avoid answering'], 2, 'A good answer shows self-awareness and practical steps to improve.'),
      q('How should you support a strength?', ['Give a real example', 'Repeat the same adjective', 'Compare yourself negatively', 'Make an unsupported claim'], 0, 'A real example makes your strength credible and specific.'),
    ]
  ),
  lesson(
    'communication',
    'Communication & HR',
    'Professional Communication',
    'Professional communication helps you express ideas clearly and work effectively with others.',
    [
      'Listen carefully before responding.',
      'Speak clearly and organize your thoughts.',
      'Use polite and professional language.',
      'Keep answers relevant and avoid unnecessary details.',
      'Ask questions when instructions are unclear.',
      'Adapt your communication to the audience and situation.',
      'Practise explaining technical ideas in simple language.',
    ],
    'Instead of saying "I did not understand anything", try: "Could you please explain that part again? I want to make sure I understand it correctly."',
    [
      q('What is active listening?', ['Interrupting frequently', 'Listening carefully and responding thoughtfully', 'Ignoring questions', 'Speaking continuously'], 1, 'Active listening means paying attention and responding appropriately.'),
      q('How should you ask for clarification?', ['Politely and specifically', 'By blaming the speaker', 'By changing the subject', 'By remaining silent'], 0, 'A polite, specific question helps resolve confusion.'),
    ]
  ),
  lesson(
    'teamwork',
    'Communication & HR',
    'Teamwork and Behavioural Interviews',
    'Behavioural interviews ask about how you acted in real situations.',
    [
      'Use the STAR method: Situation, Task, Action and Result.',
      'Explain your own contribution clearly.',
      'Describe disagreements respectfully.',
      'Show how you supported team members.',
      'Use real examples from college, projects, volunteering or work.',
      'Explain what you learned from the experience.',
    ],
    'STAR example:\nSituation: Our project deadline was approaching.\nTask: I was responsible for testing.\nAction: I created a checklist and coordinated fixes with teammates.\nResult: We completed testing before submission.',
    [
      q('What does STAR stand for?', ['Situation, Task, Action, Result', 'Skill, Time, Aim, Review', 'Study, Test, Answer, Repeat', 'Start, Think, Act, Read'], 0, 'STAR stands for Situation, Task, Action and Result.'),
      q('What should you focus on in a teamwork example?', ['Only what others did', 'Your contribution and the outcome', 'Blaming teammates', 'Unrelated details'], 1, 'Explain your contribution and the result clearly.'),
    ]
  ),
];

const companies = [
  {
    name: 'TCS',
    description: 'Prepare quantitative aptitude, verbal ability, reasoning, coding fundamentals and technical interviews.',
  },
  {
    name: 'Infosys',
    description: 'Practise logical reasoning, quantitative aptitude, programming, problem-solving and communication.',
  },
  {
    name: 'Wipro',
    description: 'Strengthen aptitude, coding fundamentals, communication and technical concepts.',
  },
  {
    name: 'Accenture',
    description: 'Prepare assessment-style questions, communication, logical reasoning and technical fundamentals.',
  },
  {
    name: 'Cognizant',
    description: 'Practise aptitude, programming basics, SQL, technical interviews and verbal ability.',
  },
  {
    name: 'Capgemini',
    description: 'Revise logical reasoning, quantitative aptitude, coding and communication.',
  },
  {
    name: 'HCL',
    description: 'Focus on programming fundamentals, technical concepts, aptitude and interview preparation.',
  },
  {
    name: 'Tech Mahindra',
    description: 'Practise aptitude, reasoning, communication, coding and technical interview questions.',
  },
];

const resources = [
  { name: 'IndiaBix', detail: 'Aptitude, logical reasoning and verbal ability practice.', url: 'https://www.indiabix.com/' },
  { name: 'GeeksforGeeks', detail: 'Programming, data structures, algorithms and interview preparation.', url: 'https://www.geeksforgeeks.org/' },
  { name: 'freeCodeCamp', detail: 'Free programming lessons and hands-on coding curriculum.', url: 'https://www.freecodecamp.org/' },
  { name: 'HackerRank', detail: 'Coding, SQL and problem-solving practice challenges.', url: 'https://www.hackerrank.com/' },
  { name: 'NPTEL', detail: 'Courses from IITs and IISc. Certification exams may have a fee.', url: 'https://nptel.ac.in/' },
  { name: 'MDN Web Docs', detail: 'HTML, CSS and JavaScript learning resources.', url: 'https://developer.mozilla.org/' },
];

export default function PlacementPreparationScreen() {
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const [completed, setCompleted] = useState<string[]>([]);
  const [results, setResults] = useState<MockResult[]>([]);
  const [loading, setLoading] = useState(true);

  const [testCategory, setTestCategory] = useState<string | null>(null);
  const [testQuestions, setTestQuestions] = useState<Question[]>([]);
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [testSubmitted, setTestSubmitted] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedProgress = await AsyncStorage.getItem(PROGRESS_KEY);
        const savedResults = await AsyncStorage.getItem(RESULTS_KEY);

        if (savedProgress) {
          const parsed = JSON.parse(savedProgress);
          if (Array.isArray(parsed)) {
            setCompleted(parsed.filter((id: string) =>
              lessons.some((item) => item.id === id)
            ));
          }
        }

        if (savedResults) {
          const parsedResults = JSON.parse(savedResults);
          if (Array.isArray(parsedResults)) setResults(parsedResults);
        }
      } catch (error) {
        console.log('Could not load placement data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const progress = Math.round((completed.length / lessons.length) * 100);

  const visibleLessons = selectedCategory === 'All'
    ? lessons
    : lessons.filter((item) => item.category === selectedCategory);

  const currentQuestion = selectedLesson?.questions[questionIndex];

  const openLesson = (item: Lesson) => {
    setSelectedLesson(item);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setShowAnswer(false);
  };

  const closeLesson = () => {
    setSelectedLesson(null);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setShowAnswer(false);
  };

  const toggleComplete = async (id: string) => {
    const updated = completed.includes(id)
      ? completed.filter((item) => item !== id)
      : [...completed, id];

    setCompleted(updated);

    try {
      await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(updated));
    } catch (error) {
      console.log('Could not save progress:', error);
    }
  };

  const nextLessonQuestion = () => {
    if (!selectedLesson) return;

    if (questionIndex < selectedLesson.questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
      setSelectedAnswer(null);
      setShowAnswer(false);
    } else {
      closeLesson();
    }
  };

  const categoryProgress = (category: string) => {
    const items = lessons.filter((item) => item.category === category);
    const done = items.filter((item) => completed.includes(item.id)).length;

    return {
      total: items.length,
      done,
      percentage: items.length ? Math.round(done / items.length * 100) : 0,
      unlocked: items.length > 0 && done === items.length,
    };
  };

  const startMockTest = (category: string) => {
    const selectedLessons = category === 'Final Placement Test'
      ? lessons
      : lessons.filter((item) => item.category === category);

    const questions = selectedLessons.flatMap((item) => item.questions);

    setTestCategory(category);
    setTestQuestions(questions);
    setTestAnswers({});
    setTestSubmitted(false);
    setSelectedLesson(null);
  };

  const submitMockTest = async () => {
    if (!testCategory || testQuestions.length === 0) return;

    const score = testQuestions.reduce((total, question, index) => {
      return total + (testAnswers[index] === question.answer ? 1 : 0);
    }, 0);

    const result: MockResult = {
      category: testCategory,
      score,
      total: testQuestions.length,
      date: new Date().toLocaleDateString(),
    };

    const updated = [result, ...results];
    setResults(updated);
    setTestSubmitted(true);

    try {
      await AsyncStorage.setItem(RESULTS_KEY, JSON.stringify(updated));
    } catch (error) {
      console.log('Could not save mock test result:', error);
    }
  };

  const closeMockTest = () => {
    setTestCategory(null);
    setTestQuestions([]);
    setTestAnswers({});
    setTestSubmitted(false);
  };

  const finalUnlocked = completed.length === lessons.length;

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4338CA" />
        <Text style={styles.loadingText}>Loading placement preparation...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Pressable
            onPress={() => {
              if (router.canGoBack()) router.back();
              else router.replace('/');
            }}
            style={styles.backButton}
          >
            <Text style={styles.backText}>← Back</Text>
          </Pressable>
          <Text style={styles.logo}>MY CAREER</Text>
          <Text style={styles.title}>Placement Preparation</Text>
          <Text style={styles.subtitle}>
            Learn important placement topics, practise questions and prepare for company assessments and interviews.
          </Text>
        </View>

        {!selectedLesson && !testCategory && (
          <>
            <View style={styles.progressCard}>
              <Text style={styles.progressTitle}>YOUR OVERALL PREPARATION</Text>
              <Text style={styles.progressNumber}>{progress}%</Text>
              <View style={styles.progressBackground}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.progressText}>
                {completed.length} of {lessons.length} topics completed
              </Text>
            </View>

            <View style={styles.content}>
              <Text style={styles.sectionTitle}>Preparation Categories</Text>
              <Text style={styles.sectionSubtitle}>
                Select a category to study its topics. Complete every topic to unlock its mock test.
              </Text>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                {['All', ...categories, 'Company Preparation'].map((category) => (
                  <Pressable
                    key={category}
                    onPress={() => setSelectedCategory(category)}
                    style={[
                      styles.categoryButton,
                      selectedCategory === category && styles.categoryButtonActive,
                    ]}
                  >
                    <Text style={[
                      styles.categoryText,
                      selectedCategory === category && styles.categoryTextActive,
                    ]}>
                      {category}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>

              {selectedCategory === 'Company Preparation' ? (
                <>
                  <Text style={styles.sectionTitle}>Company Preparation</Text>
                  <Text style={styles.sectionSubtitle}>
                    Review the main areas to prepare for these company placement processes. Actual selection patterns may vary by role and recruitment cycle.
                  </Text>

                  {companies.map((company) => (
                    <View key={company.name} style={styles.companyCard}>
                      <Text style={styles.companyName}>{company.name}</Text>
                      <Text style={styles.companyDescription}>{company.description}</Text>
                    </View>
                  ))}
                </>
              ) : (
                <>
                  {selectedCategory === 'All' && (
                    <View style={styles.categoryOverview}>
                      <Text style={styles.overviewTitle}>Your learning roadmap</Text>
                      {categories.map((category) => {
                        const data = categoryProgress(category);

                        return (
                          <View key={category} style={styles.categoryProgressItem}>
                            <View style={styles.categoryProgressTop}>
                              <Text style={styles.categoryProgressName}>{category}</Text>
                              <Text style={styles.categoryProgressCount}>
                                {data.done}/{data.total}
                              </Text>
                            </View>
                            <View style={styles.smallProgressBackground}>
                              <View style={[
                                styles.smallProgressFill,
                                { width: `${data.percentage}%` },
                              ]} />
                            </View>
                            <Text style={styles.categoryProgressStatus}>
                              {data.unlocked ? '✓ Mock test unlocked' : 'Complete all topics to unlock mock test'}
                            </Text>
                          </View>
                        );
                      })}
                    </View>
                  )}

                  {selectedCategory !== 'All' && (
                    <View style={styles.categoryOverview}>
                      <Text style={styles.overviewTitle}>{selectedCategory}</Text>
                      <Text style={styles.sectionSubtitle}>
                        {categoryProgress(selectedCategory).done} of {categoryProgress(selectedCategory).total} topics completed
                      </Text>
                      <View style={styles.smallProgressBackground}>
                        <View style={[
                          styles.smallProgressFill,
                          { width: `${categoryProgress(selectedCategory).percentage}%` },
                        ]} />
                      </View>

                      {categoryProgress(selectedCategory).unlocked ? (
                        <Pressable
                          style={styles.mockButton}
                          onPress={() => startMockTest(selectedCategory)}
                        >
                          <Text style={styles.mockButtonText}>Start Category Mock Test →</Text>
                        </Pressable>
                      ) : (
                        <Text style={styles.lockedText}>
                          🔒 Complete all topics in this category to unlock its mock test.
                        </Text>
                      )}
                    </View>
                  )}

                  {visibleLessons.map((item) => {
                    const done = completed.includes(item.id);

                    return (
                      <Pressable
                        key={item.id}
                        style={styles.lessonCard}
                        onPress={() => openLesson(item)}
                      >
                        <View style={styles.lessonTop}>
                          <View style={styles.lessonInfo}>
                            <Text style={styles.lessonCategory}>{item.category.toUpperCase()}</Text>
                            <Text style={styles.lessonTitle}>{item.title}</Text>
                            <Text style={styles.lessonDuration}>{item.duration} • Study notes and practice</Text>
                          </View>
                          <View style={[styles.lessonStatus, done && styles.lessonStatusDone]}>
                            <Text style={styles.lessonStatusText}>{done ? '✓' : '→'}</Text>
                          </View>
                        </View>
                        <Text style={styles.lessonAction}>
                          {done ? 'Completed • Review topic' : 'Open topic and start learning →'}
                        </Text>
                      </Pressable>
                    );
                  })}
                </>
              )}

              <View style={styles.finalTestCard}>
                <Text style={styles.finalTestTitle}>Final Placement Mock Test</Text>
                <Text style={styles.finalTestDescription}>
                  A combined test covering all placement preparation categories.
                </Text>

                {finalUnlocked ? (
                  <Pressable
                    style={styles.mockButton}
                    onPress={() => startMockTest('Final Placement Test')}
                  >
                    <Text style={styles.mockButtonText}>Start Final Placement Test →</Text>
                  </Pressable>
                ) : (
                  <Text style={styles.lockedText}>
                    🔒 Complete all {lessons.length} topics to unlock the final test.
                  </Text>
                )}
              </View>

              <Text style={styles.sectionTitle}>External Learning Resources</Text>
              <Text style={styles.sectionSubtitle}>
                Use these websites for additional lessons and practice.
              </Text>

              {resources.map((resource) => (
                <Pressable
                  key={resource.name}
                  style={styles.resourceCard}
                  onPress={() => Linking.openURL(resource.url)}
                >
                  <View style={styles.resourceInfo}>
                    <Text style={styles.resourceName}>{resource.name}</Text>
                    <Text style={styles.resourceDescription}>{resource.detail}</Text>
                  </View>
                  <Text style={styles.resourceArrow}>↗</Text>
                </Pressable>
              ))}

              <Text style={styles.sectionTitle}>Mock Test History</Text>
              {results.length === 0 ? (
                <Text style={styles.emptyText}>Your completed mock test scores will appear here.</Text>
              ) : (
                results.slice(0, 10).map((result, index) => (
                  <View key={`${result.date}-${index}`} style={styles.resultCard}>
                    <Text style={styles.resultTitle}>{result.category}</Text>
                    <Text style={styles.resultScore}>
                      Score: {result.score}/{result.total} ({Math.round(result.score / result.total * 100)}%)
                    </Text>
                    <Text style={styles.resultDate}>{result.date}</Text>
                  </View>
                ))
              )}
            </View>
          </>
        )}

        {selectedLesson && (
          <View style={styles.lessonContent}>
            <Pressable onPress={closeLesson}>
              <Text style={styles.backText}>← Back to Topics</Text>
            </Pressable>

            <Text style={styles.lessonCategory}>{selectedLesson.category.toUpperCase()}</Text>
            <Text style={styles.title}>{selectedLesson.title}</Text>
            <Text style={styles.sectionSubtitle}>{selectedLesson.introduction}</Text>

            <View style={styles.materialCard}>
              <Text style={styles.materialHeading}>Study Notes</Text>
              {selectedLesson.notes.map((note, index) => (
                <View key={index} style={styles.noteRow}>
                  <Text style={styles.noteNumber}>{index + 1}</Text>
                  <Text style={styles.materialText}>{note}</Text>
                </View>
              ))}
            </View>

            <View style={styles.exampleCard}>
              <Text style={styles.exampleHeading}>Solved Example</Text>
              <Text style={styles.exampleText}>{selectedLesson.example}</Text>
            </View>

            <View style={styles.quizCard}>
              <Text style={styles.quizHeading}>Topic Practice Questions</Text>
              <Text style={styles.sectionSubtitle}>
                Question {questionIndex + 1} of {selectedLesson.questions.length}
              </Text>

              <View style={styles.questionProgressBackground}>
                <View style={[
                  styles.questionProgressFill,
                  { width: `${((questionIndex + 1) / selectedLesson.questions.length) * 100}%` },
                ]} />
              </View>

              <Text style={styles.quizQuestion}>{currentQuestion?.question}</Text>

              {currentQuestion?.options.map((option, index) => {
                const correct = index === currentQuestion.answer;
                const selected = selectedAnswer === index;

                let optionStyle = styles.optionButton;
                if (showAnswer && correct) optionStyle = styles.correctOption;
                else if (showAnswer && selected && !correct) optionStyle = styles.wrongOption;
                else if (selected) optionStyle = styles.selectedOption;

                return (
                  <Pressable
                    key={index}
                    style={optionStyle}
                    disabled={showAnswer}
                    onPress={() => setSelectedAnswer(index)}
                  >
                    <Text style={styles.optionText}>
                      {String.fromCharCode(65 + index)}. {option}
                    </Text>
                  </Pressable>
                );
              })}

              {!showAnswer ? (
                <Pressable
                  style={[styles.checkButton, selectedAnswer === null && styles.disabledButton]}
                  disabled={selectedAnswer === null}
                  onPress={() => setShowAnswer(true)}
                >
                  <Text style={styles.checkButtonText}>Check Answer</Text>
                </Pressable>
              ) : (
                <View style={styles.explanationBox}>
                  <Text style={styles.explanationTitle}>
                    {selectedAnswer === currentQuestion?.answer ? '✓ Correct Answer!' : 'Not quite. Review the explanation.'}
                  </Text>
                  <Text style={styles.explanationText}>
                    Correct answer: {currentQuestion?.options[currentQuestion.answer]}
                  </Text>
                  <Text style={styles.explanationText}>{currentQuestion?.explanation}</Text>
                  <Pressable style={styles.nextQuestionButton} onPress={nextLessonQuestion}>
                    <Text style={styles.nextQuestionButtonText}>
                      {questionIndex < selectedLesson.questions.length - 1 ? 'Next Question →' : 'Finish Practice ✓'}
                    </Text>
                  </Pressable>
                </View>
              )}
            </View>

            <Pressable
              style={[
                styles.completeButton,
                completed.includes(selectedLesson.id) && styles.completedButton,
              ]}
              onPress={() => toggleComplete(selectedLesson.id)}
            >
              <Text style={styles.completeButtonText}>
                {completed.includes(selectedLesson.id)
                  ? '✓ Completed — Tap to Mark Incomplete'
                  : '✓ Mark Topic as Completed'}
              </Text>
            </Pressable>

            <Pressable style={styles.backToLessons} onPress={closeLesson}>
              <Text style={styles.backToLessonsText}>← Back to All Topics</Text>
            </Pressable>
          </View>
        )}

        {testCategory && (
          <View style={styles.lessonContent}>
            <Pressable onPress={closeMockTest}>
              <Text style={styles.backText}>← Back to Preparation</Text>
            </Pressable>

            <Text style={styles.title}>{testCategory}</Text>
            <Text style={styles.sectionSubtitle}>
              Answer all questions and submit your test to see your score and explanations.
            </Text>

            {testSubmitted ? (
              <>
                <View style={styles.resultSummary}>
                  <Text style={styles.resultSummaryTitle}>Test Completed!</Text>
                  <Text style={styles.resultSummaryScore}>
                    {testQuestions.reduce((total, question, index) =>
                      total + (testAnswers[index] === question.answer ? 1 : 0), 0
                    )} / {testQuestions.length}
                  </Text>
                  <Text style={styles.resultSummaryText}>
                    {Math.round(
                      testQuestions.reduce((total, question, index) =>
                        total + (testAnswers[index] === question.answer ? 1 : 0), 0
                      ) / testQuestions.length * 100
                    )}% score
                  </Text>
                </View>

                <Text style={styles.sectionTitle}>Answer Review</Text>
                {testQuestions.map((question, index) => (
                  <View key={index} style={styles.reviewCard}>
                    <Text style={styles.reviewQuestion}>
                      {index + 1}. {question.question}
                    </Text>
                    <Text style={styles.reviewAnswer}>
                      Your answer: {testAnswers[index] === undefined
                        ? 'Not answered'
                        : question.options[testAnswers[index]]}
                    </Text>
                    <Text style={styles.reviewAnswer}>
                      Correct answer: {question.options[question.answer]}
                    </Text>
                    <Text style={styles.explanationText}>{question.explanation}</Text>
                  </View>
                ))}

                <Pressable style={styles.completeButton} onPress={closeMockTest}>
                  <Text style={styles.completeButtonText}>Return to Preparation</Text>
                </Pressable>
              </>
            ) : (
              <>
                <View style={styles.testInfoCard}>
                  <Text style={styles.testInfoText}>
                    Total questions: {testQuestions.length}
                  </Text>
                  <Text style={styles.testInfoText}>
                    Answered: {Object.keys(testAnswers).length} / {testQuestions.length}
                  </Text>
                </View>

                {testQuestions.map((question, index) => (
                  <View key={index} style={styles.testQuestionCard}>
                    <Text style={styles.quizQuestion}>
                      {index + 1}. {question.question}
                    </Text>

                    {question.options.map((option, optionIndex) => (
                      <Pressable
                        key={optionIndex}
                        style={[
                          styles.optionButton,
                          testAnswers[index] === optionIndex && styles.selectedOption,
                        ]}
                        onPress={() => setTestAnswers((previous) => ({
                          ...previous,
                          [index]: optionIndex,
                        }))}
                      >
                        <Text style={styles.optionText}>
                          {String.fromCharCode(65 + optionIndex)}. {option}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                ))}

                <Pressable
                  style={styles.checkButton}
                  onPress={submitMockTest}
                >
                  <Text style={styles.checkButtonText}>Submit Mock Test</Text>
                </Pressable>
              </>
            )}
          </View>
        )}

        <Text style={styles.footer}>MY CAREER • Prepare today, succeed tomorrow.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFF' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8FAFF' },
  loadingText: { marginTop: 12, color: '#64748B' },
  scrollContent: { paddingBottom: 30 },
  header: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 20 },
  backButton: { alignSelf: 'flex-start', backgroundColor: '#E5E7EB', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 9, marginBottom: 18 },
  backText: { color: '#1F2937', fontWeight: '700', fontSize: 15 },
  logo: { fontSize: 14, fontWeight: '900', color: featureThemes.placementPrep.primary, letterSpacing: 1 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#172554', marginTop: 15 },
  subtitle: { fontSize: 13, color: '#64748B', marginTop: 7, lineHeight: 20 },
  progressCard: { marginHorizontal: 20, backgroundColor: featureThemes.placementPrep.primary, padding: 20, borderRadius: 18 },
  progressTitle: { color: '#E0E7FF', fontSize: 14, fontWeight: 'bold' },
  progressNumber: { color: '#FFFFFF', fontSize: 32, fontWeight: 'bold', marginTop: 8 },
  progressBackground: { height: 9, backgroundColor: '#6366F1', borderRadius: 10, marginTop: 12, overflow: 'hidden' },
  progressFill: { height: 9, backgroundColor: '#FFFFFF', borderRadius: 10 },
  progressText: { color: '#E0E7FF', fontSize: 12, marginTop: 10 },
  content: { paddingHorizontal: 20, marginTop: 28 },
  sectionTitle: { color: '#172554', fontSize: 21, fontWeight: 'bold', marginTop: 20 },
  sectionSubtitle: { color: '#64748B', fontSize: 13, marginTop: 6, lineHeight: 20 },
  categoryScroll: { marginTop: 18, marginBottom: 15 },
  categoryButton: { paddingHorizontal: 15, paddingVertical: 10, backgroundColor: '#FFFFFF', borderRadius: 20, marginRight: 9, borderWidth: 1, borderColor: '#E2E8F0' },
  categoryButtonActive: { backgroundColor: featureThemes.placementPrep.primary, borderColor: featureThemes.placementPrep.primary },
  categoryText: { color: '#475569', fontSize: 12, fontWeight: 'bold' },
  categoryTextActive: { color: '#FFFFFF' },
  categoryOverview: { backgroundColor: featureThemes.placementPrep.soft, padding: 17, borderRadius: 15, marginBottom: 16 },
  overviewTitle: { color: '#172554', fontSize: 17, fontWeight: 'bold', marginBottom: 12 },
  categoryProgressItem: { marginTop: 12 },
  categoryProgressTop: { flexDirection: 'row', justifyContent: 'space-between' },
  categoryProgressName: { color: '#334155', fontSize: 12, fontWeight: 'bold', flex: 1 },
  categoryProgressCount: { color: featureThemes.placementPrep.primary, fontSize: 12, fontWeight: 'bold' },
  smallProgressBackground: { height: 7, backgroundColor: '#D9DDF5', borderRadius: 8, marginTop: 7, overflow: 'hidden' },
  smallProgressFill: { height: 7, backgroundColor: featureThemes.placementPrep.primary, borderRadius: 8 },
  categoryProgressStatus: { color: '#64748B', fontSize: 10, marginTop: 5 },
  lessonCard: { backgroundColor: '#FFFFFF', padding: 17, borderRadius: 16, marginBottom: 13, borderWidth: 1, borderColor: featureThemes.placementPrep.soft },
  lessonTop: { flexDirection: 'row', alignItems: 'center' },
  lessonInfo: { flex: 1 },
  lessonCategory: { color: featureThemes.placementPrep.primary, fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  lessonTitle: { color: '#172554', fontSize: 16, fontWeight: 'bold', marginTop: 6 },
  lessonDuration: { color: '#64748B', fontSize: 12, marginTop: 7 },
  lessonStatus: { width: 38, height: 38, borderRadius: 20, backgroundColor: featureThemes.placementPrep.soft, justifyContent: 'center', alignItems: 'center' },
  lessonStatusDone: { backgroundColor: '#DCFCE7' },
  lessonStatusText: { color: featureThemes.placementPrep.primary, fontWeight: 'bold', fontSize: 20 },
  lessonAction: { color: featureThemes.placementPrep.primary, fontSize: 12, fontWeight: 'bold', marginTop: 13 },
  companyCard: { backgroundColor: '#FFFFFF', padding: 18, borderRadius: 16, marginBottom: 13, borderWidth: 1, borderColor: featureThemes.placementPrep.soft },
  companyName: { color: '#172554', fontSize: 17, fontWeight: 'bold' },
  companyDescription: { color: '#475569', fontSize: 13, lineHeight: 21, marginTop: 10 },
  resourceCard: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 14, marginTop: 11, borderWidth: 1, borderColor: '#E2E8F0', flexDirection: 'row', alignItems: 'center' },
  resourceInfo: { flex: 1 },
  resourceName: { color: '#172554', fontSize: 15, fontWeight: 'bold' },
  resourceDescription: { color: '#64748B', fontSize: 12, lineHeight: 19, marginTop: 5 },
  resourceArrow: { color: featureThemes.placementPrep.primary, fontSize: 22, fontWeight: 'bold', marginLeft: 10 },
  finalTestCard: { backgroundColor: '#172554', padding: 18, borderRadius: 16, marginTop: 24, marginBottom: 20 },
  finalTestTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  finalTestDescription: { color: '#CBD5E1', fontSize: 13, lineHeight: 20, marginTop: 8 },
  mockButton: { backgroundColor: featureThemes.placementPrep.primary, padding: 14, borderRadius: 11, marginTop: 14, alignItems: 'center' },
  mockButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
  lockedText: { color: '#64748B', fontSize: 12, lineHeight: 19, marginTop: 12 },
  emptyText: { color: '#64748B', fontSize: 13, marginTop: 12 },
  resultCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14, marginTop: 10, borderWidth: 1, borderColor: '#E2E8F0' },
  resultTitle: { color: '#172554', fontWeight: 'bold', fontSize: 14 },
  resultScore: { color: '#15803D', fontWeight: 'bold', marginTop: 6 },
  resultDate: { color: '#64748B', fontSize: 11, marginTop: 5 },
  lessonContent: { paddingHorizontal: 20, paddingTop: 10 },
  materialCard: { backgroundColor: '#FFFFFF', padding: 18, borderRadius: 16, marginTop: 15, marginBottom: 15, borderWidth: 1, borderColor: featureThemes.placementPrep.soft },
  materialHeading: { color: '#172554', fontSize: 17, fontWeight: 'bold', marginBottom: 13 },
  materialText: { color: '#334155', fontSize: 14, lineHeight: 23, flex: 1 },
  noteRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 13 },
  noteNumber: { width: 25, height: 25, borderRadius: 13, backgroundColor: featureThemes.placementPrep.soft, color: featureThemes.placementPrep.primary, textAlign: 'center', textAlignVertical: 'center', fontWeight: 'bold', marginRight: 10, overflow: 'hidden' },
  exampleCard: { backgroundColor: '#EFF6FF', padding: 18, borderRadius: 16, marginBottom: 15 },
  exampleHeading: { color: '#1E40AF', fontSize: 17, fontWeight: 'bold', marginBottom: 12 },
  exampleText: { color: '#1E3A8A', fontSize: 13, lineHeight: 23 },
  quizCard: { backgroundColor: '#FFFFFF', padding: 18, borderRadius: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  quizHeading: { color: '#172554', fontSize: 17, fontWeight: 'bold' },
  questionProgressBackground: { height: 7, backgroundColor: '#E2E8F0', borderRadius: 8, marginTop: 12, overflow: 'hidden' },
  questionProgressFill: { height: 7, backgroundColor: featureThemes.placementPrep.primary, borderRadius: 8 },
  quizQuestion: { color: '#334155', fontSize: 15, fontWeight: 'bold', lineHeight: 23, marginTop: 15, marginBottom: 15 },
  optionButton: { padding: 14, borderRadius: 11, backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 10 },
  selectedOption: { padding: 14, borderRadius: 11, backgroundColor: featureThemes.placementPrep.soft, borderWidth: 1, borderColor: featureThemes.placementPrep.primary, marginBottom: 10 },
  correctOption: { padding: 14, borderRadius: 11, backgroundColor: '#DCFCE7', borderWidth: 1, borderColor: '#16A34A', marginBottom: 10 },
  wrongOption: { padding: 14, borderRadius: 11, backgroundColor: '#FEE2E2', borderWidth: 1, borderColor: '#DC2626', marginBottom: 10 },
  optionText: { color: '#334155', fontSize: 13 },
  checkButton: { backgroundColor: featureThemes.placementPrep.primary, padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 10, marginBottom: 15 },
  disabledButton: { opacity: 0.45 },
  checkButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
  explanationBox: { backgroundColor: '#F0FDF4', padding: 14, borderRadius: 12, marginTop: 10 },
  explanationTitle: { color: '#166534', fontWeight: 'bold', fontSize: 15 },
  explanationText: { color: '#166534', fontSize: 13, lineHeight: 21, marginTop: 8 },
  nextQuestionButton: { backgroundColor: featureThemes.placementPrep.primary, padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 15 },
  nextQuestionButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  completeButton: { backgroundColor: featureThemes.placementPrep.primary, padding: 16, borderRadius: 13, alignItems: 'center', marginTop: 18 },
  completedButton: { backgroundColor: '#15803D' },
  completeButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
  backToLessons: { alignItems: 'center', padding: 17 },
  backToLessonsText: { color: featureThemes.placementPrep.primary, fontWeight: 'bold' },
  testInfoCard: { backgroundColor: featureThemes.placementPrep.soft, padding: 15, borderRadius: 12, marginTop: 15 },
  testInfoText: { color: '#3730A3', fontWeight: 'bold', marginVertical: 3 },
  testQuestionCard: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 14, marginTop: 14, borderWidth: 1, borderColor: '#E2E8F0' },
  resultSummary: { backgroundColor: '#DCFCE7', padding: 22, borderRadius: 16, alignItems: 'center', marginVertical: 18 },
  resultSummaryTitle: { color: '#166534', fontSize: 18, fontWeight: 'bold' },
  resultSummaryScore: { color: '#166534', fontSize: 38, fontWeight: 'bold', marginTop: 8 },
  resultSummaryText: { color: '#166534', fontSize: 15, marginTop: 4 },
  reviewCard: { backgroundColor: '#FFFFFF', padding: 15, borderRadius: 13, marginTop: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  reviewQuestion: { color: '#172554', fontWeight: 'bold', fontSize: 14, lineHeight: 21 },
  reviewAnswer: { color: '#334155', fontSize: 13, marginTop: 8 },
  footer: { textAlign: 'center', color: '#94A3B8', fontSize: 11, marginTop: 25, marginBottom: 15 },
});