import type { TechnicalBranchContent, TechnicalChapter, TechnicalSubject } from './types';

// EEE learning library for the MY CAREER app.
// General study material; confirm elective titles and syllabus coverage with the institution.
type TopicSeed = { title: string; explanation: string; keyPoints: string[]; formulas?: string[]; practicalApplication: string };

function makeChapter(id: string, title: string, description: string, seeds: TopicSeed[]): TechnicalChapter {
  return {
    id, title, importance: 'High', description,
    topics: seeds.map((topic, index) => ({ id: `${id}-topic-${index + 1}`, title: topic.title, explanation: topic.explanation, keyPoints: topic.keyPoints, ...(topic.formulas ? { formulas: topic.formulas } : {}), practicalApplication: topic.practicalApplication })),
    shortQuestions: [`Define ${title.toLowerCase()}.`, `State the important principles of ${title.toLowerCase()}.`, `Mention two applications of ${title.toLowerCase()}.`],
    longQuestions: [`Explain the fundamental concepts and methods of ${title.toLowerCase()} with suitable diagrams or examples.`, `Discuss the engineering applications, assumptions and limitations of ${title.toLowerCase()}.`],
    mcqs: [{ question: `Which is the best way to approach ${title.toLowerCase()}?`, options: ['Understand principles and assumptions', 'Ignore units', 'Memorise without understanding', 'Skip practical applications'], answer: 'Understand principles and assumptions', explanation: 'Engineering analysis requires principles, assumptions, units and practical interpretation.' }],
  };
}

function makeSubject(id: string, name: string, semester: string, description: string, seeds: TopicSeed[]): TechnicalSubject {
  return { id, name, semester, branch: 'eee', description, chapters: [makeChapter(`${id}-chapter-1`, seeds[0].title, description, seeds), makeChapter(`${id}-chapter-2`, seeds[1].title, description, seeds)] };
}

const topicBank: Record<string, TopicSeed[]> = {
  'math': [
    { title: 'Calculus and linear algebra', explanation: 'Mathematics provides tools for modelling electrical systems, analysing signals and solving engineering problems.', keyPoints: ['Define variables and units.', 'Choose a suitable mathematical method.', 'Show intermediate steps clearly.', 'Check the result against physical expectations.'], formulas: ['For y = xⁿ, dy/dx = nxⁿ⁻¹'], practicalApplication: 'Circuit analysis, control systems and signal processing.' },
    { title: 'Differential equations and applications', explanation: 'Differential equations describe changing electrical quantities such as current, voltage, charge and system response.', keyPoints: ['Identify the order of the equation.', 'Form equations from circuit or system laws.', 'Apply initial conditions.', 'Interpret transient and steady-state behaviour.'], formulas: ['For a capacitor: i = C(dv/dt)'], practicalApplication: 'Transient circuit response and dynamic system modelling.' },
  ],
  'physics': [
    { title: 'Electricity, magnetism and waves', explanation: 'Electrical engineering uses physical laws governing charge, electric fields, magnetic fields and wave propagation.', keyPoints: ['Relate charge and current.', 'Understand electric and magnetic field concepts.', 'Use SI units consistently.', 'Connect theory to measurable quantities.'], practicalApplication: 'Motors, transformers, communication and sensors.' },
    { title: 'Semiconductor and optical principles', explanation: 'Modern electrical and electronic systems rely on semiconductor behaviour and optical phenomena.', keyPoints: ['Understand energy bands at an introductory level.', 'Distinguish conductors, insulators and semiconductors.', 'Recognise light-matter interaction.', 'Relate material properties to device operation.'], practicalApplication: 'Diodes, transistors, LEDs and optical sensing.' },
  ],
  'english': [
    { title: 'Technical reading and writing', explanation: 'Technical communication presents engineering information accurately through reports, instructions and structured explanations.', keyPoints: ['Use clear headings and logical flow.', 'Prefer precise technical terms.', 'Support claims with evidence.', 'Proofread grammar, units and symbols.'], practicalApplication: 'Laboratory reports, project documents and technical manuals.' },
    { title: 'Speaking and professional communication', explanation: 'Professional communication includes presentations, interviews, meetings, teamwork and formal correspondence.', keyPoints: ['Organise ideas before speaking.', 'Listen actively.', 'Use suitable tone for the audience.', 'Present technical information clearly.'], practicalApplication: 'Engineering teamwork, interviews and project presentations.' },
  ],
  'basic': [
    { title: 'Electrical quantities and circuits', explanation: 'Electrical engineering begins with charge, current, voltage, resistance and power, and how these quantities interact in circuits.', keyPoints: ['Current is rate of flow of charge.', 'Voltage is electric potential difference.', 'Resistance opposes current.', 'Observe polarity and reference directions.'], formulas: ['Ohm\'s law: V = IR', 'Power: P = VI'], practicalApplication: 'Wiring, appliances, electrical testing and circuit design.' },
    { title: 'Machines, energy and safety', explanation: 'Electrical machines convert energy between electrical and mechanical forms. Safe practice is essential when working with electrical equipment.', keyPoints: ['Distinguish generators and motors.', 'Understand basic transformer purpose.', 'Use protective devices appropriately.', 'Isolate supplies before maintenance.'], practicalApplication: 'Domestic installations, industry and power generation.' },
  ],
  'math2': [
    { title: 'Integral calculus and vector methods', explanation: 'Integral and vector methods support analysis of energy, fields and continuous engineering quantities.', keyPoints: ['Select integration limits carefully.', 'Understand vector magnitude and direction.', 'Use coordinate systems consistently.', 'Check dimensions in derived expressions.'], practicalApplication: 'Electric and magnetic field calculations.' },
    { title: 'Differential equations and transforms', explanation: 'Differential equations and transform methods help solve dynamic and circuit problems.', keyPoints: ['Identify initial and boundary conditions.', 'Understand the role of transforms.', 'Check solutions by substitution.', 'Interpret poles and response where relevant.'], practicalApplication: 'Circuit transients and control-system modelling.' },
  ],
  'chem': [
    { title: 'Electrochemistry, batteries and corrosion', explanation: 'Electrochemical principles explain cell voltage, battery operation and corrosion of conducting materials.', keyPoints: ['Understand oxidation and reduction.', 'Recognise anode and cathode roles.', 'Compare primary and secondary cells.', 'Identify corrosion prevention methods.'], practicalApplication: 'Battery systems, electrical contacts and infrastructure.' },
    { title: 'Materials, fuels and polymers', explanation: 'Engineering chemistry examines materials and fuels that influence electrical equipment performance and service life.', keyPoints: ['Understand insulation material requirements.', 'Recognise dielectric breakdown risk.', 'Compare fuel properties broadly.', 'Consider environmental and safety factors.'], practicalApplication: 'Cable insulation, switchgear and energy storage.' },
  ],
  'programming': [
    { title: 'Algorithms and programming basics', explanation: 'An algorithm describes a sequence of steps for solving a problem before it is implemented in code.', keyPoints: ['Identify inputs and outputs.', 'Use variables and expressions correctly.', 'Apply decisions and loops.', 'Test boundary cases.'], practicalApplication: 'Engineering calculations and measurement-data processing.' },
    { title: 'Functions, arrays and debugging', explanation: 'Structured programs use functions and data structures to make solutions reusable and easier to test.', keyPoints: ['Divide problems into functions.', 'Choose appropriate data types.', 'Trace and debug errors.', 'Document assumptions.'], practicalApplication: 'Embedded systems and power-system data analysis.' },
  ],
  'graphics': [
    { title: 'Engineering drawing conventions', explanation: 'Engineering graphics communicates component form and dimensions through standard views, lines and symbols.', keyPoints: ['Use standard line types.', 'Select a suitable scale.', 'Dimension clearly.', 'Keep drawings legible.'], practicalApplication: 'Electrical equipment layouts and component drawings.' },
    { title: 'Projection and CAD', explanation: 'Projection methods represent three-dimensional objects, while CAD supports accurate drawing and revision.', keyPoints: ['Understand orthographic views.', 'Use drawing layers and units.', 'Apply constraints and dimensions.', 'Check drawings before issue.'], practicalApplication: 'Panel layouts, machine drawings and installation plans.' },
  ],
  'circuits': [
    { title: 'DC network laws and theorems', explanation: 'DC circuit analysis applies Kirchhoff\'s laws and network reduction methods to find unknown currents and voltages.', keyPoints: ['Mark current directions consistently.', 'Apply KCL at nodes.', 'Apply KVL around loops.', 'Use equivalent resistance carefully.'], formulas: ['KCL: ΣI = 0 at a node', 'KVL: ΣV = 0 around a closed loop', 'Ohm\'s law: V = IR'], practicalApplication: 'Wiring networks, electronic circuits and troubleshooting.' },
    { title: 'AC circuits and network response', explanation: 'Sinusoidal steady-state analysis uses phasors and impedance to study AC circuit behaviour.', keyPoints: ['Distinguish peak and RMS values.', 'Represent sinusoidal quantities as phasors.', 'Use impedance for R, L and C.', 'Understand power factor.'], formulas: ['ZL = jωL', 'ZC = 1/(jωC)', 'P = Vrms Irms cosφ'], practicalApplication: 'AC supply systems, filters and industrial loads.' },
  ],
  'machines1': [
    { title: 'Magnetic circuits and transformers', explanation: 'Magnetic circuits guide flux through cores. Transformers transfer AC power between circuits through electromagnetic induction.', keyPoints: ['Understand flux and reluctance.', 'Relate induced emf to changing flux.', 'Distinguish core and copper losses.', 'Use transformer ratio consistently.'], formulas: ['Ideal transformer: V₁/V₂ = N₁/N₂'], practicalApplication: 'Distribution transformers and isolated power supplies.' },
    { title: 'Electromechanical energy conversion', explanation: 'Electrical machines convert energy through interaction between magnetic fields and current-carrying conductors.', keyPoints: ['Understand torque production.', 'Recognise losses and efficiency.', 'Distinguish motor and generator action.', 'Follow safe operating procedures.'], practicalApplication: 'Motors, generators and industrial drives.' },
  ],
  'emfields': [
    { title: 'Electric fields and potential', explanation: 'Electric field theory describes force and potential associated with electric charge distributions.', keyPoints: ['Understand field intensity and potential.', 'Apply Gauss\'s law to suitable symmetry.', 'Use boundary conditions appropriately.', 'Track vector directions.'], formulas: ['Electric field: E = F/q'], practicalApplication: 'Capacitors, insulation and high-voltage engineering.' },
    { title: 'Magnetic fields and electromagnetic induction', explanation: 'Magnetic field laws describe flux produced by currents and induced emf caused by changing flux.', keyPoints: ['Understand magnetic flux density.', 'Apply Ampere\'s law in suitable cases.', 'Use Faraday\'s law for induction.', 'Apply Lenz\'s law for direction.'], formulas: ['Faraday\'s law: e = −N(dΦ/dt)'], practicalApplication: 'Transformers, motors and inductive sensors.' },
  ],
  'devices': [
    { title: 'Semiconductor junction devices', explanation: 'Semiconductor devices use controlled charge transport. A PN junction forms the basis of common diode behaviour.', keyPoints: ['Understand doping and carrier types.', 'Distinguish forward and reverse bias.', 'Recognise breakdown conditions.', 'Read device characteristics.'], practicalApplication: 'Rectifiers, protection circuits and signal conditioning.' },
    { title: 'Transistors and basic circuits', explanation: 'Transistors control current or voltage and are used for amplification and switching.', keyPoints: ['Understand terminal functions.', 'Distinguish operating regions.', 'Recognise biasing purpose.', 'Consider power dissipation.'], practicalApplication: 'Amplifiers, switching circuits and control interfaces.' },
  ],
  'machines2': [
    { title: 'Induction machines', explanation: 'Induction machines develop torque through electromagnetic induction between stator and rotor fields.', keyPoints: ['Understand rotating magnetic field.', 'Define slip and synchronous speed.', 'Recognise starting methods.', 'Relate load to machine performance.'], formulas: ['Synchronous speed: Ns = 120f/P'], practicalApplication: 'Pumps, fans, conveyors and industrial motors.' },
    { title: 'Synchronous machines', explanation: 'Synchronous machines operate with rotor speed locked to the rotating stator field under steady operation.', keyPoints: ['Understand excitation.', 'Distinguish alternator and synchronous motor.', 'Recognise voltage regulation.', 'Consider power-angle behaviour.'], formulas: ['Synchronous speed: Ns = 120f/P'], practicalApplication: 'Alternators and power-factor correction.' },
  ],
  'powersys1': [
    { title: 'Generation and transmission', explanation: 'Power systems deliver electrical energy from generating stations through transmission networks to consumers.', keyPoints: ['Understand generation options.', 'Recognise voltage-level changes.', 'Consider transmission losses.', 'Understand grid interconnection.'], practicalApplication: 'Power stations and transmission networks.' },
    { title: 'Distribution and system components', explanation: 'Distribution systems deliver power to end users using feeders, distributors, transformers and protective equipment.', keyPoints: ['Distinguish feeder and distributor.', 'Understand radial and ring layouts.', 'Recognise voltage-drop concerns.', 'Consider reliability and safety.'], practicalApplication: 'Urban distribution and industrial supply.' },
  ],
  'control': [
    { title: 'System modelling and time response', explanation: 'Control systems model dynamic processes using differential equations, transfer functions and response characteristics.', keyPoints: ['Identify input and output variables.', 'Develop a suitable system model.', 'Understand transient and steady-state response.', 'Use consistent block-diagram conventions.'], formulas: ['Transfer function: G(s) = Output(s)/Input(s) for zero initial conditions'], practicalApplication: 'Motor speed control and voltage regulation.' },
    { title: 'Feedback and stability', explanation: 'Feedback compares actual output with a reference and adjusts system action. Stability is essential for safe control.', keyPoints: ['Distinguish open-loop and closed-loop control.', 'Understand negative feedback.', 'Recognise overshoot and settling time.', 'Assess stability using suitable methods.'], practicalApplication: 'Automatic voltage regulators and drive control.' },
  ],
  'powerelectronics': [
    { title: 'Power semiconductor devices', explanation: 'Power electronic converters use semiconductor switches to control the flow and form of electrical energy.', keyPoints: ['Understand switching operation.', 'Compare diode, thyristor and transistor roles.', 'Consider voltage and current ratings.', 'Account for switching losses.'], practicalApplication: 'Motor drives, chargers and renewable energy converters.' },
    { title: 'AC-DC, DC-DC and DC-AC conversion', explanation: 'Power converters transform electrical energy between AC and DC forms and regulate output voltage or frequency.', keyPoints: ['Distinguish rectifiers, choppers and inverters.', 'Understand duty ratio concept.', 'Recognise filtering requirements.', 'Consider harmonics and efficiency.'], practicalApplication: 'UPS systems, solar inverters and controlled drives.' },
  ],
  'powersys2': [
    { title: 'Power system performance', explanation: 'Power-system performance depends on voltage profile, losses, reactive power and secure network operation.', keyPoints: ['Understand per-unit quantities.', 'Recognise load-flow variables.', 'Consider reactive power support.', 'Interpret voltage and loss results.'], practicalApplication: 'Grid planning and operational studies.' },
    { title: 'Faults and stability', explanation: 'Fault analysis estimates abnormal currents, while stability analysis studies the ability of a system to remain in synchronism.', keyPoints: ['Classify common fault types.', 'Understand fault level.', 'Recognise protective clearing importance.', 'Distinguish steady-state and transient stability.'], practicalApplication: 'Protection settings and grid reliability.' },
  ],
  'measurements': [
    { title: 'Electrical measuring instruments', explanation: 'Electrical instruments measure voltage, current, power, energy, resistance and other quantities.', keyPoints: ['Select suitable instrument range.', 'Understand accuracy and sensitivity.', 'Connect meters correctly.', 'Observe loading effects.'], practicalApplication: 'Laboratory testing and electrical maintenance.' },
    { title: 'Instrument transformers and digital measurement', explanation: 'Instrument transformers scale high currents and voltages for safe measurement and protection.', keyPoints: ['Understand CT and PT purpose.', 'Observe polarity and ratio.', 'Never open-circuit an energised CT secondary.', 'Recognise digital sampling basics.'], practicalApplication: 'Metering, substations and protection systems.' },
  ],
  'micro': [
    { title: 'Processor architecture and instruction execution', explanation: 'Microprocessors execute instructions using registers, arithmetic logic, memory and input/output interfaces.', keyPoints: ['Understand CPU, memory and buses.', 'Read basic instruction flow.', 'Distinguish address and data paths.', 'Use datasheets for device details.'], practicalApplication: 'Digital control and instrumentation.' },
    { title: 'Microcontrollers and interfacing', explanation: 'Microcontrollers combine processing, memory and peripherals for embedded applications.', keyPoints: ['Understand GPIO and timers.', 'Interface sensors carefully.', 'Use serial communication basics.', 'Test firmware incrementally.'], practicalApplication: 'Smart meters, motor controllers and monitoring systems.' },
  ],
  'machinedesign': [
    { title: 'Electrical machine design factors', explanation: 'Electrical machine design balances electromagnetic performance, thermal limits, mechanical strength and manufacturing constraints.', keyPoints: ['Define ratings and duty.', 'Consider magnetic and electric loading.', 'Account for losses and temperature rise.', 'Select suitable insulation and materials.'], practicalApplication: 'Motors, transformers and alternators.' },
    { title: 'Thermal, insulation and mechanical considerations', explanation: 'Machine reliability depends on cooling, insulation coordination, mechanical integrity and service environment.', keyPoints: ['Understand insulation classes broadly.', 'Consider ventilation and cooling.', 'Check mechanical stresses.', 'Plan testing and maintenance.'], practicalApplication: 'Reliable machine construction and operation.' },
  ],
  'protection': [
    { title: 'Protection principles and relays', explanation: 'Power-system protection detects abnormal conditions and isolates the affected section while maintaining service elsewhere.', keyPoints: ['Understand protection zones.', 'Distinguish primary and backup protection.', 'Select relay characteristics appropriately.', 'Coordinate protection settings.'], practicalApplication: 'Feeders, transformers and generators.' },
    { title: 'Overcurrent, differential and distance protection', explanation: 'Different relay schemes protect equipment and lines using current magnitude, current balance or apparent impedance.', keyPoints: ['Understand pickup and time settings.', 'Recognise differential operating principle.', 'Understand distance relay zones.', 'Consider CT and PT errors.'], practicalApplication: 'Transmission lines and substation protection.' },
  ],
  'switchgear': [
    { title: 'Switching and interruption', explanation: 'Switchgear controls and isolates circuits under normal and fault conditions.', keyPoints: ['Distinguish isolators and circuit breakers.', 'Understand arc formation and extinction.', 'Select ratings based on system duty.', 'Follow safe isolation procedures.'], practicalApplication: 'Substations and industrial distribution.' },
    { title: 'Circuit breakers and protection coordination', explanation: 'Circuit breakers interrupt fault current, while coordination ensures the nearest suitable device operates first.', keyPoints: ['Understand breaking and making capacity.', 'Compare common breaker technologies.', 'Coordinate time-current characteristics.', 'Consider maintenance and interlocks.'], practicalApplication: 'Reliable fault clearing in power networks.' },
  ],
  'analysis': [
    { title: 'Load-flow analysis', explanation: 'Load-flow studies determine bus voltages, phase angles and power flows under steady-state operating conditions.', keyPoints: ['Classify slack, PV and PQ buses.', 'Understand active and reactive power.', 'Recognise iterative solution methods.', 'Check convergence and limits.'], practicalApplication: 'Planning and operation of interconnected grids.' },
    { title: 'Short-circuit and contingency analysis', explanation: 'Short-circuit studies estimate fault currents and contingency studies assess system response to outages.', keyPoints: ['Identify fault locations and types.', 'Use sequence networks where applicable.', 'Understand equipment fault duty.', 'Evaluate alternate operating conditions.'], practicalApplication: 'Protection design and grid security assessment.' },
  ],
  'renewables': [
    { title: 'Solar and wind energy conversion', explanation: 'Renewable generation converts naturally replenished energy into electricity using suitable conversion technologies.', keyPoints: ['Understand PV cell and module basics.', 'Recognise wind turbine components.', 'Consider resource variability.', 'Understand inverter interface.'], practicalApplication: 'Distributed generation and utility-scale renewable plants.' },
    { title: 'Grid integration and storage', explanation: 'Renewable integration requires forecasting, power conditioning, grid support and energy storage or flexible demand.', keyPoints: ['Understand intermittency.', 'Recognise voltage and frequency concerns.', 'Consider battery storage role.', 'Apply safe grid-interconnection practices.'], practicalApplication: 'Microgrids and low-carbon power systems.' },
  ],
  'drives': [
    { title: 'Electric drive components and characteristics', explanation: 'An electric drive combines a motor, power converter, controller and mechanical load.', keyPoints: ['Understand drive block diagram.', 'Match motor to load torque.', 'Recognise four-quadrant operation.', 'Consider thermal duty.'], practicalApplication: 'Pumps, lifts, electric vehicles and conveyors.' },
    { title: 'Speed control and applications', explanation: 'Drive control adjusts motor speed and torque to meet process requirements efficiently.', keyPoints: ['Compare common speed-control methods.', 'Understand feedback signals.', 'Consider braking and protection.', 'Evaluate efficiency.'], practicalApplication: 'Industrial automation and traction systems.' },
  ],
  'operation': [
    { title: 'Economic operation and dispatch', explanation: 'Power-system operation schedules available generators to meet demand at acceptable cost and within constraints.', keyPoints: ['Understand load curves.', 'Recognise generator limits.', 'Consider transmission constraints.', 'Balance cost and security.'], practicalApplication: 'Generation scheduling and grid operation.' },
    { title: 'Frequency, voltage and reliability control', explanation: 'Power-system control maintains frequency and voltage while responding to disturbances and changing demand.', keyPoints: ['Understand active-power/frequency relation.', 'Understand reactive-power/voltage relation.', 'Recognise reserve requirements.', 'Consider automatic control actions.'], practicalApplication: 'Reliable and secure electricity supply.' },
  ],
  'elective': [
    { title: 'Specialisation foundations', explanation: 'Elective subjects provide deeper study in a selected electrical engineering area. Exact scope depends on the approved course.', keyPoints: ['Read the official course outline.', 'Identify prerequisite concepts.', 'Consult current standards and technical literature.', 'Connect theory to an engineering application.'], practicalApplication: 'Technical specialisation and career development.' },
    { title: 'Applied engineering case study', explanation: 'Apply selected elective concepts to a realistic engineering problem using clear assumptions and validated methods.', keyPoints: ['Define the problem and constraints.', 'Select appropriate analytical tools.', 'Validate results and assumptions.', 'Communicate findings clearly.'], practicalApplication: 'Engineering design and professional practice.' },
  ],
  'project': [
    { title: 'Problem definition and planning', explanation: 'A project identifies an engineering problem, reviews existing work and defines objectives, scope and deliverables.', keyPoints: ['Write a clear problem statement.', 'Use credible sources.', 'Identify a gap or improvement opportunity.', 'Set measurable objectives.'], practicalApplication: 'Research, product development and engineering improvement.' },
    { title: 'Implementation, testing and reporting', explanation: 'A project documents design choices, implementation, test methods, results and limitations.', keyPoints: ['Explain the methodology.', 'Present results with units.', 'Discuss limitations honestly.', 'Link conclusions to objectives.'], practicalApplication: 'Engineering teamwork and technical presentation.' },
  ],
};

const subjectRows = [
  { semester: '1-1', name: 'Mathematics-I', key: 'math', description: 'Mathematical methods used in electrical engineering analysis.' },
  { semester: '1-1', name: 'Engineering Physics', key: 'physics', description: 'Physical principles behind electrical, magnetic, optical and semiconductor systems.' },
  { semester: '1-1', name: 'Communicative English', key: 'english', description: 'Technical reading, writing, speaking and professional communication.' },
  { semester: '1-1', name: 'Basic Electrical Engineering', key: 'basic', description: 'Fundamentals of electrical quantities, circuits, machines and electrical safety.' },
  { semester: '1-2', name: 'Mathematics-II', key: 'math2', description: 'Integral calculus, differential equations and mathematical methods for engineering.' },
  { semester: '1-2', name: 'Engineering Chemistry', key: 'chem', description: 'Chemical principles related to batteries, corrosion, fuels and engineering materials.' },
  { semester: '1-2', name: 'Programming for Problem Solving', key: 'programming', description: 'Algorithms and programming methods for engineering computation.' },
  { semester: '1-2', name: 'Engineering Graphics', key: 'graphics', description: 'Technical drawing, projections, dimensioning and CAD fundamentals.' },
  { semester: '2-1', name: 'Electrical Circuit Analysis', key: 'circuits', description: 'Analysis of DC and AC electrical networks using circuit laws and network theorems.' },
  { semester: '2-1', name: 'Electrical Machines-I', key: 'machines1', description: 'Magnetic circuits, transformers and electromechanical energy conversion fundamentals.' },
  { semester: '2-1', name: 'Electromagnetic Fields', key: 'emfields', description: 'Electric and magnetic fields, field laws and electromagnetic wave foundations.' },
  { semester: '2-1', name: 'Electronic Devices and Circuits', key: 'devices', description: 'Semiconductor devices and basic electronic circuits.' },
  { semester: '2-2', name: 'Electrical Machines-II', key: 'machines2', description: 'Operating principles and performance of AC machines.' },
  { semester: '2-2', name: 'Power Systems-I', key: 'powersys1', description: 'Generation, transmission and distribution system fundamentals.' },
  { semester: '2-2', name: 'Control Systems', key: 'control', description: 'Modelling and analysing dynamic systems using feedback control.' },
  { semester: '2-2', name: 'Power Electronics', key: 'powerelectronics', description: 'Power semiconductor devices and controlled conversion of electrical energy.' },
  { semester: '3-1', name: 'Power Systems-II', key: 'powersys2', description: 'Power system analysis, operation, faults and performance.' },
  { semester: '3-1', name: 'Electrical Measurements', key: 'measurements', description: 'Measurement of electrical quantities and instrument characteristics.' },
  { semester: '3-1', name: 'Microprocessors and Microcontrollers', key: 'micro', description: 'Processor architecture, interfacing and embedded control.' },
  { semester: '3-1', name: 'Electrical Machine Design', key: 'machinedesign', description: 'Design considerations and calculations for electrical machines.' },
  { semester: '3-2', name: 'Power System Protection', key: 'protection', description: 'Protection principles, relays and coordination for power systems.' },
  { semester: '3-2', name: 'Switchgear and Protection', key: 'switchgear', description: 'Switching devices, circuit breakers and protection arrangements.' },
  { semester: '3-2', name: 'Power System Analysis', key: 'analysis', description: 'Steady-state and fault analysis of interconnected power networks.' },
  { semester: '3-2', name: 'Renewable Energy Sources', key: 'renewables', description: 'Solar, wind and other renewable generation technologies and integration.' },
  { semester: '4-1', name: 'Electrical Drives', key: 'drives', description: 'Motor-drive systems, speed control and industrial applications.' },
  { semester: '4-1', name: 'Power System Operation and Control', key: 'operation', description: 'Economic, secure and reliable operation and control of power systems.' },
  { semester: '4-1', name: 'Elective-I', key: 'elective', description: 'Specialised electrical engineering elective; exact scope depends on the selected course.' },
  { semester: '4-1', name: 'Elective-II', key: 'elective', description: 'Specialised electrical engineering elective; exact scope depends on the selected course.' },
  { semester: '4-2', name: 'Project Work', key: 'project', description: 'Engineering problem definition, design, implementation, testing and reporting.' },
  { semester: '4-2', name: 'Professional Elective', key: 'elective', description: 'Advanced professional subject selected from the institution\'s approved elective list.' },
  { semester: '4-2', name: 'Open Elective', key: 'elective', description: 'Interdisciplinary subject selected from the institution\'s approved open elective list.' },
] as const;

const eee: TechnicalBranchContent = {
  branchId: 'eee',
  branchName: 'Electrical and Electronics Engineering',
  subjects: subjectRows.map((row, index) => makeSubject(`eee-${row.semester}-${index + 1}`, row.name, row.semester, row.description, topicBank[row.key])),
};

export default eee;