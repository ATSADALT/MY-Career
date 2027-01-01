import type { TechnicalBranchContent, TechnicalChapter, TechnicalSubject } from './types';

// CSE learning library for the MY CAREER app.
// These are general study resources; confirm course titles and elective choices with the institution.
type TopicSeed = { title: string; explanation: string; keyPoints: string[]; formulas?: string[]; practicalApplication: string };

function makeChapter(id: string, title: string, description: string, seeds: TopicSeed[]): TechnicalChapter {
  return { id, title, importance: 'High', description,
    topics: seeds.map((topic, index) => ({ id: `${id}-topic-${index + 1}`, title: topic.title, explanation: topic.explanation, keyPoints: topic.keyPoints, ...(topic.formulas ? { formulas: topic.formulas } : {}), practicalApplication: topic.practicalApplication })),
    shortQuestions: [`Define ${title.toLowerCase()}.`, `State the important principles of ${title.toLowerCase()}.`, `Mention two applications of ${title.toLowerCase()}.`],
    longQuestions: [`Explain the fundamental concepts of ${title.toLowerCase()} with suitable examples.`, `Discuss the applications, assumptions and limitations of ${title.toLowerCase()}.`],
    mcqs: [{ question: `Which approach is essential when studying ${title.toLowerCase()}?`, options: ['Understand principles and assumptions', 'Ignore complexity', 'Memorise without context', 'Skip testing'], answer: 'Understand principles and assumptions', explanation: 'Computer science requires understanding concepts, constraints and practical behaviour.' }],
  };
}

function makeSubject(id: string, name: string, semester: string, description: string, key: string): TechnicalSubject {
  const seeds = topicBank[key];
  return { id, name, semester, branch: 'cse', description, chapters: [makeChapter(`${id}-chapter-1`, seeds[0].title, description, seeds), makeChapter(`${id}-chapter-2`, seeds[1].title, description, seeds)] };
}

const topicBank: Record<string, TopicSeed[]> = {
  'math': [
    { title: 'Calculus and linear algebra', explanation: 'Mathematics provides tools for modelling, optimisation and analysis of computational systems.', keyPoints: ['Define variables and domains.', 'Choose an appropriate method.', 'Show intermediate steps.', 'Check dimensions and results.'], practicalApplication: 'Algorithm analysis, graphics and machine learning.' },
    { title: 'Mathematical modelling', explanation: 'Mathematical models represent real systems using equations and constraints.', keyPoints: ['Identify inputs and unknowns.', 'State assumptions.', 'Form equations systematically.', 'Interpret the result in context.'], practicalApplication: 'Performance modelling and engineering computation.' },
  ],
  'physics': [
    { title: 'Physical foundations of technology', explanation: 'Physics explains energy, waves, electricity and material behaviour underlying computing devices.', keyPoints: ['Identify the physical principle.', 'Use SI units consistently.', 'Relate theory to measurements.', 'State assumptions.'], practicalApplication: 'Computer hardware, sensors and communication.' },
    { title: 'Modern materials and measurement', explanation: 'Modern technology relies on material properties and accurate measurement techniques.', keyPoints: ['Compare material behaviour.', 'Understand measurement uncertainty.', 'Recognise semiconductor relevance.', 'Connect properties with applications.'], practicalApplication: 'Electronic devices and hardware testing.' },
  ],
  'english': [
    { title: 'Technical reading and writing', explanation: 'Technical writing communicates ideas, methods and results in a clear and structured form.', keyPoints: ['Use logical organisation.', 'Prefer precise terminology.', 'Support claims with evidence.', 'Proofread grammar and references.'], practicalApplication: 'Reports, documentation and research papers.' },
    { title: 'Speaking and professional communication', explanation: 'Professional communication includes presentations, interviews, teamwork and formal correspondence.', keyPoints: ['Organise ideas clearly.', 'Listen actively.', 'Adapt tone to audience.', 'Present technical concepts confidently.'], practicalApplication: 'Software teams, interviews and project demonstrations.' },
  ],
  'programming': [
    { title: 'Algorithms and programming basics', explanation: 'Programming converts a problem into a sequence of instructions using variables, decisions, loops and functions.', keyPoints: ['Identify inputs and outputs.', 'Write pseudocode first.', 'Use meaningful identifiers.', 'Test boundary cases.'], practicalApplication: 'Automation, software development and data processing.' },
    { title: 'Functions, arrays and debugging', explanation: 'Modular programming uses functions and data structures to make programs reusable and testable.', keyPoints: ['Decompose problems.', 'Select suitable data types.', 'Trace and debug logic.', 'Document assumptions.'], practicalApplication: 'Building reliable and maintainable programs.' },
  ],
  'math2': [
    { title: 'Differential equations and calculus', explanation: 'Calculus describes rates of change and accumulation in continuous systems.', keyPoints: ['Understand limits and continuity.', 'Apply differentiation and integration.', 'Use initial conditions.', 'Check solutions.'], practicalApplication: 'Modelling and numerical computation.' },
    { title: 'Probability and mathematical methods', explanation: 'Probability and mathematical methods support reasoning under uncertainty and data analysis.', keyPoints: ['Define events and variables.', 'Understand distributions.', 'Calculate expected values.', 'Interpret results carefully.'], practicalApplication: 'Statistics, machine learning and performance analysis.' },
  ],
  'chem': [
    { title: 'Materials and electrochemistry', explanation: 'Chemistry explains material properties, electrochemical cells and corrosion relevant to technology.', keyPoints: ['Understand oxidation and reduction.', 'Recognise corrosion mechanisms.', 'Compare battery types.', 'Consider material compatibility.'], practicalApplication: 'Energy storage and electronic hardware.' },
    { title: 'Polymers and environmental chemistry', explanation: 'Polymers and chemical processes influence product materials, manufacturing and environmental impact.', keyPoints: ['Compare polymer classes.', 'Understand material applications.', 'Handle chemicals safely.', 'Consider sustainability.'], practicalApplication: 'Device enclosures and responsible technology.' },
  ],
  'ds': [
    { title: 'Linear data structures', explanation: 'Data structures organise information so it can be accessed and modified efficiently.', keyPoints: ['Understand arrays and linked lists.', 'Compare stacks and queues.', 'Choose structures for operations.', 'Analyse basic costs.'], practicalApplication: 'Buffers, scheduling and application data.' },
    { title: 'Trees, graphs and hashing', explanation: 'Non-linear structures represent hierarchical and connected data and support efficient searching.', keyPoints: ['Understand tree traversals.', 'Recognise graph representations.', 'Use hashing for lookup.', 'Consider collisions and complexity.'], practicalApplication: 'Search engines, networks and databases.' },
  ],
  'graphics': [
    { title: 'Engineering drawing and visualisation', explanation: 'Engineering graphics communicates geometry through standard views, lines, scales and dimensions.', keyPoints: ['Use standard line conventions.', 'Choose suitable scales.', 'Dimension clearly.', 'Maintain accuracy.'], practicalApplication: 'Hardware layouts and technical documentation.' },
    { title: 'Projection and CAD', explanation: 'Projection methods represent three-dimensional objects; CAD tools support accurate drafting and revision.', keyPoints: ['Understand orthographic views.', 'Use layers and units.', 'Apply dimensions and constraints.', 'Review drawings.'], practicalApplication: 'Product design and computer hardware enclosures.' },
  ],
  'discrete': [
    { title: 'Logic, sets and relations', explanation: 'Discrete mathematics provides formal tools for reasoning about finite and countable structures.', keyPoints: ['Understand propositions and predicates.', 'Apply logical equivalences.', 'Work with sets and relations.', 'Use proof techniques.'], practicalApplication: 'Program correctness and database theory.' },
    { title: 'Combinatorics and graph theory', explanation: 'Counting and graph models describe arrangements, networks and relationships.', keyPoints: ['Apply counting principles.', 'Understand permutations and combinations.', 'Represent graphs and paths.', 'Recognise trees and connectivity.'], practicalApplication: 'Network routing and algorithm design.' },
  ],
  'oop': [
    { title: 'Classes and object-oriented design', explanation: 'Object-oriented programming models software using objects that combine state and behaviour.', keyPoints: ['Define classes and objects.', 'Apply encapsulation.', 'Use constructors appropriately.', 'Design clear responsibilities.'], practicalApplication: 'Reusable application and service design.' },
    { title: 'Inheritance and polymorphism', explanation: 'Inheritance and polymorphism support extensible software designs when used with clear abstraction boundaries.', keyPoints: ['Understand inheritance relationships.', 'Use method overriding.', 'Apply interfaces and abstraction.', 'Avoid unnecessary coupling.'], practicalApplication: 'Maintainable software architectures.' },
  ],
  'digital': [
    { title: 'Boolean algebra and logic gates', explanation: 'Digital logic represents information using binary values and Boolean operations.', keyPoints: ['Understand logic gates.', 'Apply Boolean identities.', 'Construct truth tables.', 'Simplify expressions.'], practicalApplication: 'Processor and controller circuits.' },
    { title: 'Combinational and sequential circuits', explanation: 'Digital circuits process binary inputs and may store state for later operations.', keyPoints: ['Analyse adders and multiplexers.', 'Understand flip-flops.', 'Design counters and registers.', 'Trace timing behaviour.'], practicalApplication: 'Digital systems and computer hardware.' },
  ],
  'coa': [
    { title: 'Processor and instruction architecture', explanation: 'Computer architecture describes how processors execute instructions using datapaths, control and registers.', keyPoints: ['Understand instruction cycles.', 'Recognise registers and ALU.', 'Compare instruction formats.', 'Relate architecture to performance.'], practicalApplication: 'Processor design and low-level programming.' },
    { title: 'Memory and input/output organisation', explanation: 'Memory hierarchy and I/O systems connect processors to storage and peripheral devices.', keyPoints: ['Compare cache and main memory.', 'Understand locality.', 'Recognise interrupts and DMA.', 'Consider memory performance.'], practicalApplication: 'Computer systems and embedded platforms.' },
  ],
  'daa': [
    { title: 'Algorithm analysis', explanation: 'Algorithm analysis estimates resource use as input size grows.', keyPoints: ['Understand time and space complexity.', 'Use asymptotic notation.', 'Analyse loops and recursion.', 'Compare worst and average cases.'], formulas: ['Big-O describes an asymptotic upper bound.'], practicalApplication: 'Choosing efficient solutions for large datasets.' },
    { title: 'Algorithm design strategies', explanation: 'Divide and conquer, greedy methods and dynamic programming solve problems using reusable design patterns.', keyPoints: ['Identify optimal substructure.', 'Recognise overlapping subproblems.', 'Prove greedy choices where applicable.', 'Evaluate complexity.'], practicalApplication: 'Optimisation, scheduling and search.' },
  ],
  'dbms': [
    { title: 'Relational data modelling', explanation: 'Database systems organise related information using schemas, tables, keys and constraints.', keyPoints: ['Identify entities and relationships.', 'Choose primary and foreign keys.', 'Understand normalisation.', 'Enforce integrity constraints.'], practicalApplication: 'Business applications and information systems.' },
    { title: 'SQL and transaction processing', explanation: 'SQL retrieves and modifies relational data, while transactions preserve consistency during concurrent operations.', keyPoints: ['Use SELECT, INSERT, UPDATE and DELETE.', 'Understand joins and grouping.', 'Recognise ACID properties.', 'Consider indexing and concurrency.'], practicalApplication: 'Reliable data-driven applications.' },
  ],
  'os': [
    { title: 'Processes and CPU scheduling', explanation: 'Operating systems manage execution by creating processes and allocating processor time.', keyPoints: ['Distinguish process and thread.', 'Understand process states.', 'Compare scheduling algorithms.', 'Recognise context switching.'], practicalApplication: 'Multitasking systems and server workloads.' },
    { title: 'Memory and file management', explanation: 'Operating systems manage memory, storage and files while protecting processes and system resources.', keyPoints: ['Understand paging and virtual memory.', 'Recognise page faults.', 'Understand file-system structure.', 'Consider access permissions.'], practicalApplication: 'Desktop, mobile and cloud systems.' },
  ],
  'java': [
    { title: 'Java language foundations', explanation: 'Java provides object-oriented language features and a managed runtime for building applications.', keyPoints: ['Understand types and variables.', 'Use control structures.', 'Define classes and methods.', 'Handle exceptions.'], practicalApplication: 'Backend services and enterprise applications.' },
    { title: 'Collections and application structure', explanation: 'Java collections and modular design support organised data processing and maintainable software.', keyPoints: ['Choose suitable collection types.', 'Use generics appropriately.', 'Understand interfaces.', 'Write unit-testable methods.'], practicalApplication: 'Application development and data handling.' },
  ],
  'cn': [
    { title: 'Network models and protocols', explanation: 'Computer networks move data between devices using layered protocols and addressing systems.', keyPoints: ['Understand layered architecture.', 'Distinguish TCP and UDP.', 'Recognise IP addressing.', 'Understand encapsulation.'], practicalApplication: 'Internet and enterprise networking.' },
    { title: 'Routing and reliable communication', explanation: 'Networks deliver packets across interconnected links using routing and mechanisms for reliable transfer.', keyPoints: ['Understand routing tables.', 'Recognise congestion control.', 'Understand error detection.', 'Consider network performance.'], practicalApplication: 'Network operations and distributed applications.' },
  ],
  'toc': [
    { title: 'Automata and formal languages', explanation: 'Theory of computation studies abstract machines and the languages they recognise.', keyPoints: ['Understand alphabets and strings.', 'Study finite automata.', 'Relate regular expressions to languages.', 'Construct state diagrams.'], practicalApplication: 'Lexical analysis and formal verification.' },
    { title: 'Grammars and computability', explanation: 'Grammars describe structured languages, while computability studies which problems can be solved algorithmically.', keyPoints: ['Understand context-free grammars.', 'Study pushdown automata.', 'Recognise Turing machines.', 'Distinguish decidable and undecidable problems.'], practicalApplication: 'Compiler design and theoretical limits of computation.' },
  ],
  'se': [
    { title: 'Requirements and software design', explanation: 'Software engineering applies disciplined processes to understand needs and design reliable software.', keyPoints: ['Gather functional requirements.', 'Identify non-functional constraints.', 'Model system structure.', 'Review design trade-offs.'], practicalApplication: 'Planning maintainable software projects.' },
    { title: 'Testing and maintenance', explanation: 'Testing checks software behaviour against requirements, while maintenance evolves systems after delivery.', keyPoints: ['Design test cases.', 'Understand unit and integration testing.', 'Track defects systematically.', 'Plan safe changes.'], practicalApplication: 'Software quality and lifecycle management.' },
  ],
  'web': [
    { title: 'Web foundations and frontend', explanation: 'Web applications use browser technologies to present interactive interfaces and communicate with services.', keyPoints: ['Understand HTML structure.', 'Use CSS for presentation.', 'Use JavaScript for behaviour.', 'Consider accessibility and responsive layouts.'], practicalApplication: 'Websites and interactive applications.' },
    { title: 'Backend services and APIs', explanation: 'Backend systems process requests, apply business rules and exchange structured data through APIs.', keyPoints: ['Understand HTTP methods.', 'Design clear API endpoints.', 'Validate inputs.', 'Handle errors and authentication.'], practicalApplication: 'Full-stack applications and integrations.' },
  ],
  'compiler': [
    { title: 'Compiler phases', explanation: 'A compiler transforms source code through lexical, syntax and semantic analysis before generating an output form.', keyPoints: ['Understand tokens and lexemes.', 'Build parse structures.', 'Check types and scope.', 'Recognise intermediate representation.'], practicalApplication: 'Programming language implementation.' },
    { title: 'Code generation and optimisation', explanation: 'Compiler backends generate target code and optimise it while preserving program meaning.', keyPoints: ['Understand symbol tables.', 'Recognise basic blocks.', 'Apply safe optimisations.', 'Consider target architecture.'], practicalApplication: 'Efficient executable software.' },
  ],
  'ai': [
    { title: 'Search and problem solving', explanation: 'Artificial intelligence uses search and reasoning methods to solve problems with defined states and goals.', keyPoints: ['Define state space.', 'Choose search strategies.', 'Understand heuristic functions.', 'Compare completeness and optimality.'], practicalApplication: 'Planning, scheduling and intelligent agents.' },
    { title: 'Knowledge representation and reasoning', explanation: 'AI systems represent facts and relationships to derive conclusions or support decisions.', keyPoints: ['Understand propositional logic.', 'Recognise predicate logic.', 'Represent rules and facts.', 'Consider uncertainty.'], practicalApplication: 'Expert systems and decision support.' },
  ],
  'ml': [
    { title: 'Learning from data', explanation: 'Machine learning builds models that identify patterns in data for prediction or decision support.', keyPoints: ['Distinguish supervised and unsupervised learning.', 'Prepare and split datasets.', 'Select suitable features.', 'Avoid data leakage.'], practicalApplication: 'Classification, forecasting and recommendation.' },
    { title: 'Model evaluation and generalisation', explanation: 'Model evaluation measures performance on unseen data and helps identify overfitting or underfitting.', keyPoints: ['Choose metrics for the task.', 'Use validation data.', 'Understand bias and variance.', 'Compare models fairly.'], practicalApplication: 'Reliable predictive applications.' },
  ],
  'cg': [
    { title: 'Graphics pipeline and transformations', explanation: 'Computer graphics converts geometric descriptions into images using transformations and rendering stages.', keyPoints: ['Understand coordinate systems.', 'Apply translation, rotation and scaling.', 'Recognise projection.', 'Understand rasterisation.'], practicalApplication: 'Visualisation, games and simulation.' },
    { title: 'Lighting, shading and display', explanation: 'Rendering methods determine how surfaces appear under lighting and how images are represented on displays.', keyPoints: ['Understand surface normals.', 'Recognise shading models.', 'Consider colour representation.', 'Understand texture mapping.'], practicalApplication: 'Interactive visual applications.' },
  ],
  'cloud': [
    { title: 'Cloud service models', explanation: 'Cloud computing provides scalable resources and services over networks.', keyPoints: ['Distinguish IaaS, PaaS and SaaS.', 'Understand virtualisation.', 'Recognise regions and availability zones.', 'Consider shared responsibility.'], practicalApplication: 'Hosting applications and scalable data services.' },
    { title: 'Deployment and cloud operations', explanation: 'Cloud applications require deployment automation, monitoring, security and cost management.', keyPoints: ['Understand containers broadly.', 'Use configuration management.', 'Monitor service health.', 'Plan backup and recovery.'], practicalApplication: 'Production application operations.' },
  ],
  'security': [
    { title: 'Security principles and threats', explanation: 'Cyber security protects confidentiality, integrity and availability against accidental and malicious threats.', keyPoints: ['Understand CIA triad.', 'Recognise common attack surfaces.', 'Apply least privilege.', 'Assess risks.'], practicalApplication: 'Secure application and infrastructure design.' },
    { title: 'Cryptography and secure systems', explanation: 'Cryptographic techniques protect data and support authentication, integrity and secure communication.', keyPoints: ['Distinguish hashing and encryption.', 'Understand symmetric and asymmetric keys.', 'Use secure protocols.', 'Manage secrets carefully.'], practicalApplication: 'Authentication, secure storage and network security.' },
  ],
  'iot': [
    { title: 'IoT architecture and devices', explanation: 'IoT systems connect sensors, actuators and embedded devices to networks and applications.', keyPoints: ['Identify device components.', 'Understand sensing and actuation.', 'Consider connectivity options.', 'Manage power constraints.'], practicalApplication: 'Smart homes, industry and environmental monitoring.' },
    { title: 'IoT data and security', explanation: 'IoT applications collect, transmit and analyse data while managing device identity and security.', keyPoints: ['Validate sensor data.', 'Protect device credentials.', 'Plan updates securely.', 'Consider privacy and reliability.'], practicalApplication: 'Connected monitoring and automation.' },
  ],
  'elective': [
    { title: 'Specialisation foundations', explanation: 'Elective subjects provide deeper study in a selected CSE area; exact content depends on the approved course.', keyPoints: ['Check the institution\'s course outline.', 'Identify prerequisite concepts.', 'Consult current technical references.', 'Connect theory to applications.'], practicalApplication: 'Technical specialisation and career development.' },
    { title: 'Applied computing case study', explanation: 'Apply selected concepts to a realistic computing problem using stated assumptions and validated methods.', keyPoints: ['Define requirements.', 'Select suitable tools.', 'Test and validate results.', 'Communicate findings.'], practicalApplication: 'Software design and professional practice.' },
  ],
  'project': [
    { title: 'Problem definition and planning', explanation: 'A project identifies a computing problem, reviews existing work and defines objectives, scope and deliverables.', keyPoints: ['Write a clear problem statement.', 'Use credible sources.', 'Identify a gap or improvement.', 'Set measurable objectives.'], practicalApplication: 'Research and software product development.' },
    { title: 'Implementation, testing and reporting', explanation: 'A project documents design decisions, implementation, test methods, results and limitations.', keyPoints: ['Explain methodology.', 'Present test evidence.', 'Discuss limitations honestly.', 'Link conclusions to objectives.'], practicalApplication: 'Engineering teamwork and technical presentation.' },
  ],
};

const subjectRows = [
  { semester: '1-1', name: 'Mathematics-I', key: 'math', description: 'Mathematical foundations for computing, modelling and engineering analysis.' },
  { semester: '1-1', name: 'Engineering Physics', key: 'physics', description: 'Physical principles relevant to computing hardware, electronics and modern technology.' },
  { semester: '1-1', name: 'Communicative English', key: 'english', description: 'Technical reading, writing, speaking and professional communication.' },
  { semester: '1-1', name: 'Programming for Problem Solving', key: 'programming', description: 'Algorithmic thinking and programming fundamentals for solving computational problems.' },
  { semester: '1-2', name: 'Mathematics-II', key: 'math2', description: 'Calculus, differential equations, probability foundations and mathematical methods.' },
  { semester: '1-2', name: 'Engineering Chemistry', key: 'chem', description: 'Chemical principles related to materials, batteries, corrosion and technology.' },
  { semester: '1-2', name: 'Data Structures', key: 'ds', description: 'Organising data for efficient storage, access and processing.' },
  { semester: '1-2', name: 'Engineering Graphics', key: 'graphics', description: 'Technical drawing, projections, dimensioning and CAD fundamentals.' },
  { semester: '2-1', name: 'Discrete Mathematics', key: 'discrete', description: 'Logic, sets, relations, combinatorics and graph theory for computer science.' },
  { semester: '2-1', name: 'Object Oriented Programming', key: 'oop', description: 'Designing software using classes, objects, abstraction, encapsulation and polymorphism.' },
  { semester: '2-1', name: 'Digital Logic Design', key: 'digital', description: 'Boolean algebra and digital circuits that form the basis of computing hardware.' },
  { semester: '2-1', name: 'Computer Organization and Architecture', key: 'coa', description: 'The structure and operation of processors, memory and input/output systems.' },
  { semester: '2-2', name: 'Design and Analysis of Algorithms', key: 'daa', description: 'Algorithm design techniques and analysis of time and space complexity.' },
  { semester: '2-2', name: 'Database Management Systems', key: 'dbms', description: 'Data modelling, relational databases, SQL and transaction processing.' },
  { semester: '2-2', name: 'Operating Systems', key: 'os', description: 'Processes, threads, memory, file systems and resource management.' },
  { semester: '2-2', name: 'Java Programming', key: 'java', description: 'Object-oriented application development using Java language features.' },
  { semester: '3-1', name: 'Computer Networks', key: 'cn', description: 'Communication protocols, network architecture, routing and reliable data transfer.' },
  { semester: '3-1', name: 'Theory of Computation', key: 'toc', description: 'Formal languages, automata, grammars and computability.' },
  { semester: '3-1', name: 'Software Engineering', key: 'se', description: 'Systematic requirements, design, development, testing and maintenance of software.' },
  { semester: '3-1', name: 'Web Technologies', key: 'web', description: 'Building web applications using browser technologies, servers and APIs.' },
  { semester: '3-2', name: 'Compiler Design', key: 'compiler', description: 'The phases and techniques used to translate source programs into executable forms.' },
  { semester: '3-2', name: 'Artificial Intelligence', key: 'ai', description: 'Search, knowledge representation, reasoning and intelligent problem-solving methods.' },
  { semester: '3-2', name: 'Machine Learning', key: 'ml', description: 'Methods that learn patterns from data for prediction and decision support.' },
  { semester: '3-2', name: 'Computer Graphics', key: 'cg', description: 'Representing, transforming and rendering visual objects using computational methods.' },
  { semester: '4-1', name: 'Cloud Computing', key: 'cloud', description: 'On-demand computing resources, virtualisation, distributed services and cloud deployment.' },
  { semester: '4-1', name: 'Cyber Security', key: 'security', description: 'Protecting systems, networks and data through risk management and security controls.' },
  { semester: '4-1', name: 'Internet of Things', key: 'iot', description: 'Connected devices, sensors, communication and data-driven applications.' },
  { semester: '4-1', name: 'Elective-I', key: 'elective', description: 'Specialised CSE elective; exact content depends on the selected course.' },
  { semester: '4-2', name: 'Project Work', key: 'project', description: 'Problem definition, design, implementation, testing and technical reporting.' },
  { semester: '4-2', name: 'Professional Elective', key: 'elective', description: 'Advanced subject selected from the institution\'s approved professional elective list.' },
  { semester: '4-2', name: 'Open Elective', key: 'elective', description: 'Interdisciplinary subject selected from the institution\'s approved open elective list.' },
] as const;

const cse: TechnicalBranchContent = {
  branchId: 'cse',
  branchName: 'Computer Science and Engineering',
  subjects: subjectRows.map((row, index) => makeSubject(`cse-${row.semester}-${index + 1}`, row.name, row.semester, row.description, row.key)),
};

export default cse;