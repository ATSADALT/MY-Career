import type { TechnicalBranchContent, TechnicalChapter, TechnicalSubject } from './types';

// ECE learning library. Subject labels follow the project's R23-style ECE subject list.
// Verify elective names and exact syllabus coverage with the student's institution.
type TopicSeed = { title: string; explanation: string; keyPoints: string[]; formulas?: string[]; practicalApplication: string };

function makeChapter(id: string, title: string, description: string, seeds: TopicSeed[]): TechnicalChapter {
  return { id, title, importance: 'High', description,
    topics: seeds.map((topic, index) => ({ id: `${id}-topic-${index + 1}`, title: topic.title, explanation: topic.explanation, keyPoints: topic.keyPoints, ...(topic.formulas ? { formulas: topic.formulas } : {}), practicalApplication: topic.practicalApplication })),
    shortQuestions: [`Define ${title.toLowerCase()}.`, `State the important principles of ${title.toLowerCase()}.`, `Mention two applications of ${title.toLowerCase()}.`],
    longQuestions: [`Explain the fundamental concepts of ${title.toLowerCase()} with suitable diagrams or examples.`, `Discuss applications, assumptions and limitations of ${title.toLowerCase()}.`],
    mcqs: [{ question: `Which approach is essential when studying ${title.toLowerCase()}?`, options: ['Understand principles and assumptions', 'Ignore units', 'Memorise without context', 'Skip practical work'], answer: 'Understand principles and assumptions', explanation: 'Engineering study requires understanding, correct units and practical interpretation.' }],
  };
}

function makeSubject(id: string, name: string, semester: string, key: string): TechnicalSubject {
  const seeds = topicBank[key];
  return { id, name, semester, branch: 'ece', description: `${name} study material for ECE students.`, chapters: [makeChapter(`${id}-chapter-1`, seeds[0].title, `${name}: foundations and core principles.`, seeds), makeChapter(`${id}-chapter-2`, seeds[1].title, `${name}: analysis and engineering applications.`, seeds)] };
}

const topicBank: Record<string, TopicSeed[]> = {
  'physics': [
    { title: 'Wave and optical foundations', explanation: 'Engineering physics explains wave behaviour, optics and material properties that support electronic and communication technologies.', keyPoints: ['Identify the physical principle involved.', 'Use SI units consistently.', 'Relate theory to measurable behaviour.', 'State assumptions clearly.'], practicalApplication: 'Optical communication, sensors and electronic materials.' },
    { title: 'Semiconductor and modern physics', explanation: 'Modern physics concepts explain charge carriers, energy bands and the behaviour of semiconductor materials.', keyPoints: ['Distinguish conductors, insulators and semiconductors.', 'Understand energy-band ideas.', 'Relate material properties to device operation.', 'Connect microscopic behaviour with applications.'], practicalApplication: 'Diodes, transistors, LEDs and photodetectors.' },
  ],
  'math': [
    { title: 'Linear algebra', explanation: 'Linear algebra studies vectors, matrices and systems of equations used to represent and solve engineering models.', keyPoints: ['Understand matrix operations.', 'Solve linear systems using suitable methods.', 'Recognise linear independence.', 'Check dimensions and numerical results.'], practicalApplication: 'Circuit equations, signal processing and system modelling.' },
    { title: 'Calculus', explanation: 'Calculus describes rates of change and accumulation in continuous engineering systems.', keyPoints: ['Understand limits and continuity.', 'Apply differentiation to rates of change.', 'Use integration for accumulated quantities.', 'Check units and boundary conditions.'], practicalApplication: 'Signal analysis, fields and engineering optimisation.' },
  ],
  'basic': [
    { title: 'Electrical and electronic fundamentals', explanation: 'Electrical and electronic engineering uses circuit elements, sources and semiconductor devices to control energy and information.', keyPoints: ['Define voltage, current and resistance.', 'Apply Ohm\'s law within its assumptions.', 'Distinguish passive and active components.', 'Follow electrical safety practices.'], formulas: ['V = IR', 'P = VI'], practicalApplication: 'Electronic products, power supplies and measurement systems.' },
    { title: 'Machines and engineering systems', explanation: 'Basic engineering systems combine electrical, mechanical and electronic components to perform useful tasks.', keyPoints: ['Recognise common machine types.', 'Understand energy conversion.', 'Identify sensors and actuators.', 'Consider efficiency and safety.'], practicalApplication: 'Automation, appliances and industrial equipment.' },
  ],
  'graphics': [
    { title: 'Engineering drawing', explanation: 'Engineering graphics communicates component geometry through standard views, lines, scales and dimensions.', keyPoints: ['Use standard line conventions.', 'Choose a suitable scale.', 'Dimension clearly.', 'Maintain drawing accuracy.'], practicalApplication: 'Component drawings and equipment layouts.' },
    { title: 'Projection and CAD', explanation: 'Projection methods represent three-dimensional objects on two-dimensional sheets; CAD tools support accurate drafting.', keyPoints: ['Understand orthographic views.', 'Use layers and drawing units.', 'Apply dimensions and constraints.', 'Review drawings before issue.'], practicalApplication: 'PCB enclosure design and electronic equipment documentation.' },
  ],
  'programming': [
    { title: 'Programming foundations', explanation: 'Programming expresses a solution as a sequence of instructions using variables, operators, decisions and loops.', keyPoints: ['Identify inputs and outputs.', 'Write an algorithm first.', 'Use meaningful names.', 'Test normal and boundary cases.'], practicalApplication: 'Embedded software and engineering computation.' },
    { title: 'Data structures and modular code', explanation: 'Functions and data structures organise information and make programs reusable and easier to test.', keyPoints: ['Break problems into functions.', 'Choose suitable data structures.', 'Trace and debug code.', 'Document assumptions.'], practicalApplication: 'Signal processing, automation and data acquisition.' },
  ],
  'workshop': [
    { title: 'Computer and laboratory tools', explanation: 'An IT workshop introduces practical computer tools, operating environments and responsible digital workflows.', keyPoints: ['Manage files and folders.', 'Use command-line basics safely.', 'Understand versioning and backups.', 'Follow lab instructions.'], practicalApplication: 'Engineering documentation and software development.' },
    { title: 'Productivity and digital safety', explanation: 'Digital productivity requires secure accounts, careful data handling and effective use of common tools.', keyPoints: ['Use strong authentication.', 'Recognise suspicious files and links.', 'Organise technical documents.', 'Respect software licences.'], practicalApplication: 'Project collaboration and technical work.' },
  ],
  'english': [
    { title: 'Technical communication', explanation: 'Technical communication presents information clearly through reports, presentations and professional discussion.', keyPoints: ['Organise content logically.', 'Use accurate terminology.', 'Support claims with evidence.', 'Proofread language and units.'], practicalApplication: 'Laboratory reports and project presentations.' },
    { title: 'Professional skills', explanation: 'Professional skills include listening, teamwork, interviews and effective workplace communication.', keyPoints: ['Listen actively.', 'Adapt tone to audience.', 'Give concise explanations.', 'Collaborate respectfully.'], practicalApplication: 'Engineering teams and career development.' },
  ],
  'chem': [
    { title: 'Electrochemistry and materials', explanation: 'Chemistry explains corrosion, electrochemical cells and material properties relevant to electronic equipment.', keyPoints: ['Understand oxidation and reduction.', 'Recognise corrosion mechanisms.', 'Compare battery types.', 'Consider material compatibility.'], practicalApplication: 'Batteries, connectors and electronic packaging.' },
    { title: 'Polymers and environmental chemistry', explanation: 'Polymers and chemical processes influence insulation, packaging, water use and environmental impact.', keyPoints: ['Compare polymer classes.', 'Understand insulation needs.', 'Recognise safe chemical handling.', 'Consider waste and sustainability.'], practicalApplication: 'Cable insulation, enclosures and manufacturing.' },
  ],
  'math2': [
    { title: 'Differential equations', explanation: 'Differential equations describe systems that change with time or position, including circuits and signals.', keyPoints: ['Identify order and initial conditions.', 'Form equations from physical laws.', 'Choose an appropriate solution method.', 'Check by substitution.'], practicalApplication: 'Transient circuit and system response.' },
    { title: 'Vector calculus', explanation: 'Vector calculus describes spatially varying scalar and vector fields.', keyPoints: ['Understand gradient, divergence and curl.', 'Use coordinate systems consistently.', 'Interpret field direction and magnitude.', 'Apply integral theorems where appropriate.'], practicalApplication: 'Electromagnetic field analysis.' },
  ],
  'network': [
    { title: 'Circuit laws and network theorems', explanation: 'Network analysis uses Kirchhoff\'s laws and equivalent circuits to calculate currents and voltages.', keyPoints: ['Apply KCL at nodes.', 'Apply KVL around loops.', 'Use source transformation carefully.', 'Check power balance.'], formulas: ['KCL: ΣI = 0', 'KVL: ΣV = 0', 'Ohm\'s law: V = IR'], practicalApplication: 'Circuit design and fault diagnosis.' },
    { title: 'AC networks and resonance', explanation: 'AC network analysis uses phasors and impedance to study sinusoidal circuits and frequency response.', keyPoints: ['Use RMS values consistently.', 'Represent R, L and C by impedance.', 'Understand resonance conditions.', 'Interpret power factor.'], formulas: ['ZL = jωL', 'ZC = 1/(jωC)'], practicalApplication: 'Filters, tuning circuits and power networks.' },
  ],
  'probability': [
    { title: 'Probability fundamentals', explanation: 'Probability quantifies uncertainty and supports analysis of random events and measurements.', keyPoints: ['Define sample space and events.', 'Apply addition and multiplication rules.', 'Understand conditional probability.', 'Distinguish independent events.'], practicalApplication: 'Communication errors and reliability estimation.' },
    { title: 'Random variables and stochastic processes', explanation: 'Random variables and stochastic processes model uncertain quantities that vary across outcomes or time.', keyPoints: ['Understand distributions and moments.', 'Calculate expectation and variance.', 'Recognise common distributions.', 'Interpret correlation and stationarity.'], practicalApplication: 'Noise modelling and communication-system performance.' },
  ],
  'human': [
    { title: 'Ethics and human values', explanation: 'Human values support responsible decisions, respect, fairness and trust in professional and social settings.', keyPoints: ['Practise honesty and accountability.', 'Respect people and differing views.', 'Consider consequences of decisions.', 'Act responsibly in teams.'], practicalApplication: 'Engineering ethics and workplace conduct.' },
    { title: 'Society and civic responsibility', explanation: 'Engineers work within communities and institutions and should understand their responsibilities to society.', keyPoints: ['Understand civic duties.', 'Respect laws and public safety.', 'Consider inclusive design.', 'Contribute constructively to society.'], practicalApplication: 'Public infrastructure and responsible technology.' },
  ],
  'signals': [
    { title: 'Signal representation', explanation: 'Signals represent information that changes with time or another independent variable.', keyPoints: ['Distinguish continuous and discrete signals.', 'Identify periodicity and symmetry.', 'Understand energy and power signals.', 'Use correct time and frequency units.'], practicalApplication: 'Audio, sensing and communication systems.' },
    { title: 'System properties and convolution', explanation: 'Systems transform input signals into outputs. Linearity, time invariance and convolution help describe system behaviour.', keyPoints: ['Test linearity and time invariance.', 'Understand impulse response.', 'Apply convolution conceptually.', 'Relate time and frequency domains.'], practicalApplication: 'Filtering, audio processing and control.' },
  ],
  'devices': [
    { title: 'PN junction and diode circuits', explanation: 'Semiconductor junctions control current flow and form the basis of diode devices.', keyPoints: ['Understand doping and depletion region.', 'Distinguish forward and reverse bias.', 'Read I-V characteristics.', 'Recognise breakdown limits.'], practicalApplication: 'Rectifiers, clippers and protection circuits.' },
    { title: 'Transistors and device applications', explanation: 'Transistors control current or voltage and operate as amplifiers or electronic switches.', keyPoints: ['Identify device terminals.', 'Understand operating regions.', 'Recognise biasing requirements.', 'Consider power dissipation.'], practicalApplication: 'Amplifiers, switching and digital interfaces.' },
  ],
  'digital': [
    { title: 'Boolean algebra and logic gates', explanation: 'Digital logic represents information using binary values and Boolean operations.', keyPoints: ['Understand basic logic gates.', 'Apply Boolean identities.', 'Construct truth tables.', 'Simplify logic expressions.'], practicalApplication: 'Combinational digital circuits.' },
    { title: 'Sequential logic and state', explanation: 'Sequential circuits store information and change state based on clock and input conditions.', keyPoints: ['Understand latches and flip-flops.', 'Design counters and registers.', 'Recognise setup and hold concepts.', 'Trace state transitions.'], practicalApplication: 'Memory, timing and digital controllers.' },
  ],
  'environment': [
    { title: 'Environment and ecosystems', explanation: 'Environmental science studies interactions among living systems, natural resources and human activity.', keyPoints: ['Understand ecosystem components.', 'Recognise pollution categories.', 'Consider resource conservation.', 'Use evidence in environmental assessment.'], practicalApplication: 'Sustainable electronics and infrastructure.' },
    { title: 'Sustainability and waste management', explanation: 'Sustainable engineering reduces environmental impacts across product design, use and end-of-life.', keyPoints: ['Understand the 3R approach.', 'Recognise e-waste hazards.', 'Consider lifecycle impacts.', 'Follow safe disposal practices.'], practicalApplication: 'E-waste management and green product design.' },
  ],
  'management': [
    { title: 'Economics and financial decisions', explanation: 'Engineering managers compare costs, benefits, resources and risks when making project and business decisions.', keyPoints: ['Understand fixed and variable costs.', 'Compare alternatives systematically.', 'Recognise time value of money.', 'State assumptions in estimates.'], practicalApplication: 'Project evaluation and engineering operations.' },
    { title: 'Management and organisational practice', explanation: 'Management coordinates people, resources and processes to achieve defined organisational objectives.', keyPoints: ['Understand planning and control.', 'Communicate roles and responsibilities.', 'Monitor performance.', 'Manage risks and changes.'], practicalApplication: 'Engineering projects and technical organisations.' },
  ],
  'control': [
    { title: 'Modelling and response', explanation: 'Control systems use mathematical models to describe dynamic behaviour and response to inputs.', keyPoints: ['Identify system input and output.', 'Develop transfer-function models.', 'Understand transient response.', 'Interpret time-domain specifications.'], formulas: ['G(s) = Output(s)/Input(s), for zero initial conditions'], practicalApplication: 'Servo systems and electronic regulation.' },
    { title: 'Feedback and stability', explanation: 'Feedback compares measured output with a reference and adjusts system action to reduce error.', keyPoints: ['Distinguish open and closed loop.', 'Understand negative feedback.', 'Recognise overshoot and settling time.', 'Assess stability with suitable criteria.'], practicalApplication: 'Automatic control and instrumentation.' },
  ],
  'em': [
    { title: 'Electromagnetic wave fundamentals', explanation: 'Electromagnetic waves consist of coupled electric and magnetic fields and transport energy through space or guided media.', keyPoints: ['Understand wave propagation.', 'Relate frequency and wavelength.', 'Recognise polarisation.', 'Use consistent field directions.'], formulas: ['c = fλ in free space'], practicalApplication: 'Wireless communication and radar.' },
    { title: 'Transmission lines and impedance matching', explanation: 'Transmission lines guide high-frequency signals, where distributed parameters and reflections become important.', keyPoints: ['Understand characteristic impedance.', 'Recognise reflection coefficient.', 'Consider standing waves.', 'Use matching to reduce reflections.'], practicalApplication: 'RF circuits, antennas and high-speed links.' },
  ],
  'circuits': [
    { title: 'Amplifier circuit analysis', explanation: 'Electronic circuit analysis studies biasing and small-signal behaviour of transistor-based circuits.', keyPoints: ['Identify DC operating point.', 'Separate DC and AC analysis.', 'Understand gain and input/output resistance.', 'Check device operating limits.'], practicalApplication: 'Audio and sensor signal amplifiers.' },
    { title: 'Frequency response and feedback', explanation: 'Frequency response describes how circuit gain and phase vary with frequency; feedback can improve performance.', keyPoints: ['Understand bandwidth.', 'Recognise poles and zeros.', 'Interpret Bode plots.', 'Consider stability and noise.'], practicalApplication: 'Filters and signal-conditioning circuits.' },
  ],
  'analogcomm': [
    { title: 'Amplitude and angle modulation', explanation: 'Analog communication conveys information by varying a carrier\'s amplitude, frequency or phase.', keyPoints: ['Understand carrier and message signals.', 'Compare AM and FM.', 'Recognise bandwidth trade-offs.', 'Understand modulation index.'], practicalApplication: 'Broadcast radio and analogue links.' },
    { title: 'Receivers, noise and performance', explanation: 'Communication receivers recover information from received signals affected by noise and interference.', keyPoints: ['Understand receiver blocks.', 'Recognise noise sources.', 'Understand selectivity and sensitivity.', 'Compare signal-to-noise ratio.'], formulas: ['SNR = signal power / noise power'], practicalApplication: 'Radio receivers and communication links.' },
  ],
  'designthinking': [
    { title: 'Problem discovery and ideation', explanation: 'Design thinking begins by understanding users and defining a meaningful problem before generating possible solutions.', keyPoints: ['Observe user needs.', 'Frame a focused problem statement.', 'Generate multiple ideas.', 'Avoid choosing a solution too early.'], practicalApplication: 'Human-centred engineering design.' },
    { title: 'Prototyping and evaluation', explanation: 'Prototypes make ideas testable and allow teams to learn from feedback before final implementation.', keyPoints: ['Build a simple testable prototype.', 'Define success criteria.', 'Collect user feedback.', 'Iterate based on evidence.'], practicalApplication: 'Product development and innovation projects.' },
  ],
  'internship': [
    { title: 'Professional exposure and learning', explanation: 'An internship connects academic knowledge with workplace practices, tools and professional expectations.', keyPoints: ['Set learning objectives.', 'Follow safety and workplace rules.', 'Maintain a learning log.', 'Ask for feedback.'], practicalApplication: 'Industry experience and career readiness.' },
    { title: 'Documentation and reflection', explanation: 'Internship outcomes should be documented with evidence of tasks, learning and professional development.', keyPoints: ['Describe assigned work accurately.', 'Protect confidential information.', 'Reflect on skills gained.', 'Prepare a clear report.'], practicalApplication: 'Internship reports and professional portfolios.' },
  ],
  'ic': [
    { title: 'Operational amplifiers and linear ICs', explanation: 'Integrated circuits combine electronic components to perform amplification, comparison and signal-processing functions.', keyPoints: ['Understand ideal op-amp assumptions.', 'Analyse inverting and non-inverting circuits.', 'Recognise saturation limits.', 'Consider feedback and bandwidth.'], practicalApplication: 'Signal conditioning and active filters.' },
    { title: 'Digital IC applications', explanation: 'Digital ICs implement logic, timing, storage and interfacing functions in electronic systems.', keyPoints: ['Read logic IC datasheets.', 'Understand timing requirements.', 'Recognise loading and fan-out.', 'Apply decoupling and layout practices.'], practicalApplication: 'Digital controllers and interface circuits.' },
  ],
  'digitalcomm': [
    { title: 'Digital modulation', explanation: 'Digital communication maps information bits onto carrier signals using defined modulation schemes.', keyPoints: ['Understand symbol and bit rates.', 'Compare ASK, FSK and PSK.', 'Recognise constellation diagrams.', 'Consider bandwidth and power.'], practicalApplication: 'Wireless and wired digital links.' },
    { title: 'Detection, coding and performance', explanation: 'Digital receivers detect transmitted symbols, while coding can improve reliability in noisy channels.', keyPoints: ['Understand matched-filter idea.', 'Recognise bit error rate.', 'Understand basic error-control coding.', 'Relate performance to SNR.'], practicalApplication: 'Reliable data communication.' },
  ],
  'antenna': [
    { title: 'Antenna fundamentals', explanation: 'Antennas convert guided electromagnetic energy into radiated waves and receive waves from space.', keyPoints: ['Understand radiation pattern.', 'Define gain and directivity.', 'Recognise polarisation.', 'Consider impedance matching.'], practicalApplication: 'Wireless devices and radio systems.' },
    { title: 'Propagation and radio links', explanation: 'Radio propagation depends on frequency, environment, obstacles, reflection, diffraction and scattering.', keyPoints: ['Understand line-of-sight links.', 'Recognise path loss.', 'Consider fading and multipath.', 'Relate antenna height to coverage.'], practicalApplication: 'Mobile, satellite and broadcast communication.' },
  ],
  'elective': [
    { title: 'Specialisation foundations', explanation: 'Elective subjects allow deeper study in a selected ECE area; exact topics depend on the approved course outline.', keyPoints: ['Check the institution\'s course outline.', 'Identify prerequisite concepts.', 'Consult current technical references.', 'Connect theory with applications.'], practicalApplication: 'Advanced electronics and communication specialisation.' },
    { title: 'Applied engineering case study', explanation: 'Apply elective concepts to an engineering problem using suitable analysis, stated assumptions and validation.', keyPoints: ['Define requirements and constraints.', 'Select appropriate tools.', 'Validate results.', 'Communicate findings clearly.'], practicalApplication: 'Design projects and professional development.' },
  ],
  'vlsi': [
    { title: 'CMOS and VLSI fundamentals', explanation: 'VLSI design integrates large numbers of transistors on a chip, with CMOS as a widely used implementation technology.', keyPoints: ['Understand MOSFET operation.', 'Recognise CMOS inverter behaviour.', 'Consider power, delay and area.', 'Understand fabrication constraints.'], practicalApplication: 'Digital integrated circuit design.' },
    { title: 'RTL, synthesis and physical design', explanation: 'Digital hardware can be described at register-transfer level and transformed into a physical implementation.', keyPoints: ['Understand combinational and sequential RTL.', 'Use simulation to verify behaviour.', 'Recognise synthesis and timing analysis.', 'Consider placement and routing.'], practicalApplication: 'ASIC and digital chip design flows.' },
  ],
  'micro': [
    { title: 'Processor architecture', explanation: 'Processors execute instructions using registers, arithmetic logic, memory and input/output interfaces.', keyPoints: ['Understand CPU, memory and buses.', 'Trace instruction execution.', 'Distinguish address and data paths.', 'Use datasheets and instruction references.'], practicalApplication: 'Embedded electronic systems.' },
    { title: 'Microcontrollers and interfacing', explanation: 'Microcontrollers integrate processing and peripherals for embedded sensing and control applications.', keyPoints: ['Understand GPIO and timers.', 'Interface sensors safely.', 'Use serial protocols.', 'Test firmware incrementally.'], practicalApplication: 'IoT devices and electronic instrumentation.' },
  ],
  'dsp': [
    { title: 'Discrete-time signals and systems', explanation: 'Digital signal processing represents and transforms sampled signals using discrete-time operations.', keyPoints: ['Understand sampling and aliasing.', 'Represent sequences mathematically.', 'Study LTI systems.', 'Use convolution for output analysis.'], formulas: ['Sampling condition: fs > 2fmax for ideal band-limited signals'], practicalApplication: 'Audio, image and sensor processing.' },
    { title: 'Transforms and digital filters', explanation: 'Transforms and filters analyse frequency content and shape signals for a required response.', keyPoints: ['Understand DFT and frequency bins.', 'Recognise FIR and IIR filters.', 'Interpret magnitude and phase response.', 'Consider stability and implementation.'], practicalApplication: 'Noise reduction and communication receivers.' },
  ],
  'research': [
    { title: 'Research methods', explanation: 'Research begins with a clear question, a review of prior work and a method that can produce credible evidence.', keyPoints: ['Define objectives and scope.', 'Use reliable sources.', 'Select suitable methods.', 'Record results transparently.'], practicalApplication: 'Engineering research and final-year projects.' },
    { title: 'Intellectual property and technical writing', explanation: 'IP frameworks protect eligible inventions and creative work; technical writing communicates research responsibly.', keyPoints: ['Understand patents and copyrights broadly.', 'Cite sources accurately.', 'Avoid plagiarism.', 'Protect confidential information.'], practicalApplication: 'Innovation, publications and product development.' },
  ],
  'mobile': [
    { title: 'Cellular network architecture', explanation: 'Mobile communication networks organise radio access, core network functions and user equipment to provide connectivity.', keyPoints: ['Understand cells and handover.', 'Recognise base-station roles.', 'Understand spectrum reuse.', 'Relate architecture to coverage and capacity.'], practicalApplication: 'Mobile broadband and cellular IoT.' },
    { title: 'Radio access and mobility', explanation: 'Mobile systems manage radio resources, mobility, interference and service quality as users move.', keyPoints: ['Understand multiple access concepts.', 'Recognise handover purpose.', 'Consider propagation and fading.', 'Understand quality-of-service measures.'], practicalApplication: 'Cellular planning and mobile network optimisation.' },
  ],
  'project': [
    { title: 'Problem definition and planning', explanation: 'A project identifies an engineering problem, reviews existing work and defines objectives, scope and deliverables.', keyPoints: ['Write a clear problem statement.', 'Use credible sources.', 'Identify a gap or improvement opportunity.', 'Set measurable objectives.'], practicalApplication: 'Research and product development.' },
    { title: 'Implementation, testing and reporting', explanation: 'A project records design choices, implementation, test methods, results and limitations.', keyPoints: ['Explain methodology.', 'Present measured results with units.', 'Discuss limitations honestly.', 'Link conclusions to objectives.'], practicalApplication: 'Engineering teamwork and technical presentation.' },
  ],
  'lab': [
    { title: 'Laboratory preparation and safe practice', explanation: 'An engineering laboratory develops practical understanding through experiments, instruments, observations and safe procedures.', keyPoints: ['Read the experiment procedure first.', 'Identify instrument range and least count.', 'Follow electrical and equipment safety.', 'Record readings with units.'], practicalApplication: 'Measurement, circuit testing and practical verification.' },
    { title: 'Observation, analysis and reporting', explanation: 'A laboratory report explains the objective, method, observations, calculations and conclusions from an experiment.', keyPoints: ['Tabulate observations clearly.', 'Show sample calculations.', 'Discuss error and uncertainty.', 'Compare results with expected behaviour.'], practicalApplication: 'Technical reporting and experimental validation.' },
  ],
};

const subjectRows = [
  { semester: '1-1', name: 'Engineering Physics', key: 'physics' },
  { semester: '1-1', name: 'Linear Algebra & Calculus', key: 'math' },
  { semester: '1-1', name: 'Basic Electrical & Electronics Engineering', key: 'basic' },
  { semester: '1-1', name: 'Engineering Graphics', key: 'graphics' },
  { semester: '1-1', name: 'Introduction to Programming', key: 'programming' },
  { semester: '1-1', name: 'IT Workshop', key: 'workshop' },
  { semester: '1-1', name: 'Engineering Physics Lab', key: 'lab' },
  { semester: '1-1', name: 'Basic Electrical & Electronics Engineering Lab', key: 'lab' },
  { semester: '1-2', name: 'Communicative English', key: 'english' },
  { semester: '1-2', name: 'Engineering Chemistry', key: 'chem' },
  { semester: '1-2', name: 'Differential Equations & Vector Calculus', key: 'math2' },
  { semester: '1-2', name: 'Basic Civil & Mechanical Engineering', key: 'basic' },
  { semester: '1-2', name: 'Network Analysis', key: 'network' },
  { semester: '1-2', name: 'Engineering Chemistry Lab', key: 'lab' },
  { semester: '1-2', name: 'Programming for Problem Solving Lab', key: 'lab' },
  { semester: '2-1', name: 'Probability Theory and Stochastic Process', key: 'probability' },
  { semester: '2-1', name: 'Universal Human Values', key: 'human' },
  { semester: '2-1', name: 'Signals and Systems', key: 'signals' },
  { semester: '2-1', name: 'Electronic Devices and Circuits', key: 'devices' },
  { semester: '2-1', name: 'Switching Theory and Logic Design', key: 'digital' },
  { semester: '2-1', name: 'Electronic Devices and Circuits Lab', key: 'lab' },
  { semester: '2-1', name: 'Data Structures using Python', key: 'programming' },
  { semester: '2-1', name: 'Environmental Science', key: 'environment' },
  { semester: '2-2', name: 'Managerial Economics and Financial Analysis', key: 'management' },
  { semester: '2-2', name: 'Linear Control Systems', key: 'control' },
  { semester: '2-2', name: 'Electromagnetic Waves and Transmission Lines', key: 'em' },
  { semester: '2-2', name: 'Electronic Circuit Analysis', key: 'circuits' },
  { semester: '2-2', name: 'Analog Communications', key: 'analogcomm' },
  { semester: '2-2', name: 'Electronic Circuit Analysis Lab', key: 'lab' },
  { semester: '2-2', name: 'Soft Skills', key: 'english' },
  { semester: '2-2', name: 'Design Thinking & Innovation', key: 'designthinking' },
  { semester: '2-2', name: 'Community Service Project Internship', key: 'internship' },
  { semester: '3-1', name: 'Analog & Digital IC Applications', key: 'ic' },
  { semester: '3-1', name: 'Digital Communications', key: 'digitalcomm' },
  { semester: '3-1', name: 'Antennas and Wave Propagation', key: 'antenna' },
  { semester: '3-1', name: 'Professional Elective-I', key: 'elective' },
  { semester: '3-1', name: 'Open Elective-I', key: 'elective' },
  { semester: '3-1', name: 'Analog & Digital IC Applications Lab', key: 'lab' },
  { semester: '3-1', name: 'Digital Communications Lab', key: 'lab' },
  { semester: '3-1', name: 'Community Service Internship Evaluation', key: 'internship' },
  { semester: '3-2', name: 'VLSI Design', key: 'vlsi' },
  { semester: '3-2', name: 'Microprocessors & Microcontrollers', key: 'micro' },
  { semester: '3-2', name: 'Digital Signal Processing', key: 'dsp' },
  { semester: '3-2', name: 'Professional Elective-II', key: 'elective' },
  { semester: '3-2', name: 'Open Elective-II', key: 'elective' },
  { semester: '3-2', name: 'VLSI Design Lab', key: 'lab' },
  { semester: '3-2', name: 'Microprocessors & Microcontrollers Lab', key: 'lab' },
  { semester: '3-2', name: 'Research Methodology and IPR', key: 'research' },
  { semester: '3-2', name: 'Industry Internship', key: 'internship' },
  { semester: '4-1', name: 'Cellular & Mobile Communications', key: 'mobile' },
  { semester: '4-1', name: 'Management Science', key: 'management' },
  { semester: '4-1', name: 'Professional Elective-III', key: 'elective' },
  { semester: '4-1', name: 'Professional Elective-IV', key: 'elective' },
  { semester: '4-1', name: 'Project / Seminar', key: 'project' },
  { semester: '4-1', name: 'Industry Internship Evaluation', key: 'internship' },
  { semester: '4-1', name: 'Constitution of India', key: 'human' },
  { semester: '4-2', name: 'Full Semester Internship', key: 'internship' },
  { semester: '4-2', name: 'Project Work', key: 'project' },
] as const;

const ece: TechnicalBranchContent = {
  branchId: 'ece',
  branchName: 'Electronics and Communication Engineering',
  subjects: subjectRows.map((row, index) => makeSubject(`ece-${row.semester}-${index + 1}`, row.name, row.semester, row.key)),
};

export default ece;