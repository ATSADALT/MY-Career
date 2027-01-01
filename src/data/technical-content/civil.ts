import type { TechnicalBranchContent, TechnicalChapter, TechnicalSubject } from './types';

// Civil Engineering learning library. Subject names follow the app's current subject list.
// This is a future-ready starter library, not a complete official university syllabus.
type SeedTopic = { title: string; explanation: string; keyPoints: string[]; formulas?: string[]; practicalApplication: string };

function chapter(id: string, title: string, description: string, seeds: SeedTopic[]): TechnicalChapter {
  return {
    id, title, importance: 'High', description,
    topics: seeds.map((t, i) => ({ id: `${id}-topic-${i + 1}`, title: t.title, explanation: t.explanation, keyPoints: t.keyPoints, ...(t.formulas ? { formulas: t.formulas } : {}), practicalApplication: t.practicalApplication })),
    shortQuestions: [`Define ${title.toLowerCase()}.`, `List the important principles of ${title.toLowerCase()}.`, `Mention two applications of ${title.toLowerCase()}.`],
    longQuestions: [`Explain the fundamental concepts and methods of ${title.toLowerCase()} with suitable examples.`, `Discuss engineering applications, assumptions and limitations of ${title.toLowerCase()}.`],
    mcqs: [{ question: `Which approach is most important when studying ${title.toLowerCase()}?`, options: ['Understand principles and assumptions', 'Memorise without context', 'Ignore units and checks', 'Skip applications'], answer: 'Understand principles and assumptions', explanation: 'Engineering methods require understanding of principles, assumptions and units.' }],
  };
}

function subject(id: string, name: string, semester: string, description: string, seeds: SeedTopic[]): TechnicalSubject {
  return { id, name, semester, branch: 'civil', description, chapters: [chapter(`${id}-chapter-1`, seeds[0].title, description, seeds), chapter(`${id}-chapter-2`, seeds[1].title, description, seeds)] };
}

const bank: Record<string, SeedTopic[]> = {
  mathematics: [
    { title: 'Core mathematical methods', explanation: 'Mathematics provides tools to model engineering systems. Identify the variables, assumptions and mathematical operations before solving a problem.', keyPoints: ['Write given data and required result.', 'Choose a suitable theorem or method.', 'Show intermediate steps.', 'Check dimensions and reasonableness.'], formulas: ['Use the appropriate differentiation or integration rule for the given function.'], practicalApplication: 'Mathematical modelling, structural calculations and optimisation.' },
    { title: 'Engineering applications', explanation: 'Translate practical situations into equations and interpret the mathematical result in context.', keyPoints: ['Define variables and units.', 'State assumptions.', 'Check limiting cases.', 'Interpret the result physically.'],  practicalApplication: 'Design calculations, measurements and numerical analysis.' },
  ],
  physics: [
    { title: 'Physical principles and laws', explanation: 'Engineering physics applies physical laws to explain materials, waves, light, energy and devices.', keyPoints: ['Identify the physical system.', 'State governing laws and assumptions.', 'Use consistent SI units.', 'Relate results to observable behaviour.'],  practicalApplication: 'Material testing, sensors, optical instruments and energy systems.' },
    { title: 'Measurement and laboratory methods', explanation: 'Reliable physical measurements require suitable instruments, calibration and awareness of uncertainty.', keyPoints: ['Understand instrument range and least count.', 'Record readings with units.', 'Identify sources of error.', 'Compare observations with theory.'],  practicalApplication: 'Laboratory testing and quality control.' },
  ],
  communication: [
    { title: 'Technical communication', explanation: 'Technical communication conveys information accurately to a defined audience through structured writing, speaking and visuals.', keyPoints: ['Set purpose and audience.', 'Organise content logically.', 'Use precise language.', 'Proofread facts and formatting.'],  practicalApplication: 'Reports, proposals, emails and presentations.' },
    { title: 'Professional speaking and writing', explanation: 'Professional communication includes meetings, interviews, presentations and formal correspondence.', keyPoints: ['Prepare a clear opening and conclusion.', 'Support statements with evidence.', 'Listen actively.', 'Adapt tone to context.'],  practicalApplication: 'Teamwork, client interaction and project coordination.' },
  ],
  civil: [
    { title: 'Civil engineering and infrastructure', explanation: 'Civil engineering plans, designs, constructs and maintains buildings, bridges, roads, dams and water systems.', keyPoints: ['Structural engineering concerns load-resisting systems.', 'Geotechnical engineering concerns soil and foundations.', 'Transportation engineering concerns movement.', 'Environmental engineering concerns water and waste.'],  practicalApplication: 'Safe and sustainable infrastructure.' },
    { title: 'Construction and surveying fundamentals', explanation: 'Construction turns drawings and specifications into built facilities. Surveying establishes positions, distances, directions and elevations.', keyPoints: ['Read drawings and dimensions.', 'Understand materials and building components.', 'Establish survey control.', 'Follow safety and quality procedures.'],  practicalApplication: 'Site layout and infrastructure construction.' },
  ],
  chemistry: [
    { title: 'Water and engineering chemistry', explanation: 'Engineering chemistry explains properties and processes relevant to water quality, materials and industrial systems.', keyPoints: ['Understand pH and dissolved constituents.', 'Distinguish types of water hardness.', 'Recognise corrosion mechanisms.', 'Select treatment based on water quality.'], formulas: ['Hardness is commonly reported as mg/L as CaCO3.'], practicalApplication: 'Concrete production, water treatment and environmental protection.' },
    { title: 'Materials and corrosion', explanation: 'Chemical reactions influence material durability, metal corrosion, coatings and environmental impacts.', keyPoints: ['Identify chemical causes of deterioration.', 'Understand protective coatings.', 'Consider material compatibility.', 'Minimise harmful discharges.'],  practicalApplication: 'Durability planning for reinforcement, pipelines and tanks.' },
  ],
  programming: [
    { title: 'Algorithms and programming fundamentals', explanation: 'Programming converts a problem into an ordered algorithm and a working program using variables, decisions, loops and functions.', keyPoints: ['Define inputs, processing and outputs.', 'Write an algorithm before coding.', 'Use meaningful variable names.', 'Test boundary and invalid inputs.'],  practicalApplication: 'Automating engineering calculations and data processing.' },
    { title: 'Testing and structured problem solving', explanation: 'Reliable programs decompose tasks, use suitable data structures and test outputs against expected results.', keyPoints: ['Break tasks into functions.', 'Choose suitable data types.', 'Trace logic and handle errors.', 'Document assumptions and tests.'],  practicalApplication: 'Engineering computation and design automation.' },
  ],
  graphics: [
    { title: 'Drawing standards and visualisation', explanation: 'Engineering graphics communicates shape and size using standard lines, scales, dimensions and views.', keyPoints: ['Use standard line types.', 'Choose a suitable scale.', 'Place dimensions clearly.', 'Keep drawings unambiguous.'],  practicalApplication: 'Building plans and construction documentation.' },
    { title: 'Projection and CAD fundamentals', explanation: 'Orthographic and pictorial projections represent three-dimensional objects on drawing sheets. CAD supports accurate drafting.', keyPoints: ['Understand front, top and side views.', 'Distinguish projection systems.', 'Use layers and drawing units.', 'Check dimensions before issue.'],  practicalApplication: 'Architectural and structural drawings.' },
  ],
  som: [
    { title: 'Stress, strain and elastic behaviour', explanation: 'Strength of materials studies how solid members resist loads and deform. Stress is internal force intensity; strain is deformation relative to original dimension.', keyPoints: ['Distinguish tensile, compressive and shear stress.', 'Understand elastic limit and Hooke\'s law.', 'Use consistent units and signs.', 'Check deformation as well as strength.'], formulas: ['Normal stress: σ = P/A', 'Normal strain: ε = δ/L', 'For linear elasticity: E = σ/ε'], practicalApplication: 'Assessment of beams, columns, ties and structural components.' },
    { title: 'Bending, shear and torsion', explanation: 'Members develop internal shear forces, bending moments and torsional moments under external actions.', keyPoints: ['Calculate support reactions first.', 'Construct shear-force and bending-moment diagrams.', 'Identify critical sections.', 'Check bending and torsional stresses.'], formulas: ['Bending equation: M/I = σ/y = E/R (within its assumptions).'], practicalApplication: 'Beam and shaft design.' },
  ],
  fluid: [
    { title: 'Fluid properties and hydrostatics', explanation: 'Fluid mechanics studies liquids and gases at rest and in motion. Properties include density, specific weight and viscosity.', keyPoints: ['Density is mass per unit volume.', 'Viscosity describes resistance to flow.', 'Pressure varies with depth in a stationary fluid.', 'Distinguish gauge and absolute pressure.'], formulas: ['Density: ρ = m/V', 'Hydrostatic gauge pressure: p = ρgh'], practicalApplication: 'Tanks, dams, pipelines and hydraulic structures.' },
    { title: 'Fluid flow and energy', explanation: 'Flow analysis uses continuity and energy principles to relate velocity, pressure, elevation and losses.', keyPoints: ['Distinguish steady and unsteady flow.', 'Apply continuity to conserve mass.', 'Account for head losses.', 'Check Reynolds number and flow regime.'], formulas: ['For incompressible flow: Q = AV'], practicalApplication: 'Water distribution and pipe networks.' },
  ],
  surveying: [
    { title: 'Survey measurements and control', explanation: 'Surveying establishes relative positions and elevations using linear, angular and levelling measurements.', keyPoints: ['Work from whole to part.', 'Establish control points.', 'Use appropriate instruments.', 'Check closures and record observations.'],  practicalApplication: 'Land mapping, road alignment and setting out.' },
    { title: 'Levelling and mapping', explanation: 'Levelling determines elevation differences. Mapping combines field measurements to represent terrain and site features.', keyPoints: ['Understand benchmarks and reduced levels.', 'Record BS, IS and FS.', 'Check arithmetic closure.', 'Choose suitable contour intervals.'], formulas: ['HI = RL of known point + BS', 'RL = HI − staff reading'], practicalApplication: 'Drainage gradients, earthwork and building levels.' },
  ],
  materials: [
    { title: 'Construction materials and properties', explanation: 'Materials are selected by considering strength, durability, workability, availability, cost and environmental impact.', keyPoints: ['Understand cement, aggregates, bricks, stone, steel and timber.', 'Assess quality through tests.', 'Store materials correctly.', 'Match material to exposure and use.'],  practicalApplication: 'Material selection and quality control.' },
    { title: 'Building components and methods', explanation: 'Buildings combine foundations, walls, columns, beams, slabs, roofs and finishes into a functional system.', keyPoints: ['Understand load paths.', 'Coordinate drawings and specifications.', 'Use correct construction sequence.', 'Provide workmanship checks.'],  practicalApplication: 'Residential, commercial and public building construction.' },
  ],
  structures: [
    { title: 'Structural systems and load paths', explanation: 'Structural analysis determines reactions, internal forces and deformations caused by loads and support conditions.', keyPoints: ['Identify supports and degrees of freedom.', 'Apply equilibrium equations.', 'Distinguish determinate and indeterminate structures.', 'Use compatibility where required.'], formulas: ['For planar equilibrium: ΣFx = 0, ΣFy = 0, ΣM = 0'], practicalApplication: 'Beams, trusses, frames and bridges.' },
    { title: 'Analysis methods and deflection', explanation: 'Analysis methods estimate internal actions and deflections. Selection depends on structural form, loading and boundary conditions.', keyPoints: ['Draw free-body diagrams.', 'Use consistent sign conventions.', 'Check equilibrium and compatibility.', 'Interpret serviceability deflection.'],  practicalApplication: 'Safe and serviceable structural design.' },
  ],
  geotech: [
    { title: 'Soil identification and index properties', explanation: 'Geotechnical engineering studies soil as an engineering material. Classification tests describe grain size and consistency.', keyPoints: ['Distinguish gravel, sand, silt and clay.', 'Understand water content and density.', 'Use Atterberg limits for fine soils.', 'Relate classification to behaviour.'], formulas: ['Water content = (mass of water / mass of dry soil) × 100%'], practicalApplication: 'Site investigation and foundation assessment.' },
    { title: 'Compaction, permeability and shear strength', explanation: 'Soil response depends on density, drainage and applied stress. Laboratory and field tests estimate these properties.', keyPoints: ['Understand optimum moisture content.', 'Distinguish permeability from strength.', 'Recognise effective stress.', 'Select suitable tests.'],  practicalApplication: 'Embankments, pavement subgrades and foundations.' },
  ],
  hydraulics: [
    { title: 'Open-channel flow', explanation: 'Open-channel flow has a free surface exposed to atmospheric pressure. Behaviour depends on geometry, slope, roughness and discharge.', keyPoints: ['Distinguish uniform and non-uniform flow.', 'Understand specific energy and critical flow.', 'Estimate depth and velocity.', 'Consider erosion and sedimentation.'],  practicalApplication: 'Canals, drains and stormwater channels.' },
    { title: 'Hydraulic machines', explanation: 'Pumps add energy to fluids while turbines extract energy. Performance depends on head, discharge and efficiency.', keyPoints: ['Distinguish pumps and turbines.', 'Understand head and efficiency.', 'Read characteristic curves.', 'Consider cavitation.'], formulas: ['Hydraulic power: P = ρgQH'], practicalApplication: 'Water supply, irrigation and hydropower.' },
  ],
  concrete: [
    { title: 'Concrete ingredients and fresh properties', explanation: 'Concrete combines binder, aggregates, water and sometimes admixtures. Fresh concrete must be workable and cohesive.', keyPoints: ['Understand cement and aggregate properties.', 'Water-binder ratio influences performance.', 'Assess workability with tests.', 'Avoid segregation and bleeding.'], formulas: ['Water-cement ratio = mass of water / mass of cement'], practicalApplication: 'Concrete proportioning and quality control.' },
    { title: 'Hardened concrete and durability', explanation: 'Hardened concrete performance includes strength, permeability, shrinkage and resistance to environmental exposure.', keyPoints: ['Curing supports hydration.', 'Strength depends on materials and workmanship.', 'Design for exposure and durability.', 'Test to verify performance.'],  practicalApplication: 'Durable buildings, bridges and infrastructure.' },
  ],
  rcc: [
    { title: 'Reinforced concrete design principles', explanation: 'RCC combines concrete, strong in compression, with reinforcement that carries tensile forces. Design checks address strength and serviceability.', keyPoints: ['Understand limit-state concepts.', 'Identify loads and load paths.', 'Check flexure, shear and serviceability.', 'Provide anchorage and detailing.'],  practicalApplication: 'Beams, slabs, columns and footings.' },
    { title: 'Member design and detailing', explanation: 'RCC design uses section analysis, reinforcement calculations and detailing rules for ductile, constructible behaviour.', keyPoints: ['Distinguish singly and doubly reinforced sections.', 'Understand one-way and two-way slabs.', 'Check column axial load and moments.', 'Follow applicable current design codes.'],  practicalApplication: 'Safe reinforced concrete structures.' },
  ],
  transport: [
    { title: 'Highway planning and geometric design', explanation: 'Transportation engineering plans and designs systems for safe and efficient movement of people and goods.', keyPoints: ['Understand road classification and alignment.', 'Consider design speed and sight distance.', 'Provide suitable curves and gradients.', 'Integrate road-user safety.'],  practicalApplication: 'Highways and urban streets.' },
    { title: 'Pavements and traffic engineering', explanation: 'Pavement design considers traffic, subgrade, materials and drainage. Traffic engineering studies flow and safety.', keyPoints: ['Distinguish flexible and rigid pavements.', 'Understand pavement layers.', 'Measure traffic volume and speed.', 'Use safety audits and traffic control.'],  practicalApplication: 'Road design, maintenance and traffic management.' },
  ],
  environment: [
    { title: 'Water supply and treatment', explanation: 'Environmental engineering protects public health through safe water supply, treatment and monitoring.', keyPoints: ['Estimate demand and source reliability.', 'Understand sedimentation, filtration and disinfection.', 'Monitor water quality.', 'Protect distribution from contamination.'],  practicalApplication: 'Municipal water supply.' },
    { title: 'Wastewater and solid waste', explanation: 'Wastewater treatment reduces pollutants before discharge or reuse. Solid waste management covers collection, segregation and disposal.', keyPoints: ['Understand primary and secondary treatment.', 'Recognise sludge handling.', 'Prioritise waste minimisation.', 'Follow environmental standards.'],  practicalApplication: 'Sewage treatment and pollution control.' },
  ],
  steel: [
    { title: 'Steel member design', explanation: 'Steel design checks members and connections for strength, stability and serviceability.', keyPoints: ['Understand tension and compression members.', 'Check buckling and slenderness.', 'Assess bending and shear resistance.', 'Use current design codes.'],  practicalApplication: 'Industrial buildings, trusses, towers and bridges.' },
    { title: 'Connections and detailing', explanation: 'Connections transfer forces between members. Design considers force transfer, ductility, fabrication and erection.', keyPoints: ['Understand bolted and welded connections.', 'Identify connection load paths.', 'Check limit states and detailing.', 'Consider corrosion protection.'],  practicalApplication: 'Fabrication and erection of steel structures.' },
  ],
  water: [
    { title: 'Hydrology and runoff', explanation: 'Hydrology studies the occurrence and movement of water. Engineering hydrology estimates runoff and water availability.', keyPoints: ['Understand the hydrologic cycle.', 'Analyse rainfall and catchments.', 'Estimate runoff and flood peaks.', 'Use reliable data and assumptions.'],  practicalApplication: 'Drainage and flood studies.' },
    { title: 'Irrigation and water planning', explanation: 'Water resources engineering plans storage, conveyance and distribution for agriculture, cities, industry and ecosystems.', keyPoints: ['Understand crop water requirements.', 'Study canals and reservoirs.', 'Consider losses and operating rules.', 'Balance demand and environmental needs.'],  practicalApplication: 'Irrigation schemes and integrated water management.' },
  ],
  estimation: [
    { title: 'Quantity surveying and measurement', explanation: 'Estimation determines quantities of materials and work from drawings, specifications and measurement rules.', keyPoints: ['Read drawings and specifications.', 'Break work into measurable items.', 'Use consistent units.', 'Check dimensions and arithmetic.'],  practicalApplication: 'Tendering, budgeting and construction planning.' },
    { title: 'Rate analysis and costing', explanation: 'Rate analysis builds unit rates from materials, labour, equipment, transport and overheads.', keyPoints: ['Use current local resource rates.', 'Account for labour productivity.', 'Include equipment and wastage.', 'State assumptions and pricing date.'],  practicalApplication: 'Project budgets, bids and cost control.' },
  ],
  foundation: [
    { title: 'Bearing capacity and settlement', explanation: 'Foundation engineering transfers structural loads safely to soil or rock while controlling settlement and stability.', keyPoints: ['Assess soil profile and groundwater.', 'Estimate bearing resistance appropriately.', 'Check total and differential settlement.', 'Consider adjacent structures.'],  practicalApplication: 'Foundation selection and sizing.' },
    { title: 'Shallow and deep foundations', explanation: 'Shallow foundations transfer loads near ground level; deep foundations transfer loads to deeper strata or mobilise shaft resistance.', keyPoints: ['Compare isolated, strip, combined and raft foundations.', 'Understand piles and drilled shafts.', 'Select based on loads and ground conditions.', 'Consider group effects and construction quality.'],  practicalApplication: 'Buildings and infrastructure on varied ground.' },
  ],
  advanced: [
    { title: 'Advanced structural systems', explanation: 'Advanced structural design considers complex load paths, robustness, serviceability and constructability.', keyPoints: ['Model realistic support and loading.', 'Understand system-level behaviour.', 'Check stability and serviceability.', 'Coordinate analysis and detailing.'],  practicalApplication: 'Long-span buildings and complex infrastructure.' },
    { title: 'Design verification and detailing', explanation: 'Design verification reviews assumptions, calculations, drawings and details for a coherent and safe design.', keyPoints: ['Maintain traceable calculations.', 'Check governing load combinations.', 'Review reinforcement or connection details.', 'Arrange independent checks for critical designs.'],  practicalApplication: 'Professional design and project review.' },
  ],
  management: [
    { title: 'Planning and scheduling', explanation: 'Construction management coordinates scope, time, cost, quality, resources and risks.', keyPoints: ['Define work breakdown structure.', 'Develop schedules and dependencies.', 'Track progress against baseline.', 'Manage changes and constraints.'],  practicalApplication: 'Project delivery and control.' },
    { title: 'Contracts, quality and safety', explanation: 'Project delivery requires contract administration, quality assurance, risk management and safe work systems.', keyPoints: ['Understand contract roles and records.', 'Prepare inspection and test plans.', 'Identify hazards and controls.', 'Document corrective action.'],  practicalApplication: 'Construction sites and project management.' },
  ],
  elective: [
    { title: 'Specialisation foundations', explanation: 'Electives allow deeper study in a chosen civil engineering area. Exact scope depends on the elective selected by the institution.', keyPoints: ['Read the approved course outline.', 'Identify prerequisite concepts.', 'Study current standards and literature.', 'Connect theory to a case study.'],  practicalApplication: 'Focused civil engineering career development.' },
    { title: 'Applied case study', explanation: 'Apply elective concepts to a realistic problem using stated assumptions, suitable calculations and critical review.', keyPoints: ['Define problem and constraints.', 'Select appropriate methods.', 'Validate results and assumptions.', 'Communicate findings clearly.'],  practicalApplication: 'Technical portfolio and professional specialisation.' },
  ],
  project: [
    { title: 'Problem definition and literature review', explanation: 'A project identifies a practical engineering problem, reviews existing work and defines objectives and scope.', keyPoints: ['Write a clear problem statement.', 'Use credible sources.', 'Identify a knowledge or practice gap.', 'Set measurable objectives.'],  practicalApplication: 'Research and problem framing.' },
    { title: 'Methodology, results and reporting', explanation: 'A sound project documents methods, data, analysis, limitations and conclusions so the work can be evaluated.', keyPoints: ['Explain methods and data sources.', 'Present results with units.', 'Discuss limitations honestly.', 'Link conclusions to objectives.'],  practicalApplication: 'Engineering analysis, teamwork and presentation.' },
  ],
};

const subjectRows = [
  { semester: '1-1', name: 'Mathematics-I', key: 'mathematics', description: 'Calculus, matrices and linear algebra for engineering modelling.' },
  { semester: '1-1', name: 'Engineering Physics', key: 'physics', description: 'Physical principles, materials, waves, optics and engineering devices.' },
  { semester: '1-1', name: 'Communicative English', key: 'communication', description: 'Technical reading, writing, speaking and professional communication.' },
  { semester: '1-1', name: 'Basic Civil Engineering', key: 'civil', description: 'Civil infrastructure, construction materials, surveying and building components.' },
  { semester: '1-2', name: 'Mathematics-II', key: 'mathematics', description: 'Integral calculus, differential equations and vector calculus.' },
  { semester: '1-2', name: 'Engineering Chemistry', key: 'chemistry', description: 'Water chemistry, corrosion, materials and sustainable processes.' },
  { semester: '1-2', name: 'Programming for Problem Solving', key: 'programming', description: 'Algorithms, programming fundamentals, debugging and computational thinking.' },
  { semester: '1-2', name: 'Engineering Graphics', key: 'graphics', description: 'Technical drawing, scales, projections and CAD fundamentals.' },
  { semester: '2-1', name: 'Strength of Materials', key: 'som', description: 'Stress, strain, deformation, bending, shear and torsion.' },
  { semester: '2-1', name: 'Fluid Mechanics', key: 'fluid', description: 'Fluid properties, hydrostatics, flow and pipe systems.' },
  { semester: '2-1', name: 'Surveying', key: 'surveying', description: 'Distance, angle, elevation measurement and mapping.' },
  { semester: '2-1', name: 'Building Materials and Construction', key: 'materials', description: 'Construction materials, building components and construction methods.' },
  { semester: '2-2', name: 'Structural Analysis', key: 'structures', description: 'Analysis of determinate and indeterminate structures.' },
  { semester: '2-2', name: 'Geotechnical Engineering', key: 'geotech', description: 'Soil properties, classification, seepage, compaction and shear strength.' },
  { semester: '2-2', name: 'Hydraulics and Hydraulic Machines', key: 'hydraulics', description: 'Open-channel flow, turbines, pumps and hydraulic energy systems.' },
  { semester: '2-2', name: 'Concrete Technology', key: 'concrete', description: 'Concrete ingredients, fresh and hardened properties, mix design and durability.' },
  { semester: '3-1', name: 'Design of Reinforced Concrete Structures', key: 'rcc', description: 'Design principles for reinforced concrete beams, slabs, columns and footings.' },
  { semester: '3-1', name: 'Transportation Engineering', key: 'transport', description: 'Highway planning, geometric design, pavements and traffic engineering.' },
  { semester: '3-1', name: 'Environmental Engineering', key: 'environment', description: 'Water supply, wastewater treatment, solid waste and pollution control.' },
  { semester: '3-1', name: 'Geotechnical Engineering-II', key: 'geotech', description: 'Advanced soil behaviour, earth pressure, slope stability and site investigation.' },
  { semester: '3-2', name: 'Design of Steel Structures', key: 'steel', description: 'Steel tension and compression members, beams, connections and detailing.' },
  { semester: '3-2', name: 'Water Resources Engineering', key: 'water', description: 'Hydrology, irrigation, reservoirs, canals and water planning.' },
  { semester: '3-2', name: 'Estimation and Costing', key: 'estimation', description: 'Quantity surveying, rate analysis, specifications and cost estimation.' },
  { semester: '3-2', name: 'Foundation Engineering', key: 'foundation', description: 'Shallow and deep foundations, bearing capacity and settlement.' },
  { semester: '4-1', name: 'Advanced Structural Design', key: 'advanced', description: 'Advanced structural systems, design checks, detailing and performance.' },
  { semester: '4-1', name: 'Construction Management', key: 'management', description: 'Planning, scheduling, resources, contracts, quality and safety.' },
  { semester: '4-1', name: 'Elective-I', key: 'elective', description: 'Specialised civil engineering elective; exact content depends on college selection.' },
  { semester: '4-1', name: 'Elective-II', key: 'elective', description: 'Specialised civil engineering elective; exact content depends on college selection.' },
  { semester: '4-2', name: 'Project Work', key: 'project', description: 'Engineering problem definition, literature review, methodology and reporting.' },
  { semester: '4-2', name: 'Professional Elective', key: 'elective', description: 'Advanced professional subject selected from the institution\'s approved list.' },
  { semester: '4-2', name: 'Open Elective', key: 'elective', description: 'Interdisciplinary subject selected from the institution\'s approved list.' },
] as const;

const civil: TechnicalBranchContent = {
  branchId: 'civil',
  branchName: 'Civil Engineering',
  subjects: subjectRows.map((row, index) => subject(`civil-${row.semester}-${index + 1}`, row.name, row.semester, row.description, bank[row.key])),
};

export default civil;