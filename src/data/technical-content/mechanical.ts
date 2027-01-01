import type { TechnicalBranchContent, TechnicalChapter, TechnicalSubject } from './types';

// Mechanical Engineering learning library for the MY CAREER app.
// Subject names match the Mechanical list in technical-subjects.tsx.
// This is a general learning resource, not a claim of complete official syllabus coverage.
type TopicSeed = { title: string; explanation: string; keyPoints: string[]; formulas?: string[]; practicalApplication: string };

function makeChapter(id: string, title: string, description: string, seeds: TopicSeed[]): TechnicalChapter {
  return {
    id, title, importance: 'High', description,
    topics: seeds.map((topic, index) => ({ id: `${id}-topic-${index + 1}`, title: topic.title, explanation: topic.explanation, keyPoints: topic.keyPoints, ...(topic.formulas ? { formulas: topic.formulas } : {}), practicalApplication: topic.practicalApplication })),
    shortQuestions: [`Define ${title.toLowerCase()}.`, `List the important principles of ${title.toLowerCase()}.`, `Mention two practical applications of ${title.toLowerCase()}.`],
    longQuestions: [`Explain the fundamental concepts and methods of ${title.toLowerCase()} with suitable examples.`, `Discuss the engineering applications, assumptions and limitations of ${title.toLowerCase()}.`],
    mcqs: [{ question: `Which approach is most important when studying ${title.toLowerCase()}?`, options: ['Understand principles and assumptions', 'Memorise without context', 'Ignore units and checks', 'Skip practical applications'], answer: 'Understand principles and assumptions', explanation: 'Engineering methods require understanding of principles, assumptions and units.' }],
  };
}

function makeSubject(id: string, name: string, semester: string, description: string, seeds: TopicSeed[]): TechnicalSubject {
  return { id, name, semester, branch: 'mechanical', description, chapters: [makeChapter(`${id}-chapter-1`, seeds[0].title, description, seeds), makeChapter(`${id}-chapter-2`, seeds[1].title, description, seeds)] };
}

const topicBank: Record<string, TopicSeed[]> = {
  'math': [
    { title: 'Calculus and linear algebra', explanation: 'Mathematics supports engineering modelling through algebra, matrices, calculus and differential equations. Select methods according to the structure of the problem.', keyPoints: ['Define variables and units.', 'Choose an appropriate mathematical method.', 'Show intermediate steps clearly.', 'Check the answer for consistency.'], formulas: ['For y = xⁿ, dy/dx = nxⁿ⁻¹'], practicalApplication: 'Optimisation, kinematics, machine design and numerical analysis.' },
    { title: 'Differential equations and applications', explanation: 'Differential equations describe systems whose variables change with time or position, such as motion, heat transfer and vibration.', keyPoints: ['Identify order and degree where applicable.', 'Form the equation from physical relationships.', 'Apply initial or boundary conditions.', 'Interpret the solution in the engineering context.'], practicalApplication: 'Modelling vibration, cooling, motion and dynamic systems.' },
  ],
  'physics': [
    { title: 'Physical laws and engineering materials', explanation: 'Engineering physics applies mechanics, waves, optics, electricity and material physics to practical engineering systems.', keyPoints: ['Identify the physical system.', 'State the governing law and assumptions.', 'Use consistent SI units.', 'Relate calculated results to observations.'], practicalApplication: 'Sensors, material testing, optical instruments and energy systems.' },
    { title: 'Measurements and experimental methods', explanation: 'Physical experiments require appropriate instruments, calibration, repeatable procedures and uncertainty awareness.', keyPoints: ['Understand range and least count.', 'Record readings with units.', 'Identify systematic and random errors.', 'Compare results with theoretical expectations.'], practicalApplication: 'Laboratory testing, calibration and quality control.' },
  ],
  'english': [
    { title: 'Technical reading and writing', explanation: 'Technical writing communicates facts, methods and results in a clear, structured and audience-aware form.', keyPoints: ['Use a clear purpose and structure.', 'Prefer precise and unambiguous language.', 'Support claims with evidence.', 'Proofread grammar and technical terms.'], practicalApplication: 'Laboratory reports, manuals, proposals and project documentation.' },
    { title: 'Speaking and professional communication', explanation: 'Professional communication includes presentations, meetings, interviews, listening and formal correspondence.', keyPoints: ['Organise ideas logically.', 'Speak clearly and confidently.', 'Listen actively and respond appropriately.', 'Adapt tone to the audience.'], practicalApplication: 'Teamwork, interviews, client discussions and engineering presentations.' },
  ],
  'basic': [
    { title: 'Mechanical engineering systems', explanation: 'Mechanical engineering applies mechanics, materials, energy and manufacturing to design, produce and maintain machines and systems.', keyPoints: ['Understand the roles of design, production and maintenance.', 'Identify common mechanical components.', 'Relate forces and motion to machine operation.', 'Follow workshop and equipment safety.'], practicalApplication: 'Machines, vehicles, manufacturing plants and energy equipment.' },
    { title: 'Engineering materials and manufacturing overview', explanation: 'Mechanical components are made using metals, polymers, ceramics and composites shaped by suitable manufacturing processes.', keyPoints: ['Compare material properties and applications.', 'Understand casting, forming, machining and joining.', 'Consider cost, quality and sustainability.', 'Recognise the importance of inspection.'], practicalApplication: 'Selecting materials and processes for mechanical products.' },
  ],
  'chem': [
    { title: 'Water, corrosion and chemical processes', explanation: 'Engineering chemistry covers water quality, electrochemistry, corrosion and chemical processes that affect equipment and materials.', keyPoints: ['Understand pH and water hardness.', 'Recognise electrochemical corrosion.', 'Know common prevention methods.', 'Relate chemistry to equipment life.'], formulas: ['Hardness is commonly expressed as mg/L as CaCO3.'], practicalApplication: 'Boilers, cooling systems, pipelines and industrial water treatment.' },
    { title: 'Fuels, polymers and engineering materials', explanation: 'Chemical structure and composition influence the behaviour of fuels, polymers, lubricants and other engineering materials.', keyPoints: ['Understand fuel properties and combustion relevance.', 'Compare thermoplastics and thermosets.', 'Recognise lubricant functions.', 'Consider safe handling and environmental effects.'], practicalApplication: 'Fuel selection, polymer components and machine lubrication.' },
  ],
  'programming': [
    { title: 'Algorithms and programming basics', explanation: 'Programming converts a problem into an algorithm and a working program using variables, expressions, decisions, loops and functions.', keyPoints: ['Define inputs, processing and outputs.', 'Write an algorithm before coding.', 'Use meaningful variable names.', 'Test normal and boundary cases.'], practicalApplication: 'Automating calculations, data logging and engineering workflows.' },
    { title: 'Structured programming and testing', explanation: 'Reliable programs decompose tasks into functions, select suitable data structures and validate outputs.', keyPoints: ['Break complex tasks into smaller functions.', 'Choose suitable data types.', 'Trace logic and handle errors.', 'Document assumptions and test cases.'], practicalApplication: 'Engineering computation, simulation and production data processing.' },
  ],
  'graphics': [
    { title: 'Engineering drawing and standards', explanation: 'Engineering graphics communicates component geometry using standard lines, scales, dimensions and drawing conventions.', keyPoints: ['Use standard line types.', 'Select a suitable scale.', 'Dimension features clearly.', 'Maintain drawing clarity and accuracy.'], practicalApplication: 'Part drawings, assembly drawings and manufacturing documentation.' },
    { title: 'Projection and computer-aided drafting', explanation: 'Orthographic and pictorial projections represent three-dimensional objects on two-dimensional sheets. CAD supports accurate drafting and revision.', keyPoints: ['Understand front, top and side views.', 'Distinguish projection systems.', 'Use drawing layers and units.', 'Check dimensions before issuing drawings.'], practicalApplication: 'Mechanical component design and production drawings.' },
  ],
  'mechanics': [
    { title: 'Force systems and equilibrium', explanation: 'Engineering mechanics studies forces and their effects on particles and rigid bodies. Statics applies equilibrium conditions to bodies at rest or moving at constant velocity.', keyPoints: ['Draw a clear free-body diagram.', 'Resolve forces into components.', 'Apply force and moment equilibrium.', 'Check support reactions and units.'], formulas: ['For planar equilibrium: ΣFx = 0, ΣFy = 0, ΣM = 0'], practicalApplication: 'Support design, frames, lifting systems and machine structures.' },
    { title: 'Centroids, friction and dynamics', explanation: 'Centroids describe geometric centres, friction resists relative motion, and dynamics relates forces to motion.', keyPoints: ['Locate centroids of simple shapes.', 'Distinguish static and kinetic friction.', 'Resolve motion into components.', 'Apply Newton\'s laws with sign conventions.'], formulas: ['Newton\'s second law: ΣF = ma'], practicalApplication: 'Brakes, belt drives, lifting equipment and moving mechanisms.' },
  ],
  'thermo': [
    { title: 'Properties and first law', explanation: 'Thermodynamics studies energy, heat and work in systems. The first law expresses conservation of energy for a system.', keyPoints: ['Distinguish system, surroundings and boundary.', 'Identify intensive and extensive properties.', 'Understand state, process and cycle.', 'Apply energy balance with a sign convention.'], formulas: ['For a closed system: Q − W = ΔU (sign convention: work by system positive).'], practicalApplication: 'Engines, turbines, compressors and power plants.' },
    { title: 'Second law and thermodynamic cycles', explanation: 'The second law establishes direction of processes and limits energy conversion efficiency. Cycles model heat engines and refrigerators.', keyPoints: ['Understand heat reservoirs.', 'Distinguish heat engine and refrigerator.', 'Recognise entropy as a property.', 'Compare ideal and actual cycle performance.'], formulas: ['Thermal efficiency = net work output / heat supplied'], practicalApplication: 'Power generation, refrigeration and energy efficiency.' },
  ],
  'materials': [
    { title: 'Structure and properties of materials', explanation: 'Material behaviour depends on atomic bonding, crystal structure, defects and microstructure.', keyPoints: ['Compare crystalline and amorphous structures.', 'Understand grains and grain boundaries.', 'Relate microstructure to properties.', 'Recognise elastic and plastic deformation.'], practicalApplication: 'Material selection and failure prevention.' },
    { title: 'Heat treatment and material selection', explanation: 'Heat treatment changes microstructure and properties through controlled heating and cooling. Material selection balances performance and cost.', keyPoints: ['Understand annealing, normalising, hardening and tempering.', 'Compare ferrous and non-ferrous alloys.', 'Consider strength, toughness and wear.', 'Match treatment to component service.'], practicalApplication: 'Gears, shafts, tools and wear-resistant components.' },
  ],
  'manufacturing': [
    { title: 'Casting and metal forming', explanation: 'Casting shapes material by pouring or injecting it into a mould. Forming changes shape through plastic deformation.', keyPoints: ['Understand pattern and mould functions.', 'Recognise common casting defects.', 'Compare forging, rolling and extrusion.', 'Consider material flow and process limits.'], practicalApplication: 'Engine blocks, brackets, shafts and formed sheet components.' },
    { title: 'Joining and machining', explanation: 'Joining processes assemble components, while machining removes material to achieve required geometry and finish.', keyPoints: ['Compare welding, brazing and soldering.', 'Understand turning, drilling and milling.', 'Select cutting tools and parameters appropriately.', 'Inspect dimensions and surface finish.'], practicalApplication: 'Fabrication, repair and precision component production.' },
  ],
  'fluid': [
    { title: 'Fluid properties and statics', explanation: 'Fluid mechanics studies liquids and gases at rest and in motion. Key properties include density, viscosity and pressure.', keyPoints: ['Density is mass per unit volume.', 'Viscosity describes resistance to flow.', 'Pressure varies with depth in a static fluid.', 'Distinguish gauge and absolute pressure.'], formulas: ['Density: ρ = m/V', 'Hydrostatic pressure: p = ρgh'], practicalApplication: 'Hydraulic systems, tanks, lubrication and fluid equipment.' },
    { title: 'Fluid flow and pipe systems', explanation: 'Fluid flow analysis uses continuity, momentum and energy principles to estimate velocity, pressure and losses.', keyPoints: ['Distinguish laminar and turbulent flow.', 'Apply continuity to conserve mass.', 'Account for friction and minor losses.', 'Use consistent head and pressure units.'], formulas: ['For incompressible flow: Q = AV'], practicalApplication: 'Pipelines, pumps, cooling circuits and hydraulic machinery.' },
  ],
  'som': [
    { title: 'Stress, strain and elastic behaviour', explanation: 'Strength of materials studies how components resist loads and deform. Stress is internal force intensity; strain is deformation relative to original dimension.', keyPoints: ['Distinguish tensile, compressive and shear stress.', 'Understand elastic limit and Hooke\'s law.', 'Use consistent units and sign conventions.', 'Check strength and deformation.'], formulas: ['Normal stress: σ = P/A', 'Normal strain: ε = δ/L', 'For linear elasticity: E = σ/ε'], practicalApplication: 'Shafts, frames, machine parts and structural components.' },
    { title: 'Bending, torsion and failure', explanation: 'Beams and shafts develop bending, shear and torsional stresses. Failure theories help assess components under combined loading.', keyPoints: ['Identify critical sections.', 'Understand shear-force and bending-moment diagrams.', 'Relate torque to shear stress.', 'Consider fatigue and stress concentration.'], formulas: ['For circular shafts: τ = Tr/J (elastic torsion assumptions).'], practicalApplication: 'Shaft, axle, beam and machine component design.' },
  ],
  'kinematics': [
    { title: 'Mechanisms and kinematic pairs', explanation: 'Kinematics of machinery studies motion without considering the forces causing it. Mechanisms guide or transmit motion through links and joints.', keyPoints: ['Identify links and kinematic pairs.', 'Distinguish lower and higher pairs.', 'Understand constrained motion.', 'Determine mobility using an appropriate criterion.'], practicalApplication: 'Four-bar linkages, slider-crank mechanisms and machine tools.' },
    { title: 'Velocity and acceleration analysis', explanation: 'Velocity and acceleration analysis determines how points and links move through a mechanism\'s cycle.', keyPoints: ['Use relative velocity concepts.', 'Construct vector diagrams where suitable.', 'Understand angular velocity and acceleration.', 'Check direction and units.'], practicalApplication: 'Engine mechanisms, pumps and automated machinery.' },
  ],
  'thermal': [
    { title: 'Boilers and thermal power systems', explanation: 'Thermal engineering studies equipment that converts heat into useful work or transfers thermal energy.', keyPoints: ['Understand boiler components and functions.', 'Recognise steam generation stages.', 'Compare basic power plant arrangements.', 'Consider efficiency and operating safety.'], practicalApplication: 'Steam plants, process heating and industrial utilities.' },
    { title: 'Compressors, engines and refrigeration', explanation: 'Compressors raise gas pressure, engines convert energy into work, and refrigeration systems transfer heat from low to high temperature.', keyPoints: ['Distinguish reciprocating and rotary compressors.', 'Understand engine operating principles.', 'Recognise refrigeration system components.', 'Consider performance and safety.'], practicalApplication: 'Automotive systems, HVAC and industrial compressed air.' },
  ],
  'dynamics': [
    { title: 'Dynamic force analysis and balancing', explanation: 'Dynamics of machinery examines forces and moments in moving machine parts, including unbalanced forces and couples.', keyPoints: ['Distinguish static and dynamic forces.', 'Understand balancing of rotating masses.', 'Consider reciprocating mass effects.', 'Relate vibration to unbalanced excitation.'], practicalApplication: 'Rotating machinery, engines and turbines.' },
    { title: 'Governors, gyroscopes and vibration', explanation: 'Governors regulate engine speed, gyroscopes respond to angular motion, and vibration analysis studies oscillatory behaviour.', keyPoints: ['Understand governor function and sensitivity.', 'Recognise gyroscopic couple effects.', 'Distinguish free and forced vibration.', 'Identify resonance and damping.'], formulas: ['For a simple undamped system: ωn = √(k/m)'], practicalApplication: 'Vehicle stability, rotating equipment and vibration isolation.' },
  ],
  'heat': [
    { title: 'Conduction, convection and radiation', explanation: 'Heat transfer occurs through conduction, convection and thermal radiation, each governed by different physical mechanisms.', keyPoints: ['Identify the dominant heat-transfer mode.', 'Understand thermal conductivity.', 'Relate convection to fluid motion.', 'Recognise surface temperature and emissivity effects.'], formulas: ['Fourier law in one dimension: q = −kA(dT/dx)'], practicalApplication: 'Thermal insulation, engines and electronic cooling.' },
    { title: 'Heat exchangers and applications', explanation: 'Heat exchangers transfer energy between fluids. Their performance depends on flow arrangement, area, temperature difference and fouling.', keyPoints: ['Compare parallel and counterflow arrangements.', 'Understand overall heat-transfer coefficient.', 'Recognise LMTD and effectiveness methods.', 'Consider pressure drop and fouling.'], practicalApplication: 'Boilers, condensers, radiators and process plants.' },
  ],
  'design': [
    { title: 'Design methodology and failure', explanation: 'Machine design converts functional requirements into safe, reliable and manufacturable components.', keyPoints: ['Define loads and operating conditions.', 'Select material and factor of safety.', 'Consider static and fatigue failure.', 'Account for manufacturability and maintenance.'], practicalApplication: 'Designing machine components for reliable service.' },
    { title: 'Design of common machine components', explanation: 'Machine elements such as fasteners, shafts, springs and bearings transmit loads and motion.', keyPoints: ['Understand load paths.', 'Use appropriate failure criteria.', 'Check dimensions and deflection.', 'Consider standardisation and assembly.'], practicalApplication: 'Mechanical power transmission and equipment design.' },
  ],
  'manufacturing-tech': [
    { title: 'Metrology and advanced machining', explanation: 'Manufacturing technology includes precision measurement and processes that achieve required geometry, tolerance and surface finish.', keyPoints: ['Understand limits, fits and tolerances.', 'Select suitable measuring instruments.', 'Compare conventional and non-conventional machining.', 'Consider tool wear and process capability.'], practicalApplication: 'Precision manufacturing and inspection.' },
    { title: 'Production systems and process planning', explanation: 'Process planning selects operations, machines, tools and sequences to produce components efficiently and consistently.', keyPoints: ['Read component drawings.', 'Choose a suitable process sequence.', 'Estimate cycle time and resources.', 'Apply quality and safety checks.'], practicalApplication: 'Production engineering and factory operations.' },
  ],
  'elements': [
    { title: 'Shafts, keys and couplings', explanation: 'Power-transmission elements carry torque and connect rotating components. Their design must consider strength, stiffness and alignment.', keyPoints: ['Determine torque and loading.', 'Check shaft strength and deflection.', 'Understand key and coupling functions.', 'Consider stress concentrations.'], practicalApplication: 'Gearboxes, pumps, motors and drive systems.' },
    { title: 'Gears, springs and bearings', explanation: 'Gears transmit motion and torque, springs store energy, and bearings support relative motion while reducing friction.', keyPoints: ['Understand gear terminology and ratios.', 'Compare spring types and loading.', 'Distinguish rolling and sliding bearings.', 'Consider lubrication and service life.'], practicalApplication: 'Transmission systems and rotating machinery.' },
  ],
  'rac': [
    { title: 'Refrigeration cycles and components', explanation: 'Refrigeration removes heat from a low-temperature space and rejects it to a higher-temperature environment.', keyPoints: ['Understand compressor, condenser, expansion device and evaporator.', 'Trace refrigerant flow.', 'Compare ideal and actual cycles.', 'Consider refrigerant safety and environmental impact.'], formulas: ['COP of refrigerator = refrigerating effect / work input'], practicalApplication: 'Cold storage, food preservation and process cooling.' },
    { title: 'Psychrometry and air conditioning', explanation: 'Psychrometry studies moist air properties. Air conditioning controls temperature, humidity, cleanliness and circulation.', keyPoints: ['Understand dry-bulb and wet-bulb temperatures.', 'Read psychrometric relationships.', 'Recognise sensible and latent heat.', 'Consider ventilation and indoor air quality.'], practicalApplication: 'Comfort HVAC and industrial air conditioning.' },
  ],
  'cadcam': [
    { title: 'Computer-aided design and modelling', explanation: 'CAD tools create, modify and document engineering geometry using sketches, constraints, features and assemblies.', keyPoints: ['Use fully constrained sketches where appropriate.', 'Understand parametric features.', 'Create and inspect assemblies.', 'Produce drawings with dimensions.'], practicalApplication: 'Product design, visualisation and engineering documentation.' },
    { title: 'Computer-aided manufacturing and CNC', explanation: 'CAM converts design geometry into manufacturing operations and machine instructions. CNC systems control machine tool motion.', keyPoints: ['Understand coordinate systems and tool paths.', 'Select tools and cutting parameters.', 'Recognise CNC program structure.', 'Simulate and verify before machining.'], practicalApplication: 'Automated machining and flexible manufacturing.' },
  ],
  'industrial': [
    { title: 'Work study and production planning', explanation: 'Industrial engineering improves productivity by analysing methods, work content, capacity and production flow.', keyPoints: ['Understand method study and time study.', 'Identify bottlenecks and waste.', 'Plan capacity and schedules.', 'Balance resources with demand.'], practicalApplication: 'Factory planning and operational improvement.' },
    { title: 'Quality, inventory and operations', explanation: 'Quality systems reduce variation and defects. Inventory methods balance availability, cost and working capital.', keyPoints: ['Understand quality assurance and control.', 'Use basic statistical quality concepts.', 'Classify and control inventory.', 'Apply continuous improvement.'], practicalApplication: 'Production control and supply chain operations.' },
  ],
  'fem': [
    { title: 'Finite element formulation', explanation: 'Finite element methods approximate engineering field problems by dividing a domain into smaller elements connected at nodes.', keyPoints: ['Understand nodes, elements and degrees of freedom.', 'Choose suitable element types.', 'Define material properties and boundary conditions.', 'Check mesh quality and convergence.'], practicalApplication: 'Stress, thermal and vibration analysis.' },
    { title: 'Modelling, solution and validation', explanation: 'A finite element solution requires a suitable model, solver settings and interpretation of results against physical expectations.', keyPoints: ['Apply loads and constraints realistically.', 'Review stress concentrations and singularities.', 'Perform mesh refinement checks.', 'Validate with theory or experiment.'], practicalApplication: 'Virtual testing and design verification.' },
  ],
  'robotics': [
    { title: 'Robot structure and kinematics', explanation: 'Robotics combines mechanical systems, electronics, sensing and control to perform programmed tasks.', keyPoints: ['Identify links, joints and degrees of freedom.', 'Understand coordinate frames.', 'Study forward and inverse kinematics.', 'Consider workspace and singularity.'], practicalApplication: 'Industrial arms, material handling and automation.' },
    { title: 'Sensors, actuators and control', explanation: 'Robot sensors measure system states, actuators create motion and controllers coordinate the required behaviour.', keyPoints: ['Compare actuator types.', 'Understand position and force sensing.', 'Recognise feedback control.', 'Consider safety and human-robot interaction.'], practicalApplication: 'Assembly, inspection and collaborative automation.' },
  ],
  'elective': [
    { title: 'Specialisation foundations', explanation: 'Elective subjects allow deeper study in a selected mechanical engineering area. Exact scope depends on the elective selected by the institution.', keyPoints: ['Read the approved course outline.', 'Identify prerequisite concepts.', 'Study current standards and technical literature.', 'Connect theory to an engineering case.'], practicalApplication: 'Focused technical knowledge and career specialisation.' },
    { title: 'Applied engineering case study', explanation: 'Apply elective concepts to a realistic mechanical engineering problem using stated assumptions, suitable analysis and critical review.', keyPoints: ['Define the problem and constraints.', 'Select appropriate methods and tools.', 'Validate results and assumptions.', 'Communicate findings clearly.'], practicalApplication: 'Engineering portfolio and professional development.' },
  ],
  'project': [
    { title: 'Problem definition and literature review', explanation: 'A project identifies an engineering problem, reviews existing work and defines objectives, scope and deliverables.', keyPoints: ['Write a clear problem statement.', 'Use credible and relevant sources.', 'Identify a gap or improvement opportunity.', 'Set measurable objectives.'], practicalApplication: 'Research, product development and problem framing.' },
    { title: 'Design, implementation and reporting', explanation: 'A project documents design decisions, methods, testing, results, limitations and conclusions for evaluation.', keyPoints: ['Explain design and methodology.', 'Present test results with units.', 'Discuss limitations honestly.', 'Link conclusions to project objectives.'], practicalApplication: 'Engineering design, teamwork and technical presentation.' },
  ],
};

const subjectRows = [
  { semester: '1-1', name: 'Mathematics-I', key: 'math', description: 'Mathematical foundations for engineering analysis, modelling and optimisation.' },
  { semester: '1-1', name: 'Engineering Physics', key: 'physics', description: 'Physical principles behind engineering materials, waves, optics and energy systems.' },
  { semester: '1-1', name: 'Communicative English', key: 'english', description: 'Technical reading, writing, speaking and professional communication.' },
  { semester: '1-1', name: 'Basic Mechanical Engineering', key: 'basic', description: 'Introduction to mechanical systems, engineering materials, manufacturing and energy conversion.' },
  { semester: '1-2', name: 'Mathematics-II', key: 'math', description: 'Integral calculus, differential equations and mathematical methods for engineering.' },
  { semester: '1-2', name: 'Engineering Chemistry', key: 'chem', description: 'Chemical principles related to water, corrosion, fuels, polymers and engineering materials.' },
  { semester: '1-2', name: 'Programming for Problem Solving', key: 'programming', description: 'Algorithms, programming fundamentals, debugging and computational thinking.' },
  { semester: '1-2', name: 'Engineering Graphics', key: 'graphics', description: 'Technical drawing, projections, dimensioning and CAD fundamentals.' },
  { semester: '2-1', name: 'Engineering Mechanics', key: 'mechanics', description: 'Statics and dynamics of particles and rigid bodies under applied forces.' },
  { semester: '2-1', name: 'Thermodynamics', key: 'thermo', description: 'Properties of pure substances, energy, first and second laws and thermodynamic cycles.' },
  { semester: '2-1', name: 'Material Science', key: 'materials', description: 'Structure, properties, processing and selection of engineering materials.' },
  { semester: '2-1', name: 'Manufacturing Processes', key: 'manufacturing', description: 'Foundry, forming, joining and machining processes used to manufacture components.' },
  { semester: '2-2', name: 'Fluid Mechanics', key: 'fluid', description: 'Fluid properties, fluid statics, flow kinematics, dynamics and pipe flow.' },
  { semester: '2-2', name: 'Strength of Materials', key: 'som', description: 'Stress, strain, deformation, bending, shear, torsion and material failure.' },
  { semester: '2-2', name: 'Kinematics of Machinery', key: 'kinematics', description: 'Mechanisms, links, joints, velocity and acceleration analysis.' },
  { semester: '2-2', name: 'Thermal Engineering', key: 'thermal', description: 'Heat engines, boilers, compressors, refrigeration and thermal power systems.' },
  { semester: '3-1', name: 'Dynamics of Machinery', key: 'dynamics', description: 'Dynamic forces, balancing, governors, gyroscopes and vibration of machinery.' },
  { semester: '3-1', name: 'Heat Transfer', key: 'heat', description: 'Conduction, convection, radiation, heat exchangers and thermal applications.' },
  { semester: '3-1', name: 'Machine Design', key: 'design', description: 'Design methodology, failure theories and design of machine elements.' },
  { semester: '3-1', name: 'Manufacturing Technology', key: 'manufacturing-tech', description: 'Advanced machining, metrology, production processes and manufacturing systems.' },
  { semester: '3-2', name: 'Design of Machine Elements', key: 'elements', description: 'Design and analysis of shafts, keys, couplings, springs, gears and bearings.' },
  { semester: '3-2', name: 'Refrigeration and Air Conditioning', key: 'rac', description: 'Refrigeration cycles, refrigerants, psychrometry and air-conditioning systems.' },
  { semester: '3-2', name: 'CAD/CAM', key: 'cadcam', description: 'Computer-aided design, modelling, manufacturing planning and CNC systems.' },
  { semester: '3-2', name: 'Industrial Engineering', key: 'industrial', description: 'Work study, production planning, quality, inventory and operations improvement.' },
  { semester: '4-1', name: 'Finite Element Methods', key: 'fem', description: 'Numerical modelling and analysis of engineering components using finite elements.' },
  { semester: '4-1', name: 'Robotics', key: 'robotics', description: 'Robot structure, kinematics, sensors, actuators, control and industrial applications.' },
  { semester: '4-1', name: 'Elective-I', key: 'elective', description: 'Specialised mechanical engineering elective; exact content depends on the selected course.' },
  { semester: '4-1', name: 'Elective-II', key: 'elective', description: 'Specialised mechanical engineering elective; exact content depends on the selected course.' },
  { semester: '4-2', name: 'Project Work', key: 'project', description: 'Engineering problem definition, literature review, design, implementation and reporting.' },
  { semester: '4-2', name: 'Professional Elective', key: 'elective', description: 'Advanced professional subject selected from the institution\'s approved elective list.' },
  { semester: '4-2', name: 'Open Elective', key: 'elective', description: 'Interdisciplinary subject selected from the institution\'s approved open elective list.' },
] as const;

const mechanical: TechnicalBranchContent = {
  branchId: 'mechanical',
  branchName: 'Mechanical Engineering',
  subjects: subjectRows.map((row, index) => makeSubject(`mechanical-${row.semester}-${index + 1}`, row.name, row.semester, row.description, topicBank[row.key])),
};

export default mechanical;