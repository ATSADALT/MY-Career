import type { TechnicalBranchContent, TechnicalChapter, TechnicalSubject } from './types';

/**
 * MY CAREER – CSE Semesters 1-1 through 4-2 learning content.
 * Includes five units per subject, topic explanations, key points, formulas,
 * practical applications, short questions, long questions and MCQs.
 *
 * Note: This is a detailed study-content pack, not a certified copy of the
 * JNTUK R23 syllabus. Compare unit titles with the latest college syllabus.
 */

type TopicSeed = {
  title: string;
  explanation: string;
  keyPoints: string[];
  formulas?: string[];
  practicalApplication: string;
};

type UnitSeed = {
  title: string;
  description: string;
  topics: TopicSeed[];
  shortQuestions: string[];
  longQuestions: string[];
  mcqs: Array<{
    question: string;
    options: string[];
    answer: string;
    explanation: string;
  }>;
};

function makeChapter(subjectId: string, unit: UnitSeed, unitIndex: number): TechnicalChapter {
  const id = `${subjectId}-unit-${unitIndex + 1}`;
  return {
    id,
    title: `Unit ${unitIndex + 1}: ${unit.title}`,
    importance: 'High',
    description: unit.description,
    topics: unit.topics.map((topic, index) => ({
      id: `${id}-topic-${index + 1}`,
      title: topic.title,
      explanation: topic.explanation,
      keyPoints: topic.keyPoints,
      ...(topic.formulas ? { formulas: topic.formulas } : {}),
      practicalApplication: topic.practicalApplication,
    })),
    shortQuestions: unit.shortQuestions,
    longQuestions: unit.longQuestions,
    mcqs: unit.mcqs,
  };
}

function makeSubject(
  id: string,
  name: string,
  description: string,
  units: UnitSeed[],
  semester: string = '1-1',
): TechnicalSubject {
  return {
    id,
    name,
    semester,
    branch: 'cse',
    description,
    chapters: units.map((unit, index) => makeChapter(id, unit, index)),
  };
}

const mathematicsUnits: UnitSeed[] = [
  {
    title: 'Matrices',
    description: 'Matrices, determinants, rank, inverse and systems of linear equations.',
    topics: [
      {
        title: 'Matrix operations and special matrices',
        explanation: 'A matrix is a rectangular arrangement of numbers in rows and columns. Matrices are used to represent and solve systems of linear equations. Addition and subtraction require equal dimensions; multiplication is defined when the number of columns of the first matrix equals the number of rows of the second.',
        keyPoints: ['Identify order as rows × columns.', 'Know zero, identity, diagonal, scalar and triangular matrices.', 'Matrix multiplication is generally not commutative.', 'Transpose interchanges rows and columns.'],
        formulas: ['(A + B)ᵀ = Aᵀ + Bᵀ', '(AB)ᵀ = BᵀAᵀ'],
        practicalApplication: 'Computer graphics transformations, data tables and solving engineering systems.',
      },
      {
        title: 'Determinants, inverse and rank',
        explanation: 'The determinant is a scalar associated with a square matrix. A non-zero determinant indicates that the matrix is invertible. Rank is the maximum number of linearly independent rows or columns and helps determine consistency of linear systems.',
        keyPoints: ['Evaluate determinants using suitable row or column expansion.', 'A square matrix is singular when its determinant is zero.', 'Find an inverse using adjoint or elementary row operations.', 'Use row-echelon form to determine rank.'],
        formulas: ['A⁻¹ = adj(A) / |A|, when |A| ≠ 0', 'For a 2 × 2 matrix: |a b; c d| = ad − bc'],
        practicalApplication: 'Solving simultaneous equations, graphics and numerical modelling.',
      },
    ],
    shortQuestions: ['Define a matrix and state its order.', 'What is an identity matrix?', 'Define determinant and singular matrix.', 'What is the rank of a matrix?', 'State the condition for existence of an inverse.', 'Define transpose of a matrix.'],
    longQuestions: ['Explain matrix operations and illustrate multiplication with an example.', 'Find the inverse of a non-singular matrix using the adjoint method.', 'Explain elementary transformations and determine the rank of a matrix.', 'Discuss consistency of a system of linear equations using rank.'],
    mcqs: [
      { question: 'The order of a matrix with 3 rows and 2 columns is:', options: ['2 × 3', '3 × 2', '3 × 3', '2 × 2'], answer: '3 × 2', explanation: 'Matrix order is written as rows × columns.' },
      { question: 'A square matrix is singular if its determinant is:', options: ['One', 'Non-zero', 'Zero', 'Negative only'], answer: 'Zero', explanation: 'A zero determinant means the matrix has no inverse.' },
      { question: 'The transpose of AB is:', options: ['AᵀBᵀ', 'BᵀAᵀ', 'AB', 'BA'], answer: 'BᵀAᵀ', explanation: 'Transposition reverses the order of a matrix product.' },
    ],
  },
  {
    title: 'Eigenvalues and Eigenvectors',
    description: 'Characteristic equations, eigenvalues, eigenvectors and diagonalisation.',
    topics: [
      {
        title: 'Eigenvalues and characteristic equation',
        explanation: 'For a square matrix A, a non-zero vector x is an eigenvector if multiplication by A changes only its scale. The scale factor is the eigenvalue. Eigenvalues are obtained by solving the characteristic equation.',
        keyPoints: ['Start from Ax = λx.', 'Rearrange to (A − λI)x = 0.', 'Solve det(A − λI) = 0.', 'Substitute each eigenvalue to find its eigenvectors.'],
        formulas: ['det(A − λI) = 0', 'Ax = λx'],
        practicalApplication: 'Vibration analysis, principal component analysis and stability studies.',
      },
      {
        title: 'Diagonalisation and properties',
        explanation: 'A matrix is diagonalizable when it has enough linearly independent eigenvectors to form a basis. Diagonal form can simplify powers of matrices and some differential-equation calculations.',
        keyPoints: ['Form P using independent eigenvectors.', 'Construct diagonal matrix D from eigenvalues.', 'Check A = PDP⁻¹.', 'Repeated eigenvalues require checking independent eigenvectors.'],
        formulas: ['A = PDP⁻¹', 'Aⁿ = PDⁿP⁻¹, when diagonalisation is valid'],
        practicalApplication: 'Efficient matrix computation and dynamic-system analysis.',
      },
    ],
    shortQuestions: ['Define eigenvalue and eigenvector.', 'What is a characteristic equation?', 'What is a diagonal matrix?', 'State the condition for diagonalisation.', 'What is an eigenbasis?'],
    longQuestions: ['Find the eigenvalues and eigenvectors of a given 2 × 2 matrix.', 'Explain diagonalisation and verify A = PDP⁻¹ for an example.', 'Discuss important properties of eigenvalues and their applications.'],
    mcqs: [
      { question: 'The characteristic equation of A is:', options: ['det(A + λI) = 0', 'det(A − λI) = 0', 'det(A) = λ', 'Aλ = I'], answer: 'det(A − λI) = 0', explanation: 'Eigenvalues make A − λI singular.' },
      { question: 'An eigenvector must be:', options: ['The zero vector', 'A non-zero vector', 'A scalar only', 'A determinant'], answer: 'A non-zero vector', explanation: 'The zero vector cannot define an eigenvector direction.' },
    ],
  },
  {
    title: 'Differential Calculus',
    description: 'Limits, continuity, differentiation and applications of derivatives.',
    topics: [
      {
        title: 'Limits and continuity',
        explanation: 'A limit describes the value approached by a function as its input approaches a point. A function is continuous at a point when its value exists there and equals the limit from both sides.',
        keyPoints: ['Evaluate left-hand and right-hand limits.', 'Check whether the function is defined at the point.', 'Continuity requires equal one-sided limits and function value.', 'Recognise removable and jump discontinuities.'],
        formulas: ['Continuity at x = a: lim(x→a) f(x) = f(a)'],
        practicalApplication: 'Understanding smooth models, numerical methods and physical quantities.',
      },
      {
        title: 'Differentiation and applications',
        explanation: 'The derivative measures instantaneous rate of change and the slope of a tangent. Derivatives are used to find stationary points, optimise quantities and study how one variable responds to another.',
        keyPoints: ['Apply product, quotient and chain rules.', 'Use implicit differentiation when variables are related.', 'Find critical points by setting the first derivative to zero.', 'Use derivative tests to classify extrema.'],
        formulas: ['d(xⁿ)/dx = nxⁿ⁻¹', '(uv)′ = u′v + uv′', '(u/v)′ = (u′v − uv′)/v²'],
        practicalApplication: 'Optimisation, velocity and acceleration, and sensitivity analysis.',
      },
    ],
    shortQuestions: ['Define a limit.', 'What is continuity?', 'Define derivative.', 'State the product rule.', 'What is a stationary point?', 'Distinguish local maximum and minimum.'],
    longQuestions: ['Explain continuity and discuss types of discontinuities with examples.', 'Differentiate functions using product, quotient and chain rules.', 'Explain applications of derivatives in maxima and minima problems.', 'Solve an optimisation problem using differential calculus.'],
    mcqs: [
      { question: 'The derivative represents:', options: ['Area only', 'Instantaneous rate of change', 'A constant matrix', 'Probability'], answer: 'Instantaneous rate of change', explanation: 'The derivative measures the local rate of change of a function.' },
      { question: 'At an interior differentiable local extremum, a necessary condition is:', options: ['f′(x) = 0', 'f(x) = 0 always', 'f″(x) = 0 always', 'x = 0'], answer: 'f′(x) = 0', explanation: 'A differentiable interior extremum has zero first derivative.' },
    ],
  },
  {
    title: 'Integral Calculus',
    description: 'Indefinite and definite integration, methods of integration and applications.',
    topics: [
      {
        title: 'Indefinite integration',
        explanation: 'Integration reverses differentiation and represents a family of antiderivatives. The constant of integration is included because derivatives of constants are zero.',
        keyPoints: ['Use standard integration formulas.', 'Choose substitution for composite expressions.', 'Apply integration by parts to suitable products.', 'Use partial fractions for rational functions.'],
        formulas: ['∫xⁿ dx = xⁿ⁺¹/(n+1) + C, n ≠ −1', '∫u dv = uv − ∫v du'],
        practicalApplication: 'Recovering position from velocity and evaluating accumulated quantities.',
      },
      {
        title: 'Definite integrals and applications',
        explanation: 'A definite integral gives signed accumulation over an interval. Geometrically, it can represent area under a curve when the integrand is non-negative.',
        keyPoints: ['Use limits of integration.', 'Apply the fundamental theorem of calculus.', 'Split intervals when the function changes sign.', 'Interpret the units of an accumulated quantity.'],
        formulas: ['∫ₐᵇ f(x) dx = F(b) − F(a)', 'Area = ∫ₐᵇ f(x) dx, when f(x) ≥ 0'],
        practicalApplication: 'Area, work, accumulated distance and signal processing.',
      },
    ],
    shortQuestions: ['Define antiderivative.', 'Why is the constant of integration required?', 'State integration by parts.', 'Define a definite integral.', 'State the fundamental theorem of calculus.'],
    longQuestions: ['Evaluate integrals using substitution and integration by parts.', 'Explain partial-fraction integration with a worked example.', 'State and explain the fundamental theorem of calculus.', 'Find the area bounded by a curve and specified limits.'],
    mcqs: [
      { question: 'The integral of xⁿ for n ≠ −1 is:', options: ['xⁿ⁻¹ + C', 'xⁿ⁺¹/(n+1) + C', 'nxⁿ + C', 'ln x + C'], answer: 'xⁿ⁺¹/(n+1) + C', explanation: 'This is the power rule for integration.' },
      { question: 'The constant C in indefinite integration is called:', options: ['Eigenvalue', 'Constant of integration', 'Limit', 'Determinant'], answer: 'Constant of integration', explanation: 'All antiderivatives differ by an additive constant.' },
    ],
  },
  {
    title: 'Multivariable Calculus',
    description: 'Partial derivatives, total derivatives, maxima and minima of functions of several variables.',
    topics: [
      {
        title: 'Partial and total derivatives',
        explanation: 'A function of several variables can change with each independent variable. A partial derivative measures change with respect to one variable while holding the others constant. The total differential combines the contributions of small changes in all variables.',
        keyPoints: ['Keep other variables constant for a partial derivative.', 'Use chain rule for dependent variables.', 'Interpret partial derivatives as rates of change.', 'Use total differentials for approximations.'],
        formulas: ['dz = (∂z/∂x)dx + (∂z/∂y)dy'],
        practicalApplication: 'Sensitivity analysis, machine learning and physical modelling.',
      },
      {
        title: 'Maxima, minima and constrained optimisation',
        explanation: 'For functions of two variables, stationary points occur when both first partial derivatives are zero. The second-derivative test helps classify a stationary point. Constraints can be handled using Lagrange multipliers.',
        keyPoints: ['Solve fx = 0 and fy = 0.', 'Evaluate second partial derivatives.', 'Use the Hessian determinant test.', 'Use a Lagrange multiplier for equality constraints.'],
        formulas: ['D = fxx fyy − (fxy)²', '∇f = λ∇g for constraint g(x,y)=0'],
        practicalApplication: 'Resource allocation, design optimisation and model fitting.',
      },
    ],
    shortQuestions: ['Define a partial derivative.', 'What is a total differential?', 'Define a stationary point for a two-variable function.', 'What is a Hessian matrix?', 'State the idea of Lagrange multipliers.'],
    longQuestions: ['Explain partial differentiation and total differentiation with examples.', 'Find and classify stationary points of a function of two variables.', 'Explain constrained optimisation using Lagrange multipliers.', 'Discuss applications of multivariable calculus in engineering.'],
    mcqs: [
      { question: 'In ∂f/∂x, which variable is differentiated?', options: ['Every variable equally', 'x, holding other independent variables fixed', 'Only the constant', 'No variable'], answer: 'x, holding other independent variables fixed', explanation: 'That is the definition of a partial derivative.' },
      { question: 'The Hessian is formed from:', options: ['First-order constants only', 'Second-order partial derivatives', 'Matrix determinants only', 'Integration limits'], answer: 'Second-order partial derivatives', explanation: 'The Hessian collects second-order partial derivatives.' },
    ],
  },
];

const physicsUnits: UnitSeed[] = [
  {
    title: 'Wave Optics',
    description: 'Wave nature of light, interference, diffraction and polarisation.',
    topics: [
      { title: 'Interference of light', explanation: 'Interference occurs when coherent light waves superpose. Depending on their phase difference, the resultant intensity may be reinforced or reduced. Young’s double-slit experiment demonstrates the formation of bright and dark fringes.', keyPoints: ['Coherent sources maintain a fixed phase relationship.', 'Constructive interference gives bright fringes.', 'Destructive interference gives dark fringes.', 'Fringe width increases with wavelength and screen distance.'], formulas: ['Bright: path difference = nλ', 'Dark: path difference = (n + 1/2)λ', 'Fringe width β = λD/d'], practicalApplication: 'Interferometers, thin-film coatings and precision measurement.' },
      { title: 'Diffraction and polarisation', explanation: 'Diffraction is the spreading of waves around obstacles or through narrow apertures. Polarisation describes restricting light vibrations to a particular direction and demonstrates the transverse nature of light.', keyPoints: ['Single-slit diffraction produces a central maximum.', 'Diffraction becomes significant when aperture size is comparable to wavelength.', 'Polarisation selects a vibration direction.', 'Malus law relates transmitted intensity to analyser angle.'], formulas: ['Single-slit minima: a sinθ = mλ', 'Malus law: I = I₀ cos²θ'], practicalApplication: 'Optical instruments, displays, glare reduction and spectroscopy.' },
    ],
    shortQuestions: ['Define coherent sources.', 'What is interference?', 'Define fringe width.', 'What is diffraction?', 'What is polarisation?', 'State Malus law.'],
    longQuestions: ['Explain Young’s double-slit experiment and derive the expression for fringe width.', 'Discuss single-slit diffraction and the conditions for minima.', 'Explain polarisation and describe practical applications.', 'Compare interference and diffraction.'],
    mcqs: [
      { question: 'The fringe width in Young’s experiment is:', options: ['dD/λ', 'λD/d', 'λd/D', 'D/(λd)'], answer: 'λD/d', explanation: 'Fringe width is proportional to wavelength and screen distance, and inversely proportional to slit separation.' },
      { question: 'Polarisation establishes that light is:', options: ['Longitudinal', 'Transverse', 'A sound wave', 'A static field'], answer: 'Transverse', explanation: 'Only transverse waves can be polarised.' },
    ],
  },
  {
    title: 'Lasers and Fibre Optics',
    description: 'Laser principles, properties, construction, optical fibres and communication.',
    topics: [
      { title: 'Laser principles and characteristics', explanation: 'A laser produces light through stimulated emission. Population inversion and an optical resonator enable amplification and a narrow, coherent output beam.', keyPoints: ['Absorption raises an atom to a higher energy state.', 'Spontaneous emission occurs without an external photon trigger.', 'Stimulated emission produces a matching photon.', 'Laser light is highly directional and coherent.'], formulas: ['Photon energy: E₂ − E₁ = hν', 'Numerical aperture: NA = √(n₁² − n₂²), for a suitable step-index fibre in air'], practicalApplication: 'Optical communication, measurement, manufacturing and medical instruments.' },
      { title: 'Optical fibre communication', explanation: 'An optical fibre guides light through a high-refractive-index core surrounded by lower-index cladding. Total internal reflection confines light and allows signals to travel over long distances.', keyPoints: ['Core refractive index exceeds cladding index.', 'Light guidance depends on total internal reflection.', 'Numerical aperture describes light acceptance.', 'Attenuation and dispersion limit link performance.'], formulas: ['Critical angle: sin C = n₂/n₁, where n₁ > n₂', 'Acceptance depends on the core and cladding refractive indices'], practicalApplication: 'Internet backbones, data centres and medical endoscopy.' },
    ],
    shortQuestions: ['Define stimulated emission.', 'What is population inversion?', 'List two properties of laser light.', 'Define optical fibre.', 'What is numerical aperture?', 'What is attenuation?'],
    longQuestions: ['Explain the principle and essential components of a laser.', 'Compare spontaneous and stimulated emission.', 'Explain the construction and working of an optical fibre.', 'Discuss fibre losses and applications in communication.'],
    mcqs: [
      { question: 'Laser action is based primarily on:', options: ['Stimulated emission', 'Sound resonance', 'Diffusion only', 'Thermal conduction'], answer: 'Stimulated emission', explanation: 'Stimulated emission generates coherent photons.' },
      { question: 'The optical fibre core generally has:', options: ['Lower refractive index than cladding', 'Higher refractive index than cladding', 'Zero refractive index', 'The same index in every design'], answer: 'Higher refractive index than cladding', explanation: 'This supports total internal reflection in the core.' },
    ],
  },
  {
    title: 'Quantum Mechanics',
    description: 'Matter waves, uncertainty principle, wave functions and quantum models.',
    topics: [
      { title: 'Matter waves and uncertainty principle', explanation: 'De Broglie proposed that moving particles have wave properties. Heisenberg’s uncertainty principle states that position and momentum cannot both be specified with arbitrary precision.', keyPoints: ['Matter-wave wavelength decreases as momentum increases.', 'Wave-particle duality applies to microscopic particles.', 'Uncertainty is a fundamental feature, not merely instrument error.', 'The principle is important at atomic scales.'], formulas: ['λ = h/p', 'Δx Δp ≥ ħ/2'], practicalApplication: 'Electron microscopy, semiconductor physics and nanoscale technology.' },
      { title: 'Wave function and particle in a box', explanation: 'A quantum state is described by a wave function. Its squared magnitude gives probability density. Boundary conditions restrict allowed states and produce quantised energy levels.', keyPoints: ['The wave function must satisfy physical boundary conditions.', 'Probability density is |ψ|².', 'Normalisation makes total probability equal to one.', 'A confined particle has discrete energy levels.'], formulas: ['Probability density = |ψ|²', 'For a one-dimensional infinite well: Eₙ = n²h²/(8mL²)'], practicalApplication: 'Quantum devices, nanostructures and electronic energy bands.' },
    ],
    shortQuestions: ['State de Broglie hypothesis.', 'Define matter waves.', 'State Heisenberg uncertainty principle.', 'What is a wave function?', 'What is normalisation?', 'What is quantisation?'],
    longQuestions: ['Derive the de Broglie wavelength relation and discuss its significance.', 'Explain Heisenberg’s uncertainty principle and its implications.', 'Discuss the physical meaning and conditions of a wave function.', 'Explain the particle in a one-dimensional box and its energy levels.'],
    mcqs: [
      { question: 'The de Broglie wavelength is:', options: ['h/p', 'hp', 'p/h', 'h + p'], answer: 'h/p', explanation: 'Wavelength equals Planck’s constant divided by momentum.' },
      { question: 'The probability density associated with ψ is:', options: ['ψ', 'ψ² only for all complex states', '|ψ|²', '1/ψ'], answer: '|ψ|²', explanation: 'The modulus squared gives the probability density.' },
    ],
  },
  {
    title: 'Semiconductor Physics',
    description: 'Energy bands, intrinsic and extrinsic semiconductors, carrier transport and devices.',
    topics: [
      { title: 'Energy bands and semiconductor types', explanation: 'In solids, closely spaced atomic energy levels form bands. A semiconductor has a relatively small forbidden energy gap. Doping changes carrier concentration and produces n-type or p-type material.', keyPoints: ['Valence band contains bound electrons.', 'Conduction band supports mobile electrons.', 'Intrinsic material is undoped.', 'Donor doping produces n-type material; acceptor doping produces p-type material.'], practicalApplication: 'Diodes, transistors, integrated circuits and sensors.' },
      { title: 'Charge carriers and p-n junction', explanation: 'Electrons and holes carry current in semiconductors. Joining p-type and n-type regions forms a depletion region and built-in potential. Forward bias reduces the barrier; reverse bias increases it.', keyPoints: ['A hole behaves as a positive carrier.', 'Diffusion and drift both contribute to current.', 'Forward bias allows substantial current after the barrier is reduced.', 'Reverse bias normally gives a small leakage current.'], formulas: ['Conductivity σ = q(nμₙ + pμₚ)', 'Diode equation: I = Iₛ(e^(qV/ηkT) − 1)'], practicalApplication: 'Rectifiers, switching circuits and electronic power systems.' },
    ],
    shortQuestions: ['What is an energy band?', 'Define band gap.', 'Distinguish intrinsic and extrinsic semiconductors.', 'What are electrons and holes?', 'What is a depletion region?', 'Define forward bias.'],
    longQuestions: ['Explain energy-band theory in conductors, semiconductors and insulators.', 'Compare n-type and p-type semiconductors.', 'Explain the formation and operation of a p-n junction diode.', 'Discuss carrier drift, diffusion and semiconductor conductivity.'],
    mcqs: [
      { question: 'The majority carriers in an n-type semiconductor are:', options: ['Holes', 'Electrons', 'Protons', 'Neutrons'], answer: 'Electrons', explanation: 'Donor impurities contribute extra electrons.' },
      { question: 'Forward bias of a p-n junction generally:', options: ['Widens the depletion region', 'Reduces the potential barrier', 'Stops all current', 'Removes the semiconductor'], answer: 'Reduces the potential barrier', explanation: 'Forward bias makes carrier injection easier.' },
    ],
  },
  {
    title: 'Magnetic Materials and Superconductivity',
    description: 'Magnetic behaviour of materials, hysteresis, superconductivity and applications.',
    topics: [
      { title: 'Magnetic properties and hysteresis', explanation: 'Materials respond differently to an applied magnetic field. Ferromagnetic materials can retain magnetisation. A hysteresis loop records magnetisation or flux density as the applied field is cycled.', keyPoints: ['Distinguish dia-, para- and ferromagnetism.', 'Understand domains in ferromagnets.', 'Coercivity measures resistance to demagnetisation.', 'Retentivity measures retained magnetisation.'], formulas: ['B = μ₀(H + M)', 'Magnetic susceptibility: χ = M/H'], practicalApplication: 'Transformers, motors, magnetic storage and inductors.' },
      { title: 'Superconductivity', explanation: 'Below a critical temperature, certain materials exhibit zero DC electrical resistance and expel magnetic flux under suitable conditions. Practical superconductors require attention to temperature, magnetic field and current limits.', keyPoints: ['Critical temperature marks the superconducting transition.', 'The Meissner effect is flux expulsion.', 'Critical field and critical current limit operation.', 'Type I and Type II superconductors behave differently in magnetic fields.'], practicalApplication: 'MRI magnets, high-field research systems and specialised power technologies.' },
    ],
    shortQuestions: ['Define magnetic susceptibility.', 'What is retentivity?', 'Define coercivity.', 'What is a hysteresis loop?', 'Define superconductivity.', 'What is the Meissner effect?'],
    longQuestions: ['Compare dia-, para- and ferromagnetic materials.', 'Explain the hysteresis loop and its engineering significance.', 'Discuss superconductivity and the Meissner effect.', 'Describe applications and practical limitations of superconductors.'],
    mcqs: [
      { question: 'The Meissner effect refers to:', options: ['Perfect sound absorption', 'Expulsion of magnetic flux', 'Thermal expansion', 'Electron emission'], answer: 'Expulsion of magnetic flux', explanation: 'Flux expulsion is a defining property of the superconducting state.' },
      { question: 'Coercivity is related to:', options: ['Resistance to demagnetisation', 'Electrical capacitance', 'Optical intensity', 'Thermal conductivity only'], answer: 'Resistance to demagnetisation', explanation: 'Coercivity is the reverse field needed to reduce magnetisation to zero.' },
    ],
  },
];

const englishUnits: UnitSeed[] = [
  {
    title: 'Communication Skills and Language',
    description: 'Communication process, language skills, vocabulary and grammar foundations.',
    topics: [
      { title: 'Communication process and barriers', explanation: 'Communication is the exchange of information between a sender and receiver through a channel. Feedback confirms whether the message was understood. Noise, unclear language, cultural differences and poor listening can create barriers.', keyPoints: ['Identify sender, message, channel and receiver.', 'Feedback completes the communication loop.', 'Use audience-appropriate language.', 'Reduce physical, semantic and psychological barriers.'], practicalApplication: 'Team discussions, classroom participation and workplace collaboration.' },
      { title: 'Vocabulary, grammar and sentence structure', explanation: 'Accurate vocabulary and grammar make messages clear. Sentence structure includes subject, verb and other components arranged to express complete ideas.', keyPoints: ['Choose precise words.', 'Maintain subject-verb agreement.', 'Use articles and prepositions correctly.', 'Avoid ambiguous and unnecessarily complex sentences.'], practicalApplication: 'Emails, reports, presentations and technical documentation.' },
    ],
    shortQuestions: ['Define communication.', 'List the elements of communication.', 'What is feedback?', 'Mention four communication barriers.', 'What is subject-verb agreement?'],
    longQuestions: ['Explain the communication process with a suitable diagram or example.', 'Discuss barriers to effective communication and ways to overcome them.', 'Explain the importance of vocabulary and grammar in professional communication.'],
    mcqs: [
      { question: 'Which element confirms that a message has been understood?', options: ['Noise', 'Feedback', 'Channel only', 'Encoding only'], answer: 'Feedback', explanation: 'Feedback communicates the receiver’s response to the sender.' },
      { question: 'A semantic barrier is mainly related to:', options: ['Meaning of words', 'Room temperature', 'Network cables', 'Seating arrangement'], answer: 'Meaning of words', explanation: 'Semantic barriers arise from differences or confusion in meaning.' },
    ],
  },
  {
    title: 'Reading and Listening Skills',
    description: 'Reading strategies, comprehension, vocabulary in context and active listening.',
    topics: [
      { title: 'Reading strategies and comprehension', explanation: 'Effective reading uses different strategies depending on purpose. Skimming identifies the main idea, scanning locates specific information, and intensive reading examines details and arguments.', keyPoints: ['Preview headings and structure.', 'Identify the central idea.', 'Use context to infer unfamiliar words.', 'Separate facts, opinions and supporting evidence.'], practicalApplication: 'Reading textbooks, technical manuals and research articles.' },
      { title: 'Active listening and note-taking', explanation: 'Active listening requires attention to the speaker, interpretation of the message and appropriate feedback. Structured notes capture main points without attempting to record every word.', keyPoints: ['Maintain attention and avoid interruption.', 'Listen for signposting words.', 'Ask relevant clarification questions.', 'Summarise key ideas in notes.'], practicalApplication: 'Lectures, interviews, meetings and project discussions.' },
    ],
    shortQuestions: ['What is skimming?', 'Define scanning.', 'What is intensive reading?', 'Define active listening.', 'Mention two note-taking methods.'],
    longQuestions: ['Compare skimming, scanning and intensive reading with examples.', 'Explain the stages and importance of active listening.', 'Describe an effective method for taking notes during a lecture.'],
    mcqs: [
      { question: 'Scanning is used to:', options: ['Find specific information quickly', 'Memorise an entire book', 'Ignore headings', 'Read every word slowly'], answer: 'Find specific information quickly', explanation: 'Scanning searches a text for a particular detail.' },
      { question: 'Active listening includes:', options: ['Interrupting continuously', 'Attending and responding appropriately', 'Ignoring the speaker', 'Changing the topic'], answer: 'Attending and responding appropriately', explanation: 'Active listening involves attention, interpretation and feedback.' },
    ],
  },
  {
    title: 'Writing Skills',
    description: 'Paragraphs, summaries, formal letters, emails and report writing.',
    topics: [
      { title: 'Paragraph and summary writing', explanation: 'A coherent paragraph develops one central idea through a topic sentence, supporting details and a concluding sentence. A summary condenses the main ideas without adding personal opinions or unnecessary examples.', keyPoints: ['Keep one main idea per paragraph.', 'Use transitions logically.', 'Preserve the source meaning in a summary.', 'Use concise language and correct grammar.'], practicalApplication: 'Assignments, abstracts and professional communication.' },
      { title: 'Letters, emails and reports', explanation: 'Formal correspondence uses a clear purpose, suitable tone and organised structure. Reports present objectives, method, findings and conclusions for a defined audience.', keyPoints: ['Use a meaningful subject line.', 'State the purpose early.', 'Organise reports with headings.', 'Proofread names, facts, dates and attachments.'], practicalApplication: 'Job applications, official requests and project reporting.' },
    ],
    shortQuestions: ['What is a topic sentence?', 'Define summary writing.', 'List the parts of a formal email.', 'What is the purpose of a report?', 'Why is proofreading important?'],
    longQuestions: ['Explain the structure of a well-organised paragraph.', 'Write a formal email requesting information from an institution.', 'Describe the structure and essential elements of a technical report.'],
    mcqs: [
      { question: 'A summary should:', options: ['Add unrelated opinions', 'Present main ideas concisely', 'Copy every sentence', 'Change the author’s meaning'], answer: 'Present main ideas concisely', explanation: 'A summary retains the central meaning in fewer words.' },
      { question: 'A formal email should normally include:', options: ['A clear subject line', 'Only emojis', 'No greeting ever', 'Unrelated details'], answer: 'A clear subject line', explanation: 'A subject line helps the reader understand the email purpose.' },
    ],
  },
  {
    title: 'Speaking and Presentation Skills',
    description: 'Pronunciation, fluency, group discussions, interviews and oral presentations.',
    topics: [
      { title: 'Pronunciation and spoken fluency', explanation: 'Effective spoken English depends on intelligible pronunciation, suitable pace, clear phrasing and confidence. Fluency improves through regular practice and feedback rather than speaking as quickly as possible.', keyPoints: ['Speak at a controlled pace.', 'Use pauses to separate ideas.', 'Practise stress and intonation.', 'Prefer clarity over speed.'], practicalApplication: 'Classroom speaking, interviews and professional conversations.' },
      { title: 'Presentations, discussions and interviews', explanation: 'A presentation should have a clear opening, logically ordered content and a concise conclusion. Group discussions and interviews require listening, relevant contributions and respectful communication.', keyPoints: ['Understand the audience and objective.', 'Use signposting phrases.', 'Support opinions with reasons or examples.', 'Answer questions directly and honestly.'], practicalApplication: 'Seminars, placement interviews and project demonstrations.' },
    ],
    shortQuestions: ['What is fluency?', 'Define intonation.', 'Mention the stages of a presentation.', 'What makes a good group-discussion participant?', 'How should an interview answer be structured?'],
    longQuestions: ['Explain how to prepare and deliver an effective presentation.', 'Discuss the skills required for successful group discussions.', 'Describe preparation strategies for a professional interview.'],
    mcqs: [
      { question: 'A good presentation should have:', options: ['No structure', 'Opening, organised body and conclusion', 'Only a conclusion', 'Unrelated slides'], answer: 'Opening, organised body and conclusion', explanation: 'A clear structure helps the audience follow the message.' },
      { question: 'In a group discussion, a participant should:', options: ['Interrupt everyone', 'Listen and contribute relevant points', 'Avoid the topic', 'Speak without evidence'], answer: 'Listen and contribute relevant points', explanation: 'Constructive participation balances listening and relevant contributions.' },
    ],
  },
  {
    title: 'Professional and Technical Communication',
    description: 'Technical descriptions, instructions, teamwork, workplace etiquette and communication ethics.',
    topics: [
      { title: 'Technical description and instructions', explanation: 'Technical descriptions explain the purpose, components and operation of a product or process. Instructions present actions in a safe and logical sequence for a specific user.', keyPoints: ['Identify the audience and purpose.', 'Use consistent technical terms.', 'Order instructions chronologically.', 'Include warnings and prerequisites where needed.'], practicalApplication: 'User manuals, laboratory procedures and software documentation.' },
      { title: 'Workplace communication and ethics', explanation: 'Professional communication is respectful, accurate, inclusive and responsible. Ethical communication avoids misleading claims, protects confidential information and acknowledges sources.', keyPoints: ['Use respectful language.', 'Share accurate information.', 'Protect private and confidential data.', 'Credit sources and collaborators.'], practicalApplication: 'Teamwork, customer communication and professional conduct.' },
    ],
    shortQuestions: ['What is technical communication?', 'Define user instruction.', 'What is workplace etiquette?', 'Why is confidentiality important?', 'What is plagiarism?'],
    longQuestions: ['Explain the principles of writing clear technical instructions.', 'Discuss the role of communication in teamwork and professional success.', 'Explain ethical practices in academic and workplace communication.'],
    mcqs: [
      { question: 'Technical instructions should be:', options: ['Ambiguous', 'Sequential and clear', 'Unrelated to the task', 'Without safety information'], answer: 'Sequential and clear', explanation: 'Users need an ordered and understandable procedure.' },
      { question: 'Acknowledging the source of borrowed ideas helps prevent:', options: ['Listening', 'Plagiarism', 'Feedback', 'Editing'], answer: 'Plagiarism', explanation: 'Proper attribution recognises the original source.' },
    ],
  },
];

const programmingUnits: UnitSeed[] = [
  {
    title: 'Introduction to Problem Solving and C',
    description: 'Problem-solving methodology, algorithms, flowcharts and C programming foundations.',
    topics: [
      { title: 'Problem-solving methodology, algorithms and flowcharts', explanation: 'Programming begins by understanding a problem, identifying inputs and outputs, designing a logical solution and testing it. An algorithm is a finite sequence of unambiguous steps. A flowchart represents the steps using standard symbols.', keyPoints: ['Define the problem and constraints.', 'Identify inputs, processing and outputs.', 'Write pseudocode or an algorithm before coding.', 'Test normal, boundary and invalid inputs.'], practicalApplication: 'Planning programs before implementation and debugging.' },
      { title: 'Structure of a C program and compilation', explanation: 'A C program commonly contains preprocessor directives, declarations and functions. The build process preprocesses, compiles, assembles and links source code to produce an executable.', keyPoints: ['Use main as the program entry point in hosted C.', 'Include required standard headers.', 'End statements with semicolons.', 'Distinguish compile-time errors from run-time errors.'], practicalApplication: 'Writing, compiling and executing portable C programs.' },
    ],
    shortQuestions: ['Define an algorithm.', 'What is a flowchart?', 'List the stages of program development.', 'What is a compiler?', 'What is the purpose of the main function?', 'Define syntax error.'],
    longQuestions: ['Explain the problem-solving steps with a suitable example.', 'Develop an algorithm and flowchart to find the largest of three numbers.', 'Explain the structure and compilation process of a C program.', 'Compare algorithms, pseudocode and flowcharts.'],
    mcqs: [
      { question: 'An algorithm should be:', options: ['Infinite', 'Finite and unambiguous', 'Random only', 'Without inputs or outputs'], answer: 'Finite and unambiguous', explanation: 'An algorithm must terminate and specify clear steps.' },
      { question: 'Which function is the usual entry point of a hosted C program?', options: ['start()', 'main()', 'printf()', 'scanf()'], answer: 'main()', explanation: 'Execution begins in main in a standard hosted C program.' },
    ],
  },
  {
    title: 'Data Types, Operators and Expressions',
    description: 'C tokens, identifiers, constants, variables, data types, operators and type conversion.',
    topics: [
      { title: 'Tokens, variables and data types', explanation: 'Tokens are the smallest meaningful units of a C program, including keywords, identifiers, constants, string literals and operators. Variables store values in memory and must be declared with a type.', keyPoints: ['Use valid identifiers.', 'Choose int, char, float or double appropriately.', 'Initialise variables before reading their values.', 'Use sizeof to inspect storage size in a particular implementation.'], practicalApplication: 'Representing numbers, characters and application state.' },
      { title: 'Operators, expressions and type conversion', explanation: 'Operators perform arithmetic, relational, logical, assignment and bitwise operations. Expressions combine operands and operators. Type conversion may be implicit or explicit through a cast.', keyPoints: ['Understand precedence and associativity.', 'Use parentheses to make intent clear.', 'Avoid unintended integer division.', 'Check for overflow and invalid operations.'], formulas: ['Integer division: 5 / 2 evaluates to 2', 'Remainder: 5 % 2 evaluates to 1'], practicalApplication: 'Calculations, conditions and data manipulation.' },
    ],
    shortQuestions: ['Define token and identifier.', 'What is a variable?', 'List fundamental C data types.', 'What is type casting?', 'Define operator precedence.', 'Differentiate = and ==.'],
    longQuestions: ['Explain C tokens and fundamental data types with examples.', 'Discuss arithmetic, relational and logical operators.', 'Explain implicit and explicit type conversion with examples.', 'Evaluate expressions using precedence and associativity rules.'],
    mcqs: [
      { question: 'Which is a valid C identifier?', options: ['2value', 'total_marks', 'float', 'total-marks'], answer: 'total_marks', explanation: 'An identifier may contain letters, digits and underscores, but cannot start with a digit or be a keyword.' },
      { question: 'In C, 5 / 2 using integer operands produces:', options: ['2.5', '2', '3', 'Error always'], answer: '2', explanation: 'Integer division discards the fractional part.' },
    ],
  },
  {
    title: 'Decision Making and Looping',
    description: 'Conditional statements, switch, iteration and control transfer statements.',
    topics: [
      { title: 'Selection statements', explanation: 'Selection statements choose which statements execute based on a condition. C provides if, if-else and switch. Conditions are evaluated as scalar expressions, with zero treated as false and non-zero as true.', keyPoints: ['Use braces to make blocks clear.', 'Order nested conditions carefully.', 'Use switch for suitable integral case selection.', 'Include break where fall-through is not intended.'], practicalApplication: 'Validation, menus and rule-based program behaviour.' },
      { title: 'Loops and control transfer', explanation: 'Loops repeat statements while a condition holds or for a controlled number of iterations. C provides while, do-while and for loops. Break exits a loop and continue skips to the next iteration.', keyPoints: ['Initialise loop variables.', 'Ensure the loop condition can become false.', 'Choose for, while or do-while appropriately.', 'Avoid accidental infinite loops.'], practicalApplication: 'Processing lists, repeated calculations and input validation.' },
    ],
    shortQuestions: ['What is a conditional statement?', 'Differentiate if and switch.', 'Define an entry-controlled loop.', 'What is a do-while loop?', 'Differentiate break and continue.'],
    longQuestions: ['Explain if, if-else and nested if with C examples.', 'Explain switch-case and its use in menu-driven programs.', 'Compare for, while and do-while loops with examples.', 'Write an algorithm and C program to test whether a number is prime.'],
    mcqs: [
      { question: 'Which loop executes its body at least once?', options: ['for', 'while', 'do-while', 'None'], answer: 'do-while', explanation: 'The condition is checked after the loop body.' },
      { question: 'The break statement:', options: ['Skips one iteration only', 'Exits the nearest loop or switch', 'Restarts the program', 'Declares a variable'], answer: 'Exits the nearest loop or switch', explanation: 'break transfers control outside the nearest enclosing loop or switch.' },
    ],
  },
  {
    title: 'Arrays and Strings',
    description: 'One-dimensional and multidimensional arrays, character arrays and string handling.',
    topics: [
      { title: 'One-dimensional and multidimensional arrays', explanation: 'An array stores a fixed number of elements of the same type in contiguous memory. C uses zero-based indexing. Multidimensional arrays represent tabular or higher-dimensional data.', keyPoints: ['Declare the array with a suitable size.', 'Valid indices range from 0 to size − 1.', 'Initialise elements before use.', 'Avoid accessing beyond array bounds.'], practicalApplication: 'Marks processing, tables, matrices and numeric data.' },
      { title: 'Strings and standard string functions', explanation: 'A C string is a character array terminated by the null character. The string library provides functions for length, copying, comparison and concatenation when used with adequate storage.', keyPoints: ['Reserve space for the terminating null character.', 'Use string.h functions where appropriate.', 'Ensure destination buffers are large enough.', 'Do not compare strings using ==.'], formulas: ['Required storage for a string of n characters: at least n + 1 char elements'], practicalApplication: 'Names, text processing and command-line input.' },
    ],
    shortQuestions: ['Define an array.', 'What is array indexing in C?', 'What is a two-dimensional array?', 'Define a C string.', 'What is the null character?', 'Name four string library functions.'],
    longQuestions: ['Explain declaration, initialisation and traversal of one-dimensional arrays.', 'Write a C program for matrix addition using two-dimensional arrays.', 'Explain string representation and common string functions.', 'Write a program to find the length of a string without using strlen.'],
    mcqs: [
      { question: 'The first index of a C array is:', options: ['1', '0', '−1', 'Depends on compiler'], answer: '0', explanation: 'C arrays use zero-based indexing.' },
      { question: 'A C string ends with:', options: ['A space', 'The null character \\0', 'A comma', 'EOF always'], answer: 'The null character \\0', explanation: 'The null terminator marks the end of a C string.' },
    ],
  },
  {
    title: 'Functions, Pointers and Structures',
    description: 'Functions, parameter passing, recursion, pointers, structures and unions.',
    topics: [
      { title: 'Functions, scope and recursion', explanation: 'Functions divide a program into reusable units. Parameters pass information to functions. C passes arguments by value; a function can modify a caller’s object indirectly when given its address through a pointer. Recursion occurs when a function calls itself.', keyPoints: ['Declare or define functions before use through a prototype.', 'Match parameter and return types.', 'Use a base case in recursion.', 'Understand local and global scope.'], practicalApplication: 'Modular program design and reusable algorithms.' },
      { title: 'Pointers, structures and unions', explanation: 'A pointer stores the address of an object. Structures group fields that may have different types. A union allows members to share the same storage region, so typically only one member’s stored value is meaningful at a time.', keyPoints: ['Use & to obtain an address and * to dereference a pointer.', 'Initialise pointers before dereferencing.', 'Use the dot operator for structure objects.', 'Use arrow operator for a pointer to a structure.'], practicalApplication: 'Dynamic data structures, system programming and grouped records.' },
    ],
    shortQuestions: ['Define a function prototype.', 'What is recursion?', 'What is a pointer?', 'Explain address and indirection operators.', 'Define a structure.', 'Differentiate structure and union.'],
    longQuestions: ['Explain function declaration, definition and calling with examples.', 'Write a recursive program to calculate factorial and explain its base case.', 'Explain pointers and pointer arithmetic with suitable examples.', 'Compare structures and unions and write a program using an array of structures.'],
    mcqs: [
      { question: 'The address-of operator in C is:', options: ['*', '&', '%', '#'], answer: '&', explanation: 'The unary & operator obtains an object’s address.' },
      { question: 'A recursive function must have:', options: ['A base case', 'Only global variables', 'No return statement ever', 'A switch statement'], answer: 'A base case', explanation: 'A base case stops recursive calls from continuing indefinitely.' },
    ],
  },
];


// -----------------------------------------------------------------------------
// CSE Semester 1-2 content
// This is a detailed learning pack. Match unit titles against the student's
// current JNTUK R23 regulation / college-approved course outline before exams.
// -----------------------------------------------------------------------------

const mathematics2Units: UnitSeed[] = [
  {
    title: 'Ordinary Differential Equations – First Order',
    description: 'Formation and solution of first-order differential equations and common solution techniques.',
    topics: [
      { title: 'Differential equations and order', explanation: 'A differential equation relates an unknown function to one or more of its derivatives. The order is the highest derivative present, and the degree is the power of the highest-order derivative after the equation is made polynomial in derivatives. A solution is a function that satisfies the equation.', keyPoints: ['Identify dependent and independent variables.', 'Determine order from the highest derivative.', 'Distinguish general and particular solutions.', 'Use initial conditions to determine arbitrary constants.'], formulas: ['dy/dx = f(x, y) is a first-order differential equation'], practicalApplication: 'Modelling growth, motion, electrical circuits and changing physical quantities.' },
      { title: 'Separable and linear differential equations', explanation: 'A separable equation can be rearranged so that terms involving y and dy are on one side and terms involving x and dx are on the other. A first-order linear equation has the form dy/dx + P(x)y = Q(x) and is solved using an integrating factor.', keyPoints: ['Separate variables when possible.', 'Integrate both sides and include a constant.', 'For linear equations identify P(x) and Q(x).', 'Apply the initial condition after finding the general solution.'], formulas: ['dy/dx + P(x)y = Q(x)', 'Integrating factor (I.F.) = e^(∫P(x) dx)', 'y × I.F. = ∫Q(x) × I.F. dx + C'], practicalApplication: 'Population models, cooling, charging circuits and engineering process models.' },
    ],
    shortQuestions: ['Define a differential equation.', 'What is the order of a differential equation?', 'Distinguish general and particular solutions.', 'What is a separable differential equation?', 'Define the integrating factor.'],
    longQuestions: ['Explain the formation and classification of ordinary differential equations.', 'Solve a first-order separable differential equation with an initial condition.', 'Derive and apply the integrating-factor method for a first-order linear equation.'],
    mcqs: [
      { question: 'The order of a differential equation is determined by:', options: ['The highest derivative present', 'The number of constants', 'The coefficient of y', 'The number of terms'], answer: 'The highest derivative present', explanation: 'Order is the order of the highest derivative in the equation.' },
      { question: 'The integrating factor for dy/dx + P(x)y = Q(x) is:', options: ['e^(∫P(x)dx)', '∫Q(x)dx', 'P(x) + Q(x)', 'e^(∫Q(x)dx)'], answer: 'e^(∫P(x)dx)', explanation: 'The standard integrating factor is the exponential of the integral of P(x).' },
    ],
  },
  {
    title: 'Higher-Order Linear Differential Equations',
    description: 'Linear differential equations with constant coefficients and complementary and particular functions.',
    topics: [
      { title: 'Linear equations with constant coefficients', explanation: 'A higher-order linear differential equation with constant coefficients can be represented using the differential operator D. Its complementary function is obtained from the auxiliary equation by considering real, repeated or complex roots.', keyPoints: ['Write the auxiliary equation by replacing D with m.', 'Find all roots including multiplicities.', 'Use the correct complementary-function form for each root type.', 'Verify by substitution when practical.'], formulas: ['f(D)y = X(x)', 'For real distinct roots mᵢ: CF = Σ Cᵢe^(mᵢx)', 'For roots α ± iβ: CF = e^(αx)(C₁cos βx + C₂sin βx)'], practicalApplication: 'Vibration models, control systems and electrical network analysis.' },
      { title: 'Particular integral and complete solution', explanation: 'The particular integral is one solution of the non-homogeneous equation. The complete solution is the sum of the complementary function and the particular integral. The method used to obtain the particular integral depends on the forcing term.', keyPoints: ['Separate the homogeneous and non-homogeneous parts.', 'Choose a suitable trial form or operator method.', 'Check special cases where the trial duplicates the complementary function.', 'Add CF and PI for the complete solution.'], formulas: ['Complete solution: y = CF + PI'], practicalApplication: 'Predicting system response to external inputs and forces.' },
    ],
    shortQuestions: ['What is an auxiliary equation?', 'Define complementary function.', 'Define particular integral.', 'What is the complete solution?', 'How are complex roots represented in the complementary function?'],
    longQuestions: ['Solve a second-order linear differential equation with constant coefficients.', 'Explain the complementary function for distinct, repeated and complex roots.', 'Find the complete solution of a non-homogeneous linear differential equation.'],
    mcqs: [
      { question: 'The complete solution of a non-homogeneous linear differential equation is:', options: ['CF + PI', 'CF − PI', 'CF × PI', 'PI only'], answer: 'CF + PI', explanation: 'The complete solution is the sum of complementary function and particular integral.' },
      { question: 'The auxiliary equation is obtained by replacing D with:', options: ['m', 'x', 'y', 'C'], answer: 'm', explanation: 'The differential operator is replaced by an algebraic variable, commonly m.' },
    ],
  },
  {
    title: 'Laplace Transforms',
    description: 'Definition, standard transforms, properties, inverse transforms and applications to differential equations.',
    topics: [
      { title: 'Definition and standard transforms', explanation: 'The Laplace transform converts a function of time into a function of a complex variable s. It is especially useful for linear differential equations because derivatives are transformed into algebraic expressions involving initial values.', keyPoints: ['Understand the transform as an improper integral.', 'Learn standard transforms of 1, tⁿ, exponentials, sine and cosine.', 'State conditions for existence where required.', 'Use the transform variable consistently.'], formulas: ['L{f(t)} = ∫₀∞ e^(−st)f(t)dt', 'L{1} = 1/s', 'L{tⁿ} = n!/s^(n+1)', 'L{sin(at)} = a/(s²+a²)'], practicalApplication: 'Circuit analysis, control engineering and transient-response calculations.' },
      { title: 'Properties and inverse Laplace transform', explanation: 'Linearity, shifting, differentiation and integration properties simplify transform calculations. The inverse transform returns a time-domain function, often using partial fractions and standard transform pairs.', keyPoints: ['Apply linearity term by term.', 'Use partial fractions for rational functions.', 'Recognise first and second shifting properties.', 'Check the result using known transform pairs.'], formulas: ['L{f′(t)} = sF(s) − f(0)', 'L{f″(t)} = s²F(s) − sf(0) − f′(0)', 'L{e^(at)f(t)} = F(s − a)'], practicalApplication: 'Solving initial-value problems and analysing dynamic systems.' },
    ],
    shortQuestions: ['Define the Laplace transform.', 'Find the transform of a constant.', 'State the first shifting property.', 'What is an inverse Laplace transform?', 'State the transform of a first derivative.'],
    longQuestions: ['Derive or state standard Laplace transforms and explain their use.', 'Evaluate inverse Laplace transforms using partial fractions.', 'Solve an initial-value differential equation using Laplace transforms.'],
    mcqs: [
      { question: 'The Laplace transform of 1 is:', options: ['1/s', 's', '1/s²', '0'], answer: '1/s', explanation: 'For Re(s) > 0, the transform of the constant function 1 is 1/s.' },
      { question: 'The Laplace transform of f′(t) is:', options: ['sF(s) − f(0)', 'F(s)/s', 's²F(s)', 'F(s) + f(0)'], answer: 'sF(s) − f(0)', explanation: 'The derivative property includes the initial value f(0).' },
    ],
  },
  {
    title: 'Vector Differentiation',
    description: 'Vector functions, derivatives, gradient, divergence, curl and directional derivatives.',
    topics: [
      { title: 'Vector functions and directional derivatives', explanation: 'A vector field assigns a vector to each point in a region. The directional derivative measures the rate of change of a scalar field in a specified unit direction and is obtained from the gradient.', keyPoints: ['Distinguish scalar and vector fields.', 'Calculate partial derivatives.', 'Use a unit vector for the direction.', 'Interpret the sign and magnitude of the directional derivative.'], formulas: ['Directional derivative = ∇φ · â', '∇φ = (∂φ/∂x)i + (∂φ/∂y)j + (∂φ/∂z)k'], practicalApplication: 'Temperature gradients, fluid flow and optimisation in several variables.' },
      { title: 'Gradient, divergence and curl', explanation: 'The gradient of a scalar field is a vector pointing in the direction of maximum increase. Divergence measures the net outward flow density of a vector field. Curl describes local rotation or circulation of a vector field.', keyPoints: ['Gradient acts on a scalar field.', 'Divergence produces a scalar field.', 'Curl produces a vector field in three dimensions.', 'Use the appropriate coordinate system and partial derivatives.'], formulas: ['div F = ∇ · F', 'curl F = ∇ × F', 'For scalar φ, grad φ = ∇φ'], practicalApplication: 'Electromagnetism, fluid mechanics, heat transfer and field analysis.' },
    ],
    shortQuestions: ['Define a vector field.', 'What is the gradient of a scalar function?', 'Define divergence.', 'Define curl.', 'What is a directional derivative?'],
    longQuestions: ['Calculate the gradient and directional derivative of a scalar field.', 'Explain divergence and curl with physical interpretations.', 'Evaluate grad, div and curl for given fields.'],
    mcqs: [
      { question: 'The gradient of a scalar field is a:', options: ['Vector field', 'Scalar constant always', 'Matrix only', 'Unitless number always'], answer: 'Vector field', explanation: 'The gradient has directional components and is a vector.' },
      { question: 'The divergence of a vector field is a:', options: ['Scalar field', 'Vector field', 'Second-order matrix', 'Curve'], answer: 'Scalar field', explanation: 'Divergence maps a vector field to a scalar field.' },
    ],
  },
  {
    title: 'Vector Integration and Integral Theorems',
    description: 'Line, surface and volume integrals and the major theorems of vector calculus.',
    topics: [
      { title: 'Line, surface and volume integrals', explanation: 'A line integral accumulates a scalar or vector quantity along a curve. A surface integral accumulates a field across a surface, while a volume integral accumulates a quantity throughout a three-dimensional region.', keyPoints: ['Parameterise the curve or surface.', 'Use the correct differential element.', 'Set limits according to the region.', 'Distinguish scalar and flux integrals.'], formulas: ['Line integral: ∫C F · dr', 'Surface flux: ∬S F · n̂ dS', 'Volume integral: ∭V f dV'], practicalApplication: 'Work, fluid flux, mass and charge calculations.' },
      { title: 'Green, Gauss and Stokes theorems', explanation: 'Vector integral theorems connect integrals over a region with integrals over its boundary. Green’s theorem relates a planar line integral to a double integral, Gauss’s theorem relates outward flux to volume divergence, and Stokes’ theorem relates circulation around a boundary to curl across a surface.', keyPoints: ['Check orientation of boundaries and normals.', 'Confirm the required smoothness conditions.', 'Choose the theorem that simplifies the integral.', 'Keep the region and its boundary consistent.'], formulas: ['Green: ∮C(P dx + Q dy) = ∬R(∂Q/∂x − ∂P/∂y)dA', 'Gauss: ∬S F · n̂ dS = ∭V(∇ · F)dV', 'Stokes: ∮C F · dr = ∬S(∇ × F) · n̂ dS'], practicalApplication: 'Electromagnetic flux, fluid flow and engineering field calculations.' },
    ],
    shortQuestions: ['Define a line integral.', 'What is flux?', 'State Green’s theorem.', 'State Gauss divergence theorem.', 'State Stokes’ theorem.'],
    longQuestions: ['Evaluate a line integral along a parameterised curve.', 'State and apply Gauss divergence theorem to a vector field.', 'Explain and apply Stokes’ theorem with orientation.'],
    mcqs: [
      { question: 'Gauss divergence theorem relates surface flux to a:', options: ['Volume integral of divergence', 'Line integral of gradient', 'Point value only', 'Matrix determinant'], answer: 'Volume integral of divergence', explanation: 'The theorem converts outward surface flux into a volume integral of divergence.' },
      { question: 'Stokes’ theorem relates circulation around a boundary to the surface integral of:', options: ['Curl', 'Gradient only', 'Scalar value only', 'Determinant'], answer: 'Curl', explanation: 'Stokes’ theorem relates a boundary line integral to curl over a spanning surface.' },
    ],
  },
];

const chemistryUnits: UnitSeed[] = [
  {
    title: 'Atomic and Molecular Structure',
    description: 'Atomic structure, chemical bonding, molecular geometry and material properties.',
    topics: [
      { title: 'Atomic structure and electronic configuration', explanation: 'Atoms contain a nucleus of protons and neutrons surrounded by electrons occupying quantised energy levels and orbitals. Electronic configuration describes how electrons are distributed and helps explain valency, bonding and periodic trends.', keyPoints: ['Understand principal and subsidiary quantum numbers.', 'Apply Aufbau, Pauli and Hund principles.', 'Write electronic configurations carefully.', 'Relate valence electrons to chemical behaviour.'], practicalApplication: 'Understanding elements used in semiconductors, conductors and engineering materials.' },
      { title: 'Chemical bonding and molecular geometry', explanation: 'Atoms form ionic, covalent and metallic bonds through electron transfer, sharing or delocalised electrons. Molecular shape can be interpreted using electron-pair repulsion, while intermolecular forces influence physical properties.', keyPoints: ['Compare ionic, covalent and metallic bonding.', 'Use Lewis structures to represent valence electrons.', 'Apply VSEPR ideas to predict simple molecular shapes.', 'Relate bonding to hardness, conductivity and melting point.'], practicalApplication: 'Selecting materials for electronic, structural and manufacturing applications.' },
    ],
    shortQuestions: ['Define an orbital.', 'State the Aufbau principle.', 'What is a covalent bond?', 'Define electronegativity.', 'What is molecular geometry?'],
    longQuestions: ['Explain quantum numbers and electronic configuration rules.', 'Compare ionic, covalent and metallic bonding with examples.', 'Explain VSEPR theory and predict common molecular shapes.'],
    mcqs: [
      { question: 'The maximum number of electrons in an s subshell is:', options: ['2', '6', '10', '14'], answer: '2', explanation: 'An s subshell contains one orbital, which can hold two electrons.' },
      { question: 'A covalent bond is formed mainly by:', options: ['Sharing electron pairs', 'Complete proton transfer', 'Neutron sharing', 'Nuclear fusion'], answer: 'Sharing electron pairs', explanation: 'Covalent bonding involves sharing electron pairs between atoms.' },
    ],
  },
  {
    title: 'Electrochemistry and Batteries',
    description: 'Electrochemical cells, electrode potentials, Nernst equation, batteries and fuel cells.',
    topics: [
      { title: 'Electrochemical cells and electrode potential', explanation: 'Electrochemical cells convert chemical energy into electrical energy through redox reactions or use electrical energy to drive chemical change. Oxidation occurs at the anode and reduction at the cathode; electrode potentials indicate the tendency of half-reactions to occur.', keyPoints: ['Identify oxidation and reduction half-reactions.', 'Distinguish galvanic and electrolytic cells.', 'Use cell notation consistently.', 'Relate cell potential to spontaneity under stated conditions.'], formulas: ['E°cell = E°cathode − E°anode'], practicalApplication: 'Battery design, corrosion control and electrochemical sensors.' },
      { title: 'Nernst equation, batteries and fuel cells', explanation: 'The Nernst equation relates electrode potential to concentration and temperature. Batteries store chemical energy for later electrical use, while fuel cells continuously convert supplied fuel and oxidant into electricity as long as reactants are provided.', keyPoints: ['Understand standard and non-standard conditions.', 'Compare primary and secondary batteries.', 'Know charge and discharge concepts.', 'Consider efficiency, safety and environmental impact.'], formulas: ['E = E° − (RT/nF) ln Q', 'At 298 K: E = E° − (0.0591/n) log₁₀Q'], practicalApplication: 'Portable electronics, electric vehicles and backup power systems.' },
    ],
    shortQuestions: ['Define electrode potential.', 'What is a galvanic cell?', 'State the Nernst equation.', 'Differentiate primary and secondary batteries.', 'What is a fuel cell?'],
    longQuestions: ['Explain the construction and working of an electrochemical cell.', 'Apply the Nernst equation to calculate cell potential.', 'Compare common battery systems and explain fuel-cell operation.'],
    mcqs: [
      { question: 'Oxidation takes place at the:', options: ['Anode', 'Cathode', 'Salt bridge only', 'Electrolyte surface only'], answer: 'Anode', explanation: 'Oxidation occurs at the anode in both galvanic and electrolytic cells.' },
      { question: 'A secondary battery is one that:', options: ['Can be recharged', 'Cannot be recharged', 'Contains no electrolyte', 'Produces no chemical reaction'], answer: 'Can be recharged', explanation: 'Secondary batteries are designed for reversible charge and discharge reactions.' },
    ],
  },
  {
    title: 'Corrosion and its Control',
    description: 'Corrosion mechanisms, electrochemical theory, factors affecting corrosion and prevention.',
    topics: [
      { title: 'Chemical and electrochemical corrosion', explanation: 'Corrosion is the deterioration of a material, usually a metal, through chemical or electrochemical interaction with its environment. Electrochemical corrosion involves anodic metal dissolution and a cathodic reduction reaction.', keyPoints: ['Identify anodic and cathodic regions.', 'Understand oxidation of metals.', 'Recognise differential aeration and galvanic corrosion.', 'Consider moisture, salts and temperature.'], practicalApplication: 'Protecting structures, pipelines, vehicles and electronic contacts.' },
      { title: 'Corrosion prevention and protection', explanation: 'Corrosion can be reduced by choosing compatible materials, modifying the environment, applying protective coatings or using electrochemical protection. The method should suit the material, exposure and service conditions.', keyPoints: ['Use metallic or non-metallic coatings.', 'Apply cathodic protection where suitable.', 'Use inhibitors in controlled systems.', 'Design to avoid water traps and dissimilar-metal contact.'], formulas: ['For a galvanic cell: E°cell = E°cathode − E°anode'], practicalApplication: 'Maintenance planning and extending the service life of engineering assets.' },
    ],
    shortQuestions: ['Define corrosion.', 'What is galvanic corrosion?', 'What is differential aeration corrosion?', 'Define cathodic protection.', 'Mention two corrosion-prevention methods.'],
    longQuestions: ['Explain the electrochemical mechanism of corrosion.', 'Discuss factors affecting corrosion rate.', 'Explain protective coatings and cathodic protection methods.'],
    mcqs: [
      { question: 'Corrosion of iron is commonly called:', options: ['Rusting', 'Annealing', 'Tempering', 'Polymerisation'], answer: 'Rusting', explanation: 'Rusting is the corrosion process affecting iron and steel in suitable environments.' },
      { question: 'Cathodic protection aims to make the protected metal act as the:', options: ['Cathode', 'Anode', 'Electrolyte', 'Salt bridge'], answer: 'Cathode', explanation: 'The protected structure is maintained as the cathode to suppress its oxidation.' },
    ],
  },
  {
    title: 'Polymers and Engineering Materials',
    description: 'Polymerisation, polymer properties, plastics, elastomers, composites and engineering applications.',
    topics: [
      { title: 'Polymerisation and classification', explanation: 'Polymers are large molecules built from repeating monomer units. Addition polymerisation joins unsaturated monomers without eliminating a small molecule, while condensation polymerisation typically forms a polymer with elimination of a small molecule.', keyPoints: ['Identify monomer and repeating unit.', 'Distinguish addition and condensation polymerisation.', 'Compare thermoplastics and thermosetting polymers.', 'Recognise elastomers and fibres.'], practicalApplication: 'Insulation, device housings, packaging and engineering components.' },
      { title: 'Properties, composites and applications', explanation: 'Polymer properties depend on chain structure, molecular mass, cross-linking, temperature and additives. Composites combine two or more materials to obtain a useful balance of properties.', keyPoints: ['Relate structure to strength and flexibility.', 'Understand glass-transition behaviour at a basic level.', 'Compare polymer and composite properties.', 'Consider recycling and end-of-life impacts.'], practicalApplication: 'Lightweight structures, cable insulation and durable consumer products.' },
    ],
    shortQuestions: ['Define polymer and monomer.', 'What is addition polymerisation?', 'Differentiate thermoplastics and thermosets.', 'What is an elastomer?', 'Define composite material.'],
    longQuestions: ['Explain addition and condensation polymerisation with examples.', 'Compare thermoplastics, thermosetting plastics and elastomers.', 'Discuss engineering applications and limitations of polymer composites.'],
    mcqs: [
      { question: 'A polymer is made up of repeating units called:', options: ['Monomers', 'Isotopes', 'Electrodes', 'Catalysts only'], answer: 'Monomers', explanation: 'Monomers are the smaller units that chemically join to form polymers.' },
      { question: 'Thermoplastics generally:', options: ['Can be softened and reshaped on heating', 'Cannot be softened after curing', 'Are always metals', 'Contain no polymer chains'], answer: 'Can be softened and reshaped on heating', explanation: 'Thermoplastics can generally be reheated and reshaped.' },
    ],
  },
  {
    title: 'Water Technology and Sustainable Chemistry',
    description: 'Water quality, hardness, treatment methods, desalination and green chemistry principles.',
    topics: [
      { title: 'Water quality and hardness', explanation: 'Water quality is assessed using physical, chemical and biological characteristics. Hardness is mainly caused by dissolved calcium and magnesium salts and can lead to scale formation and reduced soap efficiency.', keyPoints: ['Distinguish temporary and permanent hardness.', 'Understand common water-quality parameters.', 'Recognise scale and boiler-related problems.', 'Use appropriate units when reporting concentration.'], formulas: ['Hardness is commonly expressed as mg/L as CaCO₃'], practicalApplication: 'Boiler feed treatment, industrial water systems and safe water supply.' },
      { title: 'Water treatment and green chemistry', explanation: 'Water treatment may include clarification, filtration, disinfection, softening and desalination depending on the source and intended use. Green chemistry aims to reduce hazardous substances and waste through better chemical design and processes.', keyPoints: ['Select treatment steps based on water analysis.', 'Understand ion exchange and membrane methods at a basic level.', 'Disinfection must be appropriate to the use.', 'Apply waste prevention and safer chemical choices.'], practicalApplication: 'Sustainable manufacturing, water reuse and environmental protection.' },
    ],
    shortQuestions: ['Define hardness of water.', 'What causes temporary hardness?', 'What is ion exchange?', 'Define desalination.', 'State two principles of green chemistry.'],
    longQuestions: ['Explain types of hardness and methods of determination.', 'Describe water softening by ion-exchange process.', 'Discuss desalination methods and green chemistry applications.'],
    mcqs: [
      { question: 'Hardness of water is mainly due to salts of:', options: ['Calcium and magnesium', 'Sodium and potassium only', 'Gold and silver', 'Nitrogen and helium'], answer: 'Calcium and magnesium', explanation: 'Dissolved calcium and magnesium ions are the main contributors to hardness.' },
      { question: 'Green chemistry primarily aims to:', options: ['Reduce hazardous substances and waste', 'Increase waste generation', 'Use more toxic reagents', 'Avoid efficiency'], answer: 'Reduce hazardous substances and waste', explanation: 'Green chemistry designs chemical products and processes to reduce harm and waste.' },
    ],
  },
];

const dataStructuresUnits: UnitSeed[] = [
  {
    title: 'Introduction to Data Structures and Algorithm Analysis',
    description: 'Abstract data types, classification of data structures and analysis of algorithms.',
    topics: [
      { title: 'Data structures and abstract data types', explanation: 'A data structure organises data and defines operations that can be performed on it. An abstract data type specifies behaviour and operations independently of a particular implementation.', keyPoints: ['Distinguish logical behaviour from physical implementation.', 'Classify structures as linear or non-linear.', 'Choose a structure based on required operations.', 'Consider memory and performance constraints.'], practicalApplication: 'Representing records, collections, relationships and application state.' },
      { title: 'Time and space complexity', explanation: 'Algorithm analysis estimates how execution time and memory requirements grow with input size. Asymptotic notation describes growth while abstracting away machine-specific constants.', keyPoints: ['Identify input size n.', 'Count dominant operations.', 'Compare best, average and worst cases.', 'Recognise O, Ω and Θ notation.'], formulas: ['O(1): constant growth', 'O(log n): logarithmic growth', 'O(n): linear growth', 'O(n²): quadratic growth'], practicalApplication: 'Selecting efficient algorithms for large inputs.' },
    ],
    shortQuestions: ['Define data structure.', 'What is an abstract data type?', 'Classify data structures.', 'Define time complexity.', 'What is Big-O notation?'],
    longQuestions: ['Explain the classification and applications of data structures.', 'Discuss abstract data types with suitable examples.', 'Analyse the time and space complexity of simple algorithms.'],
    mcqs: [
      { question: 'An abstract data type specifies:', options: ['Operations and behaviour', 'Only a programming language', 'Only memory addresses', 'The CPU model'], answer: 'Operations and behaviour', explanation: 'An ADT describes what operations mean, not necessarily how they are implemented.' },
      { question: 'Which notation commonly expresses an asymptotic upper bound?', options: ['Big-O', 'Big-Ω only', 'Big-Θ only', 'ASCII'], answer: 'Big-O', explanation: 'Big-O is commonly used to express an asymptotic upper bound.' },
    ],
  },
  {
    title: 'Arrays, Linked Lists and Applications',
    description: 'Array representation, linked-list operations and comparison of sequential and linked storage.',
    topics: [
      { title: 'Arrays and memory representation', explanation: 'Arrays store elements in contiguous memory locations and support direct indexing. Inserting or deleting in the middle may require shifting elements, and fixed-size arrays may waste capacity or become full.', keyPoints: ['Understand contiguous memory.', 'Calculate an element address using base address and element size.', 'Recognise the cost of insertion and deletion.', 'Check array bounds.'], formulas: ['Address(A[i]) = Base(A) + i × element_size (zero-based indexing)'], practicalApplication: 'Tables, lookup collections, matrices and fixed-size buffers.' },
      { title: 'Singly, doubly and circular linked lists', explanation: 'A linked list stores data in nodes connected by pointers. Singly linked nodes point to the next node, doubly linked nodes point both ways, and circular lists connect the final node back to the first.', keyPoints: ['Understand node structure and head pointer.', 'Handle empty and single-node lists.', 'Update links carefully during insertion and deletion.', 'Compare traversal and memory overhead.'], practicalApplication: 'Dynamic collections, playlists, memory management and navigation.' },
    ],
    shortQuestions: ['What is an array?', 'Define a linked list.', 'What is a node?', 'Differentiate singly and doubly linked lists.', 'What is a circular linked list?'],
    longQuestions: ['Explain array representation and analyse insertion and deletion.', 'Describe insertion and deletion operations in a singly linked list.', 'Compare array and linked-list implementations.'],
    mcqs: [
      { question: 'Array elements are generally stored in:', options: ['Contiguous memory', 'Random unrelated files', 'Separate networks', 'CPU registers only'], answer: 'Contiguous memory', explanation: 'Array elements occupy consecutive memory locations.' },
      { question: 'A node in a singly linked list contains:', options: ['Data and next link', 'Only two previous links', 'Only an index', 'A database table'], answer: 'Data and next link', explanation: 'A singly linked node stores data and a pointer to the next node.' },
    ],
  },
  {
    title: 'Stacks and Queues',
    description: 'Stack and queue ADTs, implementations and common applications.',
    topics: [
      { title: 'Stacks and stack applications', explanation: 'A stack follows last-in, first-out order. Push inserts an item at the top, pop removes the top item, and peek reads it without removal. Stacks may be implemented using arrays or linked lists.', keyPoints: ['Identify stack top correctly.', 'Check overflow and underflow.', 'Trace push and pop sequences.', 'Understand expression and function-call applications.'], practicalApplication: 'Function calls, undo operations, expression evaluation and backtracking.' },
      { title: 'Queues and circular queues', explanation: 'A queue follows first-in, first-out order. Enqueue inserts at the rear and dequeue removes from the front. Circular queues reuse array positions by wrapping indices around.', keyPoints: ['Maintain front and rear positions.', 'Handle empty and full conditions.', 'Understand circular wrap-around.', 'Recognise deque and priority-queue variants.'], formulas: ['Circular next index = (current index + 1) mod capacity'], practicalApplication: 'Scheduling, buffering, print queues and breadth-first search.' },
    ],
    shortQuestions: ['Define stack.', 'What are push and pop?', 'Define queue.', 'What is a circular queue?', 'What is stack underflow?'],
    longQuestions: ['Explain stack operations and array implementation.', 'Describe infix, postfix and prefix expression processing using stacks.', 'Explain linear and circular queue implementations and their limitations.'],
    mcqs: [
      { question: 'A stack follows:', options: ['LIFO', 'FIFO', 'Random order', 'Sorted order always'], answer: 'LIFO', explanation: 'The last item inserted is the first item removed.' },
      { question: 'A queue follows:', options: ['FIFO', 'LIFO', 'Reverse alphabetical order', 'No order'], answer: 'FIFO', explanation: 'The first item inserted is the first item removed.' },
    ],
  },
  {
    title: 'Trees and Binary Search Trees',
    description: 'Tree terminology, binary trees, traversals and binary search tree operations.',
    topics: [
      { title: 'Tree terminology and binary trees', explanation: 'A tree is a hierarchical non-linear data structure consisting of nodes connected by edges. A binary tree allows each node to have at most two children. Terms include root, parent, child, leaf, level, height and subtree.', keyPoints: ['Identify root and leaf nodes.', 'Distinguish depth and height.', 'Understand full, complete and skewed binary trees.', 'Represent trees using links or arrays.'], practicalApplication: 'Hierarchical data, syntax trees and indexing.' },
      { title: 'Binary search trees and traversals', explanation: 'A binary search tree stores keys so that values in the left subtree are smaller and values in the right subtree are larger, according to the chosen ordering. Traversals visit nodes in preorder, inorder or postorder.', keyPoints: ['Maintain the search-order property.', 'Trace insertion, search and deletion.', 'Inorder traversal of a BST produces sorted order.', 'Performance depends on tree height.'], practicalApplication: 'Searching, ordered sets and symbol tables.' },
    ],
    shortQuestions: ['Define a tree.', 'What is a leaf node?', 'Define binary tree.', 'State the BST property.', 'Name three depth-first traversals.'],
    longQuestions: ['Explain tree terminology and types of binary trees.', 'Construct a binary search tree for a given key sequence.', 'Explain preorder, inorder and postorder traversals with examples.'],
    mcqs: [
      { question: 'Inorder traversal of a binary search tree visits keys in:', options: ['Sorted order', 'Reverse insertion order always', 'Random order', 'Level order'], answer: 'Sorted order', explanation: 'The BST ordering property makes inorder traversal produce sorted keys.' },
      { question: 'A node with no children is called:', options: ['Leaf node', 'Root only', 'Parent node', 'Edge'], answer: 'Leaf node', explanation: 'A leaf is a node with no child nodes.' },
    ],
  },
  {
    title: 'Graphs, Searching and Sorting',
    description: 'Graph representations and traversal, searching methods and elementary sorting algorithms.',
    topics: [
      { title: 'Graph representation and traversal', explanation: 'A graph consists of vertices and edges and can be directed or undirected, weighted or unweighted. Adjacency matrices and adjacency lists are common representations. Breadth-first search explores level by level, while depth-first search explores along a path before backtracking.', keyPoints: ['Identify vertices and edges.', 'Choose adjacency matrix or list.', 'Use a queue for BFS.', 'Use recursion or a stack for DFS.'], practicalApplication: 'Networks, maps, dependency modelling and social connections.' },
      { title: 'Searching and sorting techniques', explanation: 'Searching locates a target value, while sorting arranges values in a defined order. Linear search works without sorted data; binary search requires sorted data. Bubble, selection and insertion sorts are elementary comparison-based techniques.', keyPoints: ['Binary search requires sorted input.', 'Trace comparisons and swaps.', 'Compare best and worst-case behaviour.', 'Choose algorithms based on input size and constraints.'], formulas: ['Linear search worst case: O(n)', 'Binary search worst case: O(log n)', 'Bubble / selection / insertion sort worst case: O(n²)'], practicalApplication: 'Data retrieval, ranking and preparing data for later processing.' },
    ],
    shortQuestions: ['Define a graph.', 'What is an adjacency matrix?', 'Differentiate BFS and DFS.', 'What is binary search?', 'Name three sorting algorithms.'],
    longQuestions: ['Explain graph representations and BFS and DFS traversals.', 'Compare linear and binary search with complexity.', 'Explain bubble, selection and insertion sort with examples.'],
    mcqs: [
      { question: 'Breadth-first search commonly uses a:', options: ['Queue', 'Stack only', 'Heap only', 'Hash function only'], answer: 'Queue', explanation: 'BFS uses a queue to process vertices in discovery order.' },
      { question: 'Binary search requires the input to be:', options: ['Sorted', 'A linked list only', 'Randomised', 'All equal'], answer: 'Sorted', explanation: 'Binary search eliminates half the remaining search interval using ordering.' },
    ],
  },
];

const engineeringGraphicsUnits: UnitSeed[] = [
  {
    title: 'Introduction to Engineering Drawing',
    description: 'Drawing instruments, standards, lettering, line types, scales and dimensioning.',
    topics: [
      { title: 'Drawing instruments and conventions', explanation: 'Engineering drawing communicates technical information using standardised lines, symbols, lettering and layouts. Instruments and CAD tools help produce accurate and readable drawings.', keyPoints: ['Use suitable drawing instruments and sheet layout.', 'Recognise visible, hidden, centre and dimension lines.', 'Maintain consistent lettering.', 'Follow the prescribed drawing standards.'], practicalApplication: 'Preparing technical drawings for components, buildings and products.' },
      { title: 'Scales and dimensioning', explanation: 'A scale represents an object at a chosen ratio between drawing size and actual size. Dimensioning communicates sizes and locations so that a component can be manufactured or inspected.', keyPoints: ['Calculate representative fraction.', 'Choose a scale appropriate to the object.', 'Place dimensions clearly without duplication.', 'Use units and symbols consistently.'], formulas: ['Representative fraction (RF) = drawing length / actual length (same units)'], practicalApplication: 'Site plans, component drawings and manufacturing documentation.' },
    ],
    shortQuestions: ['What is engineering drawing?', 'Name four types of lines.', 'Define representative fraction.', 'What is dimensioning?', 'Why are drawing standards important?'],
    longQuestions: ['Explain drawing instruments and conventional line types.', 'Construct and use a suitable scale for a given representative fraction.', 'Explain the principles and methods of dimensioning.'],
    mcqs: [
      { question: 'A centre line is commonly represented by:', options: ['Long and short dashed pattern', 'A thick continuous line only', 'A freehand zigzag only', 'A filled rectangle'], answer: 'Long and short dashed pattern', explanation: 'Centre lines conventionally use a repeating long-short dash pattern.' },
      { question: 'Representative fraction is the ratio of:', options: ['Drawing length to actual length', 'Actual length to mass', 'Area to volume', 'Angle to radius'], answer: 'Drawing length to actual length', explanation: 'Both lengths must be expressed in the same units.' },
    ],
  },
  {
    title: 'Geometrical Constructions and Curves',
    description: 'Plane geometrical constructions and engineering curves used in technical drawing.',
    topics: [
      { title: 'Geometrical constructions', explanation: 'Geometrical constructions use standard methods to divide lines and angles, construct polygons and create tangencies. Accuracy depends on correct use of instruments and construction steps.', keyPoints: ['Draw light construction lines first.', 'Use geometric relationships rather than guessing.', 'Label important points clearly.', 'Darken final visible geometry after checking.'], practicalApplication: 'Component profiles, layouts and geometric design.' },
      { title: 'Engineering curves', explanation: 'Engineering curves such as conics and loci describe shapes generated by geometric conditions or motion. Their construction methods depend on the defining property of the curve.', keyPoints: ['Understand the focus-directrix definition of a conic.', 'Distinguish ellipse, parabola and hyperbola.', 'Select a suitable construction method.', 'Plot points accurately and draw a smooth curve.'], practicalApplication: 'Reflectors, mechanical profiles, trajectories and design geometry.' },
    ],
    shortQuestions: ['What is a locus?', 'Define ellipse.', 'Define parabola.', 'What is eccentricity?', 'Name two methods of constructing an ellipse.'],
    longQuestions: ['Construct an ellipse using a suitable standard method.', 'Explain the focus-directrix method for a conic.', 'Describe geometrical constructions used in engineering drawing.'],
    mcqs: [
      { question: 'The eccentricity of a parabola is:', options: ['1', 'Less than 1', 'Greater than 1', '0'], answer: '1', explanation: 'A parabola has eccentricity equal to one.' },
      { question: 'An ellipse has eccentricity:', options: ['Between 0 and 1', 'Exactly 1', 'Greater than 1', 'Always 2'], answer: 'Between 0 and 1', explanation: 'An ellipse has eccentricity less than one and greater than or equal to zero.' },
    ],
  },
  {
    title: 'Projection of Points and Lines',
    description: 'Principles of orthographic projection and projections of points and straight lines.',
    topics: [
      { title: 'Principles of orthographic projection', explanation: 'Orthographic projection represents a three-dimensional object using views formed by projectors perpendicular to the projection planes. First-angle and third-angle methods differ in the relative placement of views.', keyPoints: ['Identify HP and VP.', 'Understand front, top and side views.', 'Distinguish first-angle and third-angle projection.', 'Follow the projection convention specified in the drawing.'], practicalApplication: 'Manufacturing drawings and engineering communication.' },
      { title: 'Projection of points and straight lines', explanation: 'The projections of a point depend on its position relative to the horizontal and vertical planes. A straight line may be parallel, perpendicular or inclined to a reference plane, affecting its projected length and apparent orientation.', keyPoints: ['Locate points using distances from HP and VP.', 'Draw projectors perpendicular to the reference line.', 'Distinguish true length from apparent length.', 'Use auxiliary views when required.'], practicalApplication: 'Understanding component orientation and spatial geometry.' },
    ],
    shortQuestions: ['Define orthographic projection.', 'What are HP and VP?', 'Differentiate first-angle and third-angle projection.', 'What is true length?', 'What is an auxiliary view?'],
    longQuestions: ['Explain the principles of orthographic projection with view arrangement.', 'Draw projections of a point in different quadrants.', 'Explain projection of a line inclined to HP and VP.'],
    mcqs: [
      { question: 'HP stands for:', options: ['Horizontal Plane', 'Height Projection', 'Hidden Point', 'Horizontal Projector'], answer: 'Horizontal Plane', explanation: 'HP is the horizontal reference plane in engineering graphics.' },
      { question: 'In orthographic projection, projectors are:', options: ['Perpendicular to the projection plane', 'Always curved', 'Parallel to the object edges only', 'Randomly oriented'], answer: 'Perpendicular to the projection plane', explanation: 'Orthographic projectors meet the projection plane at right angles.' },
    ],
  },
  {
    title: 'Projection of Solids and Sections',
    description: 'Projection of regular solids and sectional views produced by cutting planes.',
    topics: [
      { title: 'Projection of solids', explanation: 'Solids such as prisms, pyramids, cylinders and cones are represented by their orthographic views. Their orientation relative to HP and VP determines the visible edges and projected shapes.', keyPoints: ['Identify the base shape and axis.', 'Begin with a simple position where possible.', 'Project corresponding corners and generators.', 'Show visible and hidden edges correctly.'], practicalApplication: 'Visualising manufactured components and structural forms.' },
      { title: 'Sections of solids and true shape', explanation: 'A cutting plane intersects a solid to create a sectional boundary. The sectional view shows the cut surface, and an auxiliary view can reveal the true shape of the section when the cutting plane is inclined.', keyPoints: ['Show the cutting-plane trace.', 'Locate intersection points systematically.', 'Hatch the cut material consistently.', 'Use an auxiliary view to obtain true shape when needed.'], practicalApplication: 'Understanding internal geometry and preparing manufacturing drawings.' },
    ],
    shortQuestions: ['Name four common engineering solids.', 'What is a section plane?', 'Define sectional view.', 'What is hatching?', 'Why is a true shape required?'],
    longQuestions: ['Explain the procedure for projecting a prism or pyramid.', 'Construct the sectional view of a solid cut by an inclined plane.', 'Explain how to obtain the true shape of a section.'],
    mcqs: [
      { question: 'Hatching in a sectional view indicates:', options: ['Cut material', 'Hidden edges only', 'Centre lines', 'Dimensions'], answer: 'Cut material', explanation: 'Hatching identifies the material exposed by the cutting plane.' },
      { question: 'A cylinder is classified as a:', options: ['Solid of revolution', 'Polyhedron only', 'Flat curve', 'Point'], answer: 'Solid of revolution', explanation: 'A cylinder can be generated by revolving a rectangle about an axis.' },
    ],
  },
  {
    title: 'Development of Surfaces and Isometric Views',
    description: 'Surface development, isometric projection and pictorial representation of solids.',
    topics: [
      { title: 'Development of surfaces', explanation: 'Development unfolds the surfaces of a three-dimensional object onto a plane. Parallel-line, radial-line and triangulation methods are selected according to the geometry of the solid.', keyPoints: ['Identify the surface type.', 'Choose parallel, radial or triangulation development.', 'Transfer lengths accurately.', 'Allow for seams or allowances when specified.'], practicalApplication: 'Sheet-metal fabrication, ducts, packaging and fabrication layouts.' },
      { title: 'Isometric projection and views', explanation: 'An isometric pictorial drawing shows three principal axes equally inclined in the drawing. Isometric projection uses foreshortened lengths, while an isometric view commonly uses true lengths along the isometric axes.', keyPoints: ['Draw the three isometric axes consistently.', 'Use the correct isometric scale for projection.', 'Represent circles as ellipses in isometric.', 'Distinguish isometric projection from isometric drawing.'], formulas: ['Isometric scale ≈ 0.816 × true length'], practicalApplication: 'Assembly illustrations, product visualisation and technical communication.' },
    ],
    shortQuestions: ['Define development of surfaces.', 'What is a radial-line method?', 'What is isometric projection?', 'State the approximate isometric scale factor.', 'How does a circle appear in an isometric view?'],
    longQuestions: ['Explain development methods for prisms, cylinders, pyramids and cones.', 'Construct the development of a specified solid.', 'Explain isometric axes and construct an isometric view of a simple object.'],
    mcqs: [
      { question: 'Radial-line development is commonly used for:', options: ['Pyramids and cones', 'Cubes only', 'Spheres only', 'Flat plates only'], answer: 'Pyramids and cones', explanation: 'Their lateral surface generators converge at an apex.' },
      { question: 'In an isometric projection, the approximate scale factor is:', options: ['0.816', '1.5', '2.0', '0.5'], answer: '0.816', explanation: 'Isometric lengths are approximately 0.816 times true lengths.' },
    ],
  },
];

const semester12Subjects: TechnicalSubject[] = [
  makeSubject(
    'cse-1-2-1',
    'Mathematics-II',
    'Differential equations, Laplace transforms and vector calculus methods used in engineering and computing.',
    mathematics2Units,
    '1-2',
  ),
  makeSubject(
    'cse-1-2-2',
    'Engineering Chemistry',
    'Chemical principles, electrochemistry, corrosion, polymers and water technology for engineering applications.',
    chemistryUnits,
    '1-2',
  ),
  makeSubject(
    'cse-1-2-3',
    'Data Structures',
    'Core data structures, algorithm analysis, linked lists, stacks, queues, trees, graphs and searching and sorting.',
    dataStructuresUnits,
    '1-2',
  ),
  makeSubject(
    'cse-1-2-4',
    'Engineering Graphics',
    'Engineering drawing conventions, geometric constructions, orthographic projection, sections, development and isometric views.',
    engineeringGraphicsUnits,
    '1-2',
  ),
];




type DetailedUnitSeed = {
  title: string;
  description: string;
  concept: string;
  method: string;
  application: string;
  keyPoints: string[];
};

type DetailedSubjectSeed = {
  id: string;
  name: string;
  semester: string;
  description: string;
  units: DetailedUnitSeed[];
};

function makeDetailedUnits(subject: DetailedSubjectSeed): UnitSeed[] {
  return subject.units.map((unit) => ({
    title: unit.title,
    description: unit.description,
    topics: [
      {
        title: `${unit.title}: principles and concepts`,
        explanation: unit.concept,
        keyPoints: unit.keyPoints,
        practicalApplication: unit.application,
      },
      {
        title: `${unit.title}: methods and problem solving`,
        explanation: unit.method,
        keyPoints: [
          `Identify the inputs, assumptions and expected output for ${unit.title.toLowerCase()}.`,
          'Select a suitable method and explain why it is appropriate.',
          'Work through the method in a clear, ordered sequence.',
          'Check correctness using a suitable example or test case.',
          'Discuss limitations, efficiency and practical trade-offs.',
        ],
        practicalApplication: unit.application,
      },
    ],
    shortQuestions: [
      `Define the important terms used in ${unit.title.toLowerCase()}.`,
      `Explain the main principle of ${unit.title.toLowerCase()}.`,
      `List the important steps or components involved.`,
      `Mention two applications of ${unit.title.toLowerCase()}.`,
      `State one advantage and one limitation of the techniques studied.`,
    ],
    longQuestions: [
      `Explain ${unit.title.toLowerCase()} with a neat diagram or suitable example.`,
      `Discuss the major methods used in ${unit.title.toLowerCase()} and compare their advantages and limitations.`,
      `Solve or analyse a practical problem based on ${unit.title.toLowerCase()}, showing the important steps.`,
    ],
    mcqs: [
      {
        question: `What should be identified first when solving a problem in ${unit.title.toLowerCase()}?`,
        options: ['Requirements and constraints', 'The final answer only', 'An unrelated algorithm', 'The output format only'],
        answer: 'Requirements and constraints',
        explanation: 'A sound technical solution starts by understanding the problem, requirements and constraints.',
      },
      {
        question: `A reliable implementation of ${unit.title.toLowerCase()} should be:`,
        options: ['Tested against suitable cases', 'Accepted without checking', 'Independent of requirements', 'Based only on guesswork'],
        answer: 'Tested against suitable cases',
        explanation: 'Testing checks whether the selected method behaves as expected for representative and boundary cases.',
      },
    ],
  }));
}

const detailedUpperSeeds: DetailedSubjectSeed[] = [
  {
    id: 'cse-2-1-2', name: 'Object Oriented Programming', semester: '2-1',
    description: 'Object-oriented programming using Java concepts including classes, objects, inheritance, polymorphism, interfaces and exception handling.',
    units: [
      { title: 'Object-Oriented Programming Fundamentals', description: 'Programming paradigms and the core object-oriented model.',
        concept: 'Object-oriented programming organises a program as interacting objects. Each object combines state, represented by fields, with behaviour, represented by methods. A class defines the common structure and behaviour from which objects are created. The main principles are abstraction, encapsulation, inheritance and polymorphism.',
        method: 'To design an object-oriented solution, identify the entities in the problem, assign each entity suitable data and operations, define relationships between classes, and create objects that collaborate to complete the required tasks. Keep responsibilities focused and expose only the operations that other objects need.',
        application: 'Modular application development, reusable business systems, mobile applications and simulations.',
        keyPoints: ['A class is a blueprint; an object is an instance.', 'Encapsulation groups data with the methods that operate on it.', 'Abstraction exposes essential behaviour and hides implementation detail.', 'Inheritance models an appropriate is-a relationship.', 'Polymorphism allows a common interface to have different implementations.'] },
      { title: 'Classes, Objects, Methods and Constructors', description: 'Class declaration, object creation, fields, methods, constructors and access control.',
        concept: 'A class declares instance variables and methods. An object is created from a class and has its own instance state. Constructors initialise new objects and may be overloaded to support different initialisation requirements. Access modifiers control which parts of a class can be used by other code.',
        method: 'Define a class with private fields, provide constructors that establish valid initial state, and expose controlled operations through public methods. Use method overloading when the same operation is meaningful for different parameter lists, and use static members only for class-level data or behaviour.',
        application: 'Modelling students, accounts, products, employees and other entities in software.',
        keyPoints: ['Constructors have the same name as the class and no return type.', 'The this reference identifies the current object.', 'Private fields support information hiding.', 'Method overloading uses different parameter lists.', 'Static members belong to the class rather than an individual object.'] },
      { title: 'Inheritance and Polymorphism', description: 'Extending classes, method overriding, dynamic method dispatch and reuse.',
        concept: 'Inheritance allows a subclass to derive fields and methods from a superclass. A subclass can add specialised behaviour or override inherited methods. Runtime polymorphism occurs when an overridden method is selected according to the actual object type rather than only the reference type.',
        method: 'Create a superclass for genuinely shared behaviour, derive specialised subclasses with extends, and override methods where behaviour differs. Use superclass references to work with related objects through a common contract, while avoiding deep or inappropriate inheritance hierarchies.',
        application: 'Extensible applications, GUI components, employee hierarchies and reusable frameworks.',
        keyPoints: ['Java classes support single inheritance.', 'The super keyword accesses superclass constructors or members.', 'Overriding redefines inherited instance-method behaviour.', 'Dynamic dispatch selects an overridden method at runtime.', 'Prefer composition when a has-a relationship is more accurate.'] },
      { title: 'Packages, Interfaces and Abstract Classes', description: 'Organising code and defining reusable contracts.',
        concept: 'Packages group related types and help manage namespaces and access. An interface defines a contract that implementing classes agree to provide. An abstract class can combine shared implementation with abstract operations that subclasses must complete.',
        method: 'Place related classes in packages, import types where needed, and define interfaces around capabilities rather than concrete implementations. Use an abstract class when related subclasses share state or common implementation; use interfaces to support multiple independent capabilities.',
        application: 'Layered applications, plug-in systems, testing, and loosely coupled software design.',
        keyPoints: ['Packages organise related classes and interfaces.', 'A class can implement multiple interfaces.', 'An abstract class cannot be instantiated directly.', 'Interfaces support programming to a contract.', 'Access control affects visibility across packages.'] },
      { title: 'Exception Handling and Java I/O', description: 'Handling abnormal conditions and reading or writing data.',
        concept: 'An exception represents an event that interrupts the normal flow of a program. Java uses try, catch, finally, throw and throws to handle exceptional conditions. Input/output classes provide mechanisms for reading and writing byte or character data.',
        method: 'Place statements that may fail inside try blocks, catch specific exceptions that can be handled meaningfully, and release resources reliably using try-with-resources. Select byte streams for binary data and character readers or writers for text.',
        application: 'File processing, network programs, data import/export and robust application workflows.',
        keyPoints: ['Checked exceptions must be caught or declared.', 'Runtime exceptions commonly indicate programming or input errors.', 'Use specific catch clauses rather than swallowing all errors.', 'Try-with-resources closes supported resources automatically.', 'Choose character or byte streams according to the data.'] },
    ],
  },
  {
    id: 'cse-2-2-1', name: 'Design and Analysis of Algorithms', semester: '2-2',
    description: 'Algorithm design, asymptotic analysis, divide and conquer, greedy algorithms, dynamic programming and graph algorithms.',
    units: [
      { title: 'Algorithm Analysis and Asymptotic Notation', description: 'Correctness, efficiency and growth-rate analysis.',
        concept: 'An algorithm is a finite, unambiguous sequence of steps that solves a defined problem. Analysis estimates time and space requirements as input size grows. Big-O gives an asymptotic upper bound, Big-Omega a lower bound and Big-Theta a tight bound.',
        method: 'Define the input size, identify the dominant operation, count how often it executes, and express the growth rate while ignoring constant factors and lower-order terms. Analyse best, average and worst cases where these distinctions matter.',
        application: 'Comparing implementations and selecting algorithms for large datasets.',
        keyPoints: ['Correctness means the algorithm produces the required result.', 'Time complexity models operation growth.', 'Space complexity measures additional memory requirements.', 'Nested loops often produce polynomial growth.', 'Asymptotic notation abstracts machine-specific constants.'] },
      { title: 'Divide and Conquer', description: 'Recursive decomposition, solving subproblems and combining results.',
        concept: 'Divide and conquer breaks a problem into smaller subproblems of the same or related type, solves them recursively, and combines their solutions. Merge sort and binary search are standard examples. Recurrence relations describe the running time of recursive algorithms.',
        method: 'Identify the divide, conquer and combine stages, establish the base case, write a recurrence for the work, and solve it using expansion, recursion trees or the Master Theorem when its conditions apply.',
        application: 'Efficient sorting, searching, multiplication and geometric algorithms.',
        keyPoints: ['A base case stops recursion.', 'Subproblems should be smaller than the original problem.', 'Merge sort uses divide and combine stages.', 'Binary search halves a sorted search interval.', 'Recurrences model recursive running time.'] },
      { title: 'Greedy Algorithms', description: 'Local-choice strategies and proof of optimality.',
        concept: 'A greedy algorithm repeatedly makes a locally best feasible choice. Greedy methods are optimal only for problems with suitable properties, such as the greedy-choice property and optimal substructure. Examples include activity selection and minimum spanning tree algorithms.',
        method: 'Specify the candidate choices, selection rule and feasibility test. Prove that choosing the locally best candidate can be part of an optimal solution, then show that the remaining subproblem has the same structure.',
        application: 'Scheduling, network design, compression and resource allocation.',
        keyPoints: ['A greedy choice is made without revisiting earlier choices.', 'Feasibility constraints must be maintained.', 'Local optimality does not guarantee global optimality for every problem.', 'Kruskal and Prim construct minimum spanning trees.', 'Huffman coding uses repeated minimum-frequency combinations.'] },
      { title: 'Dynamic Programming and Backtracking', description: 'Overlapping subproblems, optimal substructure and systematic search.',
        concept: 'Dynamic programming stores solutions to overlapping subproblems to avoid repeated computation. It may use memoisation or tabulation. Backtracking explores a search space incrementally and abandons a partial candidate when it cannot lead to a valid solution.',
        method: 'For dynamic programming, define the state, recurrence, base cases and evaluation order. For backtracking, define the choices, constraints and stopping condition, then undo a choice when exploring another branch.',
        application: 'Knapsack, sequence optimisation, scheduling, constraint satisfaction and combinatorial search.',
        keyPoints: ['Overlapping subproblems make stored results useful.', 'Optimal substructure supports recurrence-based solutions.', 'Memoisation is top-down; tabulation is bottom-up.', 'Backtracking prunes infeasible partial solutions.', 'State design is central to dynamic-programming correctness.'] },
      { title: 'Graph Algorithms and Complexity Classes', description: 'Graph traversal, shortest paths, spanning trees and computational complexity.',
        concept: 'Graph algorithms solve problems involving vertices and edges. BFS explores by distance in unweighted graphs, DFS explores paths, Dijkstra finds shortest paths with non-negative edge weights, and minimum spanning tree algorithms connect all vertices with minimum total edge weight. Complexity classes describe problem difficulty.',
        method: 'Choose a graph representation, identify whether the graph is directed or weighted, select an algorithm whose assumptions fit, and analyse its time and space complexity. Distinguish decision problems from optimisation problems when discussing P and NP.',
        application: 'Routing, dependency analysis, communication networks and resource planning.',
        keyPoints: ['BFS commonly uses a queue.', 'DFS uses recursion or an explicit stack.', 'Dijkstra requires non-negative edge weights.', 'A spanning tree connects all vertices without cycles.', 'P and NP classify decision problems by verification and solution time.'] },
    ],
  },
  {
    id: 'cse-2-2-4', name: 'Java Programming', semester: '2-2',
    description: 'Java syntax, object-oriented programming, exception handling, collections, multithreading and file handling.',
    units: [
      { title: 'Java Fundamentals and Program Structure', description: 'Java platform, syntax, data types, operators and control flow.',
        concept: 'Java source code is compiled into bytecode that runs on a Java Virtual Machine. A Java program uses classes and methods, with main serving as the conventional entry point for a standalone application. Primitive types, reference types and variables represent program data.',
        method: 'Create a class, define the main method, declare appropriately typed variables, use expressions and control statements, then compile and run the program. Use meaningful names and validate input before processing it.',
        application: 'Cross-platform desktop, server, Android-related and enterprise software development.',
        keyPoints: ['The JVM executes Java bytecode.', 'Java is statically typed.', 'Primitive and reference types behave differently.', 'Control flow includes selection and iteration.', 'The compiler reports syntax and type errors.'] },
      { title: 'Classes, Objects and Encapsulation', description: 'Object creation, constructors, methods and access control.',
        concept: 'A class defines the data and behaviour of objects. Constructors initialise instances, and methods implement operations. Encapsulation protects an object’s internal state by controlling access through methods and access modifiers.',
        method: 'Declare fields with suitable visibility, initialise them through constructors, and provide methods that maintain valid object state. Use method overloading where different parameter lists represent the same logical operation.',
        application: 'Building maintainable applications with clear object responsibilities.',
        keyPoints: ['Objects are instances of classes.', 'Constructors initialise objects.', 'Private fields support encapsulation.', 'this refers to the current instance.', 'Static members are shared at class level.'] },
      { title: 'Inheritance, Interfaces and Polymorphism', description: 'Class extension, overriding and abstraction.',
        concept: 'Inheritance derives a specialised class from an existing class. Interfaces specify behaviour contracts, while abstract classes can share implementation. Polymorphism allows code to use a common supertype while the actual object supplies specialised behaviour.',
        method: 'Use inheritance only when the subclass is a valid specialised form of its superclass. Override methods for specialised behaviour, implement interfaces for capabilities, and use dynamic dispatch through superclass or interface references.',
        application: 'Reusable frameworks, service implementations and extensible application architectures.',
        keyPoints: ['extends establishes class inheritance.', 'implements declares interface implementation.', 'Overriding differs from overloading.', 'Abstract classes cannot be instantiated.', 'Runtime polymorphism uses dynamic method dispatch.'] },
      { title: 'Exception Handling and Multithreading', description: 'Robust error handling and concurrent execution.',
        concept: 'Exception handling separates normal logic from error-handling logic. Multithreading allows multiple execution paths within a process. Shared mutable data can create race conditions, so coordination and synchronisation are important.',
        method: 'Use try-catch-finally or try-with-resources for failures and cleanup. Create threads through Thread or Runnable, protect critical shared state with suitable synchronisation, and avoid unnecessary shared mutable data.',
        application: 'Responsive interfaces, concurrent server requests and background processing.',
        keyPoints: ['Checked exceptions are subject to compile-time handling rules.', 'finally is used for cleanup when appropriate.', 'Runnable represents a task that can execute on a thread.', 'Race conditions arise from unsynchronised shared access.', 'Synchronization coordinates access to critical sections.'] },
      { title: 'Collections, Generics and File Handling', description: 'Collection framework, type safety and persistent data.',
        concept: 'The Java Collections Framework provides interfaces and implementations for lists, sets, queues and maps. Generics provide compile-time type safety. File APIs and streams support persistent input and output.',
        method: 'Choose List when order and duplicates matter, Set for uniqueness, Queue for processing order, and Map for key-value lookup. Use generic type parameters and close file resources reliably.',
        application: 'Data processing, configuration storage, record management and application persistence.',
        keyPoints: ['ArrayList supports indexed list access.', 'HashSet stores unique elements without guaranteed iteration order.', 'HashMap maps keys to values.', 'Generics reduce unsafe casts.', 'Try-with-resources manages closeable file resources.'] },
    ],
  },
  {
    id: 'cse-3-1-1', name: 'Computer Networks', semester: '3-1',
    description: 'Network architecture, transmission, data-link protocols, IP addressing, routing, transport and application services.',
    units: [
      { title: 'Network Fundamentals and Architectures', description: 'Network types, topologies, layered models and transmission media.',
        concept: 'A computer network connects devices so they can exchange data and share resources. Networks are classified by scale and purpose. Layered architectures divide communication into responsibilities; the OSI model has seven layers, while the Internet protocol suite groups practical protocols into layers.',
        method: 'Identify communicating endpoints, select a suitable topology and medium, and map each communication task to the appropriate layer. Encapsulation adds protocol information as data moves down the sending stack; decapsulation removes it at the receiver.',
        application: 'Campus networks, enterprise infrastructure, the internet and cloud connectivity.',
        keyPoints: ['LAN, MAN and WAN describe network scope.', 'Topology describes the arrangement of network links.', 'OSI has seven conceptual layers.', 'TCP/IP is the practical Internet protocol suite.', 'Bandwidth, delay, jitter and loss affect performance.'] },
      { title: 'Physical Layer and Transmission Media', description: 'Signals, encoding, multiplexing and communication channels.',
        concept: 'The physical layer transmits raw bits over a medium. Data may be represented using electrical, optical or radio signals. Transmission media include twisted pair, coaxial cable, optical fibre and wireless channels; each has different capacity, attenuation, interference and deployment characteristics.',
        method: 'Choose a medium based on distance, data rate, cost, environment and interference. Apply suitable line coding or modulation, and use multiplexing when multiple signals share a channel.',
        application: 'Ethernet cabling, fibre backbones, Wi-Fi and mobile communication.',
        keyPoints: ['Analog and digital signals represent information differently.', 'Attenuation reduces signal strength.', 'Fibre supports high capacity over long distances.', 'Multiplexing shares a communication channel.', 'Modulation maps information onto a carrier signal.'] },
      { title: 'Data Link Layer and Medium Access', description: 'Framing, error detection, flow control and shared-medium access.',
        concept: 'The data-link layer transfers frames between directly connected nodes. It provides framing and may provide error detection, flow control and access control. Ethernet is widely used in wired local networks, while wireless LANs use medium-access procedures suited to radio channels.',
        method: 'Divide network-layer packets into frames, add link-layer addressing and error-checking information, and use the appropriate access method. Detect corrupted frames with checksums or CRC and apply retransmission where the protocol supports it.',
        application: 'Ethernet switches, Wi-Fi access points and local network communication.',
        keyPoints: ['Frames are data-link protocol units.', 'MAC addresses identify local network interfaces.', 'CRC detects many transmission errors.', 'Switches forward frames using learned MAC tables.', 'Shared media require an access-control method.'] },
      { title: 'Network Layer and Routing', description: 'IP addressing, subnetting, forwarding and routing algorithms.',
        concept: 'The network layer provides logical addressing and packet forwarding across interconnected networks. IP addresses identify interfaces and prefixes identify networks. Routers use routing information to select next hops toward destinations.',
        method: 'Determine the destination prefix, apply the subnet mask or prefix length, and select the matching route using longest-prefix matching. Routing protocols exchange reachability information and update forwarding decisions as network conditions change.',
        application: 'Internet routing, subnet design and enterprise network segmentation.',
        keyPoints: ['IPv4 uses 32-bit addresses.', 'IPv6 uses 128-bit addresses.', 'A subnet prefix identifies the network portion.', 'Routers forward packets between networks.', 'Longest-prefix matching selects the most specific route.'] },
      { title: 'Transport and Application Layer Protocols', description: 'End-to-end transport, reliability, congestion and application protocols.',
        concept: 'The transport layer provides communication between application processes. TCP offers a reliable, ordered byte stream with connection management and congestion control; UDP provides datagrams with lower protocol overhead but no built-in delivery guarantee. Application protocols define services such as web access, name resolution and email.',
        method: 'Choose TCP when reliable ordered delivery is needed and UDP when application-specific timing or lightweight datagrams are suitable. Use ports to identify services and examine DNS, HTTP/HTTPS and email protocols at the application layer.',
        application: 'Web browsing, streaming, file transfer, online gaming and email.',
        keyPoints: ['TCP is connection-oriented and reliable.', 'UDP is connectionless and message-oriented.', 'Port numbers identify transport endpoints.', 'DNS maps names to resource records such as IP addresses.', 'HTTP defines request-response communication for web resources.'] },
    ],
  },
  {
    id: 'cse-3-1-2', name: 'Theory of Computation', semester: '3-1',
    description: 'Formal languages, finite automata, regular expressions, grammars, pushdown automata and Turing machines.',
    units: [
      { title: 'Mathematical Foundations and Finite Automata', description: 'Alphabets, strings, languages and deterministic finite automata.',
        concept: 'An alphabet is a finite set of symbols, a string is a finite sequence of symbols, and a language is a set of strings. A deterministic finite automaton consists of states, an input alphabet, a transition function, a start state and accepting states.',
        method: 'Define the language precisely, identify the information the machine must remember, create states for those conditions, define transitions for every input symbol and mark accepting states. Test representative accepted and rejected strings.',
        application: 'Pattern recognition, lexical analysis and simple protocol-state modelling.',
        keyPoints: ['The empty string is denoted by ε.', 'A DFA has exactly one transition for each state-symbol pair.', 'A language is accepted when processing ends in an accepting state.', 'Finite automata have finite memory.', 'State diagrams visualise transitions.'] },
      { title: 'Nondeterministic Automata and Regular Languages', description: 'NFA, ε-transitions, equivalence and closure properties.',
        concept: 'A nondeterministic finite automaton may have multiple possible transitions for an input symbol and may include ε-transitions. NFAs and DFAs recognise exactly the regular languages, although their state counts can differ.',
        method: 'Construct an NFA from a language description or regular expression, then convert it to a DFA using subset construction. Compute ε-closures where required and verify equivalence by comparing accepted strings or language properties.',
        application: 'Regular pattern matching and the construction of lexical analysers.',
        keyPoints: ['An NFA may have zero, one or several next states.', 'ε-transitions consume no input symbol.', 'Subset construction converts an NFA to a DFA.', 'DFA and NFA have equal expressive power.', 'Regular languages are closed under common operations.'] },
      { title: 'Regular Expressions and Regular Grammars', description: 'Regular-expression operators, language descriptions and grammar equivalence.',
        concept: 'Regular expressions describe regular languages using union, concatenation and Kleene star. Regular grammars generate regular languages through restricted production rules and are equivalent in expressive power to finite automata.',
        method: 'Translate a language requirement into a regular expression, construct an equivalent automaton when useful, or derive a regular grammar. Use precedence and parentheses carefully to avoid changing the described language.',
        application: 'Input validation, text search, token definitions and lexical analysis.',
        keyPoints: ['Union represents alternatives.', 'Concatenation joins language expressions.', 'Kleene star permits zero or more repetitions.', 'Regular grammars use restricted linear productions.', 'Every regular expression has an equivalent finite automaton.'] },
      { title: 'Context-Free Grammars and Pushdown Automata', description: 'CFG derivations, parse trees, ambiguity and stack-based automata.',
        concept: 'A context-free grammar uses productions with a single non-terminal on the left-hand side. It generates nested structures that regular languages cannot generally describe. A pushdown automaton extends finite-state control with a stack, allowing it to recognise context-free languages.',
        method: 'Write productions for the language, derive strings using leftmost or rightmost derivations, draw parse trees and examine ambiguity. For a PDA, define stack operations that track nested or recursive structure.',
        application: 'Programming-language syntax, arithmetic expressions and structured document parsing.',
        keyPoints: ['A CFG production has one non-terminal on its left side.', 'A parse tree represents a derivation.', 'Ambiguous grammars can give a string multiple parse trees.', 'A PDA uses a stack as additional memory.', 'Balanced parentheses are a classic context-free language.'] },
      { title: 'Turing Machines and Decidability', description: 'Turing-machine model, computability, reductions and complexity introduction.',
        concept: 'A Turing machine is an abstract model of computation with a finite control, an unbounded tape and a read-write head. Decidability asks whether an algorithm can always determine the answer and halt for every input. Some problems are undecidable.',
        method: 'Describe the machine’s states, tape alphabet, transition rules and halting conditions. To reason about undecidability, use known undecidable problems and reductions that show a hypothetical solver would imply a solution to an impossible task.',
        application: 'Understanding the theoretical limits of programs, verification and computation.',
        keyPoints: ['A Turing machine reads and writes tape symbols.', 'A decider halts on every input.', 'A recogniser may fail to halt on non-members.', 'The halting problem is undecidable.', 'Reductions transfer difficulty between problems.'] },
    ],
  },
  {
    id: 'cse-3-1-3', name: 'Software Engineering', semester: '3-1',
    description: 'Software development processes, requirements, modelling, design, testing, quality and project management.',
    units: [
      { title: 'Software Process Models and Agile Development', description: 'Software lifecycle, process activities and iterative development.',
        concept: 'Software engineering applies systematic methods to develop and maintain software. A software lifecycle includes requirements, design, implementation, testing, deployment and maintenance. Process models organise these activities; Agile approaches deliver work iteratively and incorporate feedback.',
        method: 'Select a process model according to project uncertainty, risk, team capability and delivery constraints. Plan iterations, maintain a prioritised backlog, review increments with stakeholders and adapt based on feedback.',
        application: 'Planning student projects, commercial applications and large software systems.',
        keyPoints: ['A lifecycle organises software work.', 'Waterfall is sequential and plan-driven.', 'Iterative models deliver repeated increments.', 'Agile emphasises collaboration and feedback.', 'Risk should be managed throughout development.'] },
      { title: 'Requirements Engineering', description: 'Elicitation, analysis, specification, validation and traceability.',
        concept: 'Requirements state the services a system must provide and the constraints under which it operates. Functional requirements describe behaviour; non-functional requirements describe qualities such as performance, security, usability and reliability.',
        method: 'Elicit requirements through interviews, observation, workshops and document analysis. Resolve conflicts, prioritise needs, write testable statements, validate them with stakeholders and maintain traceability as the system changes.',
        application: 'Reducing ambiguity before design and preventing costly scope misunderstandings.',
        keyPoints: ['Functional requirements specify system behaviour.', 'Non-functional requirements specify quality constraints.', 'Use cases describe interactions with actors.', 'Requirements should be clear and verifiable.', 'Traceability links requirements to design and tests.'] },
      { title: 'Software Design and UML Modelling', description: 'Architecture, modularity, design principles and UML diagrams.',
        concept: 'Software design transforms requirements into an implementable structure. Architecture identifies major components and their relationships, while detailed design defines classes, interfaces and algorithms. UML provides standard diagrams for structural and behavioural views.',
        method: 'Separate responsibilities into cohesive modules, minimise unnecessary coupling, define interfaces and model important interactions. Use class diagrams for structure, sequence diagrams for interactions and activity diagrams for workflows.',
        application: 'Designing maintainable web, mobile and enterprise applications.',
        keyPoints: ['High cohesion and low coupling support maintainability.', 'Class diagrams show classes and relationships.', 'Sequence diagrams show message order over time.', 'Encapsulation protects internal state.', 'Design patterns describe reusable solutions to recurring problems.'] },
      { title: 'Software Testing and Quality Assurance', description: 'Testing levels, test design, verification, validation and quality.',
        concept: 'Testing evaluates software to reveal defects and provide evidence about quality. Unit testing checks components, integration testing checks interactions, system testing checks the complete system and acceptance testing checks stakeholder needs. Verification asks whether the product is built correctly; validation asks whether the right product is built.',
        method: 'Derive test cases from requirements, include normal, boundary and invalid inputs, define expected results and record defects reproducibly. Automate repeatable tests and use reviews and static analysis as complementary quality practices.',
        application: 'Improving release confidence and reducing defects in deployed applications.',
        keyPoints: ['Unit tests target small components.', 'Integration tests examine interfaces between modules.', 'Black-box tests derive from external behaviour.', 'Boundary-value analysis tests edge conditions.', 'Regression testing checks that changes have not broken existing behaviour.'] },
      { title: 'Project Planning, Estimation and Maintenance', description: 'Scheduling, effort estimation, risk, configuration and maintenance.',
        concept: 'Software project management coordinates scope, time, cost, people, quality and risk. Estimation predicts effort and resources, scheduling assigns work over time, and configuration management controls changes to project artefacts. Maintenance modifies software after delivery.',
        method: 'Break work into manageable tasks, estimate effort using evidence and comparable work, identify dependencies, assign responsibilities and monitor progress. Track risks and changes, review milestones and classify maintenance as corrective, adaptive, perfective or preventive.',
        application: 'Managing team assignments, product releases and long-term software support.',
        keyPoints: ['A work breakdown structure decomposes project scope.', 'Gantt charts communicate schedules.', 'Risk analysis considers probability and impact.', 'Version control records changes to artefacts.', 'Maintenance continues after initial deployment.'] },
    ],
  },
  {
    id: 'cse-3-2-4', name: 'Computer Graphics', semester: '3-2',
    description: 'Graphics systems, geometric transformations, viewing, clipping, raster algorithms, curves, surfaces and rendering.',
    units: [
      { title: 'Introduction to Computer Graphics and Display Systems', description: 'Graphics applications, display devices, frame buffers and raster systems.',
        concept: 'Computer graphics creates, stores and manipulates visual images using computers. A graphics system includes input devices, processing hardware, display devices and software. Raster displays represent an image as a grid of pixels stored in a frame buffer.',
        method: 'Represent objects using geometric or image data, transform them into a display coordinate system, and map the resulting image to pixels. Consider resolution, colour depth, refresh behaviour and memory requirements.',
        application: 'User interfaces, games, scientific visualisation, CAD and medical imaging.',
        keyPoints: ['A pixel is the smallest addressable picture element.', 'Resolution describes the number of pixels.', 'A frame buffer stores pixel values.', 'Raster graphics represent images as pixel grids.', 'Vector descriptions represent geometric primitives.'] },
      { title: '2D Transformations and Viewing', description: 'Translation, scaling, rotation, reflection and homogeneous coordinates.',
        concept: 'Two-dimensional transformations change an object’s position, size or orientation. Translation shifts coordinates, scaling changes dimensions, rotation turns an object about a point, and reflection mirrors it. Homogeneous coordinates allow these operations to be represented using matrix multiplication.',
        method: 'Represent points with homogeneous coordinates, construct the required transformation matrices and multiply them in the correct order. Use composite transformations to combine operations and transform about an arbitrary fixed point by translating to and from the origin.',
        application: 'Sprite movement, diagram editing, layout engines and 2D animation.',
        keyPoints: ['Translation adds displacement to coordinates.', 'Scaling multiplies coordinate components.', 'Rotation uses sine and cosine terms.', 'Transformation order generally matters.', 'Homogeneous coordinates support matrix composition.'] },
      { title: 'Line, Circle and Polygon Drawing Algorithms', description: 'Rasterisation of primitives and scan conversion.',
        concept: 'Rasterisation converts geometric primitives into discrete pixels. Line algorithms such as DDA and Bresenham choose pixels that approximate an ideal line. Circle algorithms exploit symmetry to reduce computation, while polygon filling determines which pixels lie inside a boundary.',
        method: 'For a line, step through the major coordinate and update the minor coordinate using an incremental decision parameter. For circles, calculate points in one octant and reflect them by symmetry. For polygon filling, use a scan-line or boundary-based method.',
        application: 'Rendering shapes, charts, diagrams and game graphics.',
        keyPoints: ['DDA uses incremental coordinate updates.', 'Bresenham uses integer decision calculations.', 'Circle symmetry reduces repeated calculations.', 'Scan-line filling processes horizontal spans.', 'Clipping removes portions outside a viewing region.'] },
      { title: '2D and 3D Viewing and Clipping', description: 'Window-to-viewport mapping, projection and visible-region processing.',
        concept: 'Viewing determines which part of a scene is displayed and how it maps to the output device. A window defines a region in world coordinates and a viewport defines its display area. Three-dimensional projection maps spatial points to a two-dimensional image using parallel or perspective projection.',
        method: 'Define the viewing window and viewport, apply the window-to-viewport mapping, and clip primitives against the viewing boundary. For 3D scenes, select a projection and apply viewing transformations before rasterisation.',
        application: 'CAD viewports, map interfaces, 3D modelling and game cameras.',
        keyPoints: ['A window is defined in world coordinates.', 'A viewport is defined in device coordinates.', 'Clipping discards invisible portions.', 'Parallel projection preserves parallel lines.', 'Perspective projection models depth-dependent size.'] },
      { title: 'Curves, Surfaces, Animation and Rendering', description: 'Curve representation, surface modelling, colour, shading and motion.',
        concept: 'Curves and surfaces provide compact descriptions of smooth geometry. Bézier curves are controlled by control points and Bernstein polynomials; spline methods provide piecewise smooth curves. Rendering converts scene geometry, materials and lighting into an image, while animation changes scene properties over time.',
        method: 'Choose control points and curve representation, evaluate points along the parameter range, define surface geometry and normals, and apply a lighting and shading model. For animation, define keyframes and interpolate position, orientation or other properties.',
        application: '3D modelling, product visualisation, animation, simulation and digital content creation.',
        keyPoints: ['Bézier curves are controlled by control points.', 'Splines support smooth piecewise curve construction.', 'Surface normals affect lighting calculations.', 'Shading models estimate pixel intensity.', 'Keyframe animation interpolates between specified poses.'] },
    ],
  },
  {
    id: 'cse-4-1-2', name: 'Cyber Security', semester: '4-1',
    description: 'Information security principles, threats, cryptography, identity and access management, network and application security, risk and governance.',
    units: [
      { title: 'Security Fundamentals and Threats', description: 'CIA triad, assets, vulnerabilities, threats, attacks and security controls.',
        concept: 'Cyber security protects systems, networks and information against unauthorised access, disruption, modification and destruction. Confidentiality, integrity and availability form the CIA triad. Risk arises when a threat can exploit a vulnerability and cause harm to an asset.',
        method: 'Identify assets and their value, list relevant threats and vulnerabilities, estimate likelihood and impact, and select preventive, detective and corrective controls. Reassess risk as systems and threats change.',
        application: 'Securing student systems, organisations, cloud services and personal devices.',
        keyPoints: ['Confidentiality limits information disclosure.', 'Integrity protects information from improper change.', 'Availability supports timely access to services.', 'A vulnerability is a weakness that may be exploited.', 'Controls reduce likelihood or impact of risk.'] },
      { title: 'Cryptography and Data Protection', description: 'Symmetric and asymmetric encryption, hashing, signatures and key management.',
        concept: 'Cryptography protects information using mathematical techniques. Symmetric encryption uses a shared secret key; asymmetric cryptography uses related public and private keys. Cryptographic hashes produce fixed-length digests, and digital signatures support integrity and authentication.',
        method: 'Choose a well-reviewed standard for the required security goal, use secure modes and libraries, protect keys, and plan rotation and revocation. Use authenticated encryption where confidentiality and integrity are both required; never design a custom cipher for production use.',
        application: 'Secure web sessions, encrypted storage, software updates and digital identity.',
        keyPoints: ['Symmetric encryption uses a shared secret key.', 'Public-key systems use public and private key pairs.', 'Hashing is not the same as encryption.', 'Digital signatures support integrity and origin authentication.', 'Key management is essential to cryptographic security.'] },
      { title: 'Authentication and Access Control', description: 'Identity verification, authorisation, permissions and account protection.',
        concept: 'Authentication verifies who or what is requesting access. Authorisation determines what an authenticated identity may do. Access-control models include discretionary, mandatory and role-based approaches. Multi-factor authentication combines independent factor types.',
        method: 'Assign unique identities, verify credentials securely, apply least privilege, use roles or policies to grant only required permissions, and review access regularly. Store passwords using a suitable salted password-hashing scheme rather than reversible encryption.',
        application: 'Login systems, enterprise identity management and protected application APIs.',
        keyPoints: ['Authentication establishes identity.', 'Authorisation determines permitted actions.', 'Least privilege reduces unnecessary access.', 'MFA combines different factor categories.', 'Audit logs support investigation and accountability.'] },
      { title: 'Network, Web and Application Security', description: 'Secure protocols, firewalls, common web risks and defensive development.',
        concept: 'Network security protects communication and infrastructure through segmentation, filtering, monitoring and secure protocols. Application security addresses weaknesses such as injection, broken access control, insecure configuration and unsafe handling of sensitive data.',
        method: 'Use secure transport such as TLS, validate input on the server, encode output for its context, parameterise database queries, enforce authorisation on every protected operation and keep dependencies updated. Use layered controls rather than relying on one perimeter defence.',
        application: 'Securing websites, mobile backends, APIs, enterprise networks and cloud workloads.',
        keyPoints: ['Firewalls enforce traffic rules.', 'TLS protects data in transit.', 'Parameterized queries reduce SQL injection risk.', 'Server-side authorisation must not trust client UI state.', 'Patching reduces exposure to known vulnerabilities.'] },
      { title: 'Security Operations, Risk and Governance', description: 'Incident response, monitoring, backup, continuity and security policies.',
        concept: 'Security operations monitor systems, investigate suspicious activity and coordinate incident response. Governance defines responsibilities and policies, while risk management prioritises controls. Business continuity and disaster recovery prepare an organisation to maintain or restore essential services.',
        method: 'Prepare an incident-response plan, collect and protect logs, identify and contain incidents, eradicate causes, recover services and conduct a lessons-learned review. Test backups and recovery procedures rather than assuming they work.',
        application: 'Organisational security programmes, service operations and regulatory readiness.',
        keyPoints: ['Monitoring helps detect unusual activity.', 'Incident response should follow a prepared process.', 'Backups should be protected and restoration tested.', 'Policies define expected security behaviour.', 'Risk reviews should be repeated as conditions change.'] },
    ],
  },
  {
    id: 'cse-4-1-4', name: 'Elective-I', semester: '4-1',
    description: 'Placeholder for the college-approved first professional elective. Replace with the exact elective title and official unit syllabus.',
    units: [
      { title: 'Elective Overview and Foundations', description: 'Scope, motivation, terminology and prerequisite concepts for the selected elective.',
        concept: 'A professional elective provides focused study in a specialised area of computer science. The exact concepts depend on the course selected by the institution; students should begin with its scope, vocabulary, prerequisites and intended learning outcomes.',
        method: 'Confirm the approved elective title, obtain its course outline, identify prerequisite knowledge and organise the syllabus into topics and learning outcomes before adding course-specific notes.',
        application: 'Building specialised knowledge aligned with a chosen computing domain.',
        keyPoints: ['The exact elective is institution-dependent.', 'Use the approved course code and title.', 'Identify prerequisites before advanced study.', 'Map topics to course learning outcomes.', 'Do not treat this placeholder as an official syllabus.'] },
      { title: 'Core Models and Representations', description: 'Models and representations specified by the selected elective.',
        concept: 'Specialised computing courses use models to describe systems, data, processes or algorithms. The appropriate representation depends on the elective domain and should be taken from the approved syllabus and prescribed learning material.',
        method: 'For each model, define its elements and assumptions, explain how it represents the target problem, work through a course-relevant example and compare it with alternative representations.',
        application: 'Analysing and communicating domain-specific computing systems.',
        keyPoints: ['Define model terminology precisely.', 'State assumptions and constraints.', 'Use diagrams or mathematical notation where appropriate.', 'Connect representations to worked examples.', 'Compare alternatives using relevant criteria.'] },
      { title: 'Methods, Algorithms and Tools', description: 'Techniques and tools associated with the selected elective.',
        concept: 'Elective subjects commonly introduce specialised methods, algorithms or tools. Their purpose and correct use must be understood in the context of the chosen domain rather than inferred from a generic course label.',
        method: 'Identify the problem each method solves, study its input and output, practise it using a representative example and evaluate correctness, efficiency, security or quality as relevant to the subject.',
        application: 'Laboratory work, technical assignments and domain-specific software development.',
        keyPoints: ['Choose tools based on course requirements.', 'Understand method assumptions.', 'Practise with representative datasets or problems.', 'Evaluate results using suitable criteria.', 'Document tool versions and configurations.'] },
      { title: 'Design, Analysis and Applications', description: 'Applying elective concepts to engineering problems.',
        concept: 'The value of a professional elective comes from applying its concepts to a defined problem. A sound application identifies requirements, selects appropriate methods, justifies design decisions and evaluates results against measurable criteria.',
        method: 'Define a domain problem, identify constraints, select a suitable model or technique, implement or analyse a solution, and compare the result with expected behaviour or a baseline.',
        application: 'Mini-projects, case studies and specialised technical problem solving.',
        keyPoints: ['Start from a clear problem statement.', 'Justify the selected approach.', 'Consider performance and reliability.', 'Validate results against requirements.', 'Discuss limitations and possible improvements.'] },
      { title: 'Advanced Topics and Case Studies', description: 'Advanced developments and practical case-study review.',
        concept: 'Advanced study examines current developments, trade-offs and real-world case studies in the selected elective domain. The relevant trends and examples must be chosen after the exact elective is confirmed.',
        method: 'Review trusted technical material, identify the problem and context of each case study, evaluate the design choices and outcomes, and distinguish established practice from emerging research.',
        application: 'Seminar preparation, technical interviews and informed elective project selection.',
        keyPoints: ['Use recent and credible technical sources.', 'Separate evidence from opinion.', 'Explain trade-offs in each case study.', 'Identify open challenges.', 'Relate advanced topics to foundational concepts.'] },
    ],
  },
  {
    id: 'cse-4-2-1', name: 'Project Work', semester: '4-2',
    description: 'Final-year CSE project from problem identification through design, implementation, testing, evaluation and demonstration.',
    units: [
      { title: 'Problem Identification and Project Planning', description: 'Selecting a problem, defining objectives, scope and deliverables.',
        concept: 'A major project should address a clear and relevant problem with achievable objectives. A project proposal defines the problem, motivation, target users, scope, expected outcomes, constraints and measurable deliverables.',
        method: 'Study the problem context, consult stakeholders and literature, compare possible approaches, define objectives and scope, and prepare a milestone plan with responsibilities and risks.',
        application: 'Planning a capstone software, AI, systems or networking project.',
        keyPoints: ['Write a focused problem statement.', 'Set measurable objectives.', 'Define scope and exclusions.', 'Identify stakeholders and constraints.', 'Prepare milestones and a risk register.'] },
      { title: 'Literature Review and Requirement Specification', description: 'Reviewing prior work and documenting system requirements.',
        concept: 'A literature review analyses relevant prior work to understand existing approaches, limitations and opportunities. Requirements translate stakeholder needs into functional behaviour and non-functional quality constraints.',
        method: 'Search credible papers and documentation, compare approaches, record citations, identify a justified gap, then elicit and prioritise requirements. Write testable requirements and define acceptance criteria.',
        application: 'Establishing the project rationale and a verifiable development baseline.',
        keyPoints: ['Use credible and relevant sources.', 'Compare prior approaches rather than listing them.', 'Identify a specific gap or improvement.', 'Separate functional and non-functional requirements.', 'Define acceptance criteria for major requirements.'] },
      { title: 'System Architecture and Detailed Design', description: 'Architecture, data design, interfaces, algorithms and security planning.',
        concept: 'System design converts requirements into an architecture of components, data stores, interfaces and deployment elements. Detailed design specifies how each component behaves and communicates, including error handling and security boundaries.',
        method: 'Draw architecture and data-flow diagrams, define component responsibilities and APIs, design the database, choose algorithms and technologies, and document key trade-offs before implementation.',
        application: 'Creating a maintainable blueprint for the complete project.',
        keyPoints: ['Separate components by responsibility.', 'Define interfaces and data contracts.', 'Model data and relationships.', 'Plan authentication and authorisation where needed.', 'Record design decisions and trade-offs.'] },
      { title: 'Implementation, Integration and Testing', description: 'Building modules, integrating components and validating functionality.',
        concept: 'Implementation turns the design into working software or a technical system. Integration combines components and exposes interface defects. Testing checks whether the system satisfies requirements under normal, boundary and failure conditions.',
        method: 'Develop small modules under version control, review changes, integrate incrementally and execute unit, integration, system and acceptance tests. Track defects with reproducible steps and retest fixes.',
        application: 'Delivering a working prototype or complete capstone solution.',
        keyPoints: ['Use version control and meaningful commits.', 'Build and test incrementally.', 'Verify component interfaces.', 'Include boundary and failure cases.', 'Maintain a record of test results and defects.'] },
      { title: 'Evaluation, Documentation and Final Demonstration', description: 'Measuring outcomes, writing the report and presenting the project.',
        concept: 'Project evaluation compares actual results with stated objectives and acceptance criteria. Documentation explains the problem, related work, design, implementation, experiments, results, limitations and future work. A demonstration communicates the system’s operation and evidence of achievement.',
        method: 'Define evaluation metrics, collect repeatable measurements, present results with tables or figures, discuss limitations honestly, prepare a structured report and rehearse a demonstration that follows realistic user tasks.',
        application: 'Final project review, viva voce, portfolio presentation and handover.',
        keyPoints: ['Evaluate against the original objectives.', 'Report methods and results transparently.', 'Include diagrams and relevant evidence.', 'Acknowledge limitations and future scope.', 'Prepare for questions about design choices and testing.'] },
    ],
  },
  {
    id: 'cse-4-2-2', name: 'Professional Elective', semester: '4-2',
    description: 'Placeholder for the college-approved final professional elective; the exact subject and unit syllabus must be confirmed.',
    units: [
      { title: 'Elective Scope and Prerequisites', description: 'Course scope, learning outcomes and prerequisite review.',
        concept: 'The final professional elective is selected from the options approved by the institution. Its scope, terminology and prerequisites vary by course, so the official course outline is required to prepare accurate subject-specific notes.',
        method: 'Confirm the course title and code, obtain the approved syllabus, map its units and learning outcomes, and identify prerequisite concepts before studying advanced material.',
        application: 'Developing specialised expertise in a selected CSE area.',
        keyPoints: ['Confirm the exact elective offered.', 'Use the official unit structure.', 'Identify prerequisite concepts.', 'Map topics to learning outcomes.', 'Treat this content as a preparation framework only.'] },
      { title: 'Domain Concepts and Models', description: 'Core concepts and domain models from the selected elective.',
        concept: 'A specialised elective introduces concepts and models that explain a particular computing domain. The relevant models must be selected from the actual subject syllabus and explained using its accepted terminology.',
        method: 'Define each model, state its assumptions, explain its components and work through examples drawn from the prescribed course material.',
        application: 'Domain analysis and technical problem solving.',
        keyPoints: ['Define domain terms accurately.', 'Explain model components.', 'State assumptions.', 'Use course-relevant examples.', 'Compare alternative models.'] },
      { title: 'Techniques and Implementation', description: 'Methods, tools and implementation approaches.',
        concept: 'The elective’s techniques provide practical ways to solve problems in its domain. Correct implementation requires understanding the method, selecting suitable tools and validating the output.',
        method: 'Study the method step by step, implement or apply it to a small example, test boundary conditions and evaluate the result against a suitable baseline.',
        application: 'Laboratory exercises and specialised project development.',
        keyPoints: ['Understand the purpose of each technique.', 'Select appropriate tools.', 'Validate inputs and outputs.', 'Test edge cases.', 'Document results and limitations.'] },
      { title: 'Analysis and Real-World Applications', description: 'Applying elective knowledge to practical systems.',
        concept: 'Real-world applications reveal the trade-offs of domain-specific methods, including performance, cost, reliability, scalability, privacy and security.',
        method: 'Define an application scenario, identify constraints, choose an approach, justify the design and evaluate the outcome using relevant metrics.',
        application: 'Case studies, mini-projects and technical decision making.',
        keyPoints: ['Identify the real problem and users.', 'Consider operational constraints.', 'Justify design choices.', 'Measure outcomes.', 'Discuss risks and trade-offs.'] },
      { title: 'Advanced Developments and Case Studies', description: 'Current developments and advanced applications.',
        concept: 'Advanced elective topics examine developments beyond foundational methods. The appropriate developments and case studies depend on the confirmed elective and should be sourced from reliable technical material.',
        method: 'Review current technical sources, compare approaches, assess evidence and explain how emerging ideas extend or challenge established methods.',
        application: 'Seminars, advanced study and professional preparation.',
        keyPoints: ['Use credible current sources.', 'Compare methods critically.', 'Distinguish research prototypes from mature practice.', 'Identify unresolved challenges.', 'Connect new ideas to fundamentals.'] },
    ],
  },
  {
    id: 'cse-4-2-3', name: 'Open Elective', semester: '4-2',
    description: 'Placeholder for the approved open elective selected by the student; exact content depends on the department and institution.',
    units: [
      { title: 'Introduction and Learning Outcomes', description: 'Purpose, scope and foundational vocabulary of the open elective.',
        concept: 'An open elective allows students to study a subject beyond or across their core specialisation. The exact discipline and content are institution-dependent, so the official course outline determines the topics and learning outcomes.',
        method: 'Confirm the selected course, read its learning outcomes, identify the intended audience and prerequisites, and organise the course into its prescribed units.',
        application: 'Broadening technical knowledge and connecting computing with another discipline.',
        keyPoints: ['Confirm the chosen open-elective title.', 'Use the institution-approved syllabus.', 'Identify cross-disciplinary prerequisites.', 'Understand expected learning outcomes.', 'Do not assume a generic title defines the course content.'] },
      { title: 'Foundational Concepts and Terminology', description: 'Essential concepts required for the selected open elective.',
        concept: 'Every discipline has a set of foundational concepts and terms that provide the basis for later study. These must be learned using the definitions and examples appropriate to the selected elective.',
        method: 'Build a glossary, explain each concept in simple language, connect concepts with examples and check understanding through short exercises.',
        application: 'Establishing a foundation for interdisciplinary study.',
        keyPoints: ['Learn precise definitions.', 'Relate terms to examples.', 'Identify prerequisite relationships.', 'Use diagrams where helpful.', 'Review concepts regularly.'] },
      { title: 'Methods, Tools and Practical Skills', description: 'Practical methods and tools required by the elective.',
        concept: 'Practical skills connect course theory to tasks, tools and real situations. The selected elective determines which methods and tools are appropriate.',
        method: 'Follow the prescribed practical activities, document procedures, observe outputs and compare results with expected outcomes.',
        application: 'Hands-on assignments and interdisciplinary applications.',
        keyPoints: ['Follow course-specific procedures.', 'Use tools safely and appropriately.', 'Record observations.', 'Check results against expectations.', 'Explain the reasoning behind each step.'] },
      { title: 'Applications and Evaluation', description: 'Practical applications, evidence and evaluation.',
        concept: 'Applications demonstrate how elective concepts address real needs. Evaluation uses suitable evidence and criteria to determine whether an approach is effective and appropriate.',
        method: 'Choose a relevant case, identify the problem and constraints, apply course concepts and evaluate the result using clearly stated criteria.',
        application: 'Case-study assignments and interdisciplinary problem solving.',
        keyPoints: ['Choose a relevant application.', 'State assumptions and constraints.', 'Apply concepts systematically.', 'Use evidence to evaluate outcomes.', 'Discuss limitations.'] },
      { title: 'Ethics, Trends and Case Studies', description: 'Responsible practice and current developments in the elective domain.',
        concept: 'Responsible practice considers the social, legal, environmental and ethical effects of technical decisions. Current trends should be assessed using reliable evidence and the context of the chosen subject.',
        method: 'Review a case study, identify affected stakeholders, examine benefits and risks, and support conclusions with credible sources.',
        application: 'Responsible interdisciplinary decision making and seminar discussion.',
        keyPoints: ['Identify affected stakeholders.', 'Consider privacy, safety and fairness where relevant.', 'Use credible evidence for trends.', 'Separate facts from assumptions.', 'Explain benefits and potential harms.'] },
    ],
  },
];

const detailedUpperSubjects: TechnicalSubject[] = detailedUpperSeeds.map((seed) =>
  makeSubject(seed.id, seed.name, seed.description, makeDetailedUnits(seed), seed.semester),
);

type AdvancedSubjectSeed = {
  id: string;
  name: string;
  semester: string;
  description: string;
  units: [string, string, string, string, string];
};

function buildAdvancedUnits(subject: AdvancedSubjectSeed): UnitSeed[] {
  const focus = [
    'foundations, terminology and core principles',
    'models, representations and important operations',
    'methods, algorithms and implementation techniques',
    'analysis, design choices and practical applications',
    'advanced concepts, evaluation and current engineering practice',
  ];
  return subject.units.map((unitTitle, index) => ({
    title: unitTitle,
    description: `${subject.name}: ${focus[index]}.`,
    topics: [
      {
        title: `${unitTitle}: core concepts`,
        explanation: `${unitTitle} introduces the principal ideas, terminology and assumptions used in ${subject.name}. Study the definitions, relationships between concepts, standard representations and the conditions under which each method is appropriate. Connect the theory to worked examples from the subject.`,
        keyPoints: [
          `Define the central concepts of ${unitTitle.toLowerCase()}.`,
          'Identify assumptions, inputs and expected outputs.',
          'Explain the main components or stages.',
          'Compare relevant methods and their limitations.',
          'Apply the concepts to a representative computing problem.',
        ],
        practicalApplication: `Course exercises and computing applications related to ${subject.name.toLowerCase()}.`,
      },
      {
        title: `${unitTitle}: techniques and applications`,
        explanation: `The techniques in ${unitTitle} are applied by selecting a method that fits the problem, following its steps, checking correctness and interpreting the result. Students should practise representative problems and consider efficiency, reliability and edge cases where relevant.`,
        keyPoints: [
          'Select a technique that matches the problem requirements.',
          'Show the sequence of steps with a worked example.',
          'Analyse correctness or performance as appropriate.',
          'Recognise common errors and boundary conditions.',
          'Relate the result to a realistic engineering application.',
        ],
        practicalApplication: `Laboratory exercises, assignments and technical problem solving in ${subject.name.toLowerCase()}.`,
      },
    ],
    shortQuestions: [
      `Define ${unitTitle.toLowerCase()}.`,
      `List the important characteristics of ${unitTitle.toLowerCase()}.`,
      `Explain the basic principle involved.`,
      `Mention two applications.`,
      `State one limitation or challenge.`,
    ],
    longQuestions: [
      `Explain ${unitTitle.toLowerCase()} with suitable examples.`,
      `Discuss the methods used and compare their advantages and limitations.`,
      `Analyse a practical problem based on ${unitTitle.toLowerCase()}.`,
    ],
    mcqs: [
      {
        question: `What is an important first step when applying ${unitTitle.toLowerCase()}?`,
        options: ['Understand requirements and assumptions', 'Ignore constraints', 'Skip validation', 'Choose a method randomly'],
        answer: 'Understand requirements and assumptions',
        explanation: 'The problem and its constraints determine which method is suitable.',
      },
      {
        question: `A good solution should be:`,
        options: ['Correct and validated', 'Untested', 'Unrelated to requirements', 'Based on guesswork'],
        answer: 'Correct and validated',
        explanation: 'Correctness and validation are essential parts of engineering problem solving.',
      },
    ],
  }));
}

const existingUpperSeeds: AdvancedSubjectSeed[] = [
  { id: 'cse-2-1-1', name: 'Discrete Mathematics', semester: '2-1', description: 'Logic, sets, relations, functions, counting, recurrence relations and graph theory.', units: ['Mathematical Logic and Proof Techniques', 'Sets, Relations and Functions', 'Combinatorics and Recurrence Relations', 'Algebraic Structures', 'Graph Theory and Trees'] },
  { id: 'cse-2-1-3', name: 'Digital Logic Design', semester: '2-1', description: 'Number systems, Boolean algebra, combinational and sequential digital circuits.', units: ['Number Systems and Boolean Algebra', 'Logic Gates and Combinational Circuits', 'Sequential Circuits and Flip-Flops', 'Registers, Counters and State Machines', 'Digital Logic Families and Programmable Logic'] },
  { id: 'cse-2-1-4', name: 'Computer Organization and Architecture', semester: '2-1', description: 'Instruction sets, processor datapath, arithmetic, memory hierarchy and input-output organisation.', units: ['Basic Computer Organisation and Instruction Sets', 'Register Transfer and Microoperations', 'Computer Arithmetic and Processor Design', 'Memory Organisation and Cache', 'Input-Output Organisation and Pipelining'] },
  { id: 'cse-2-2-2', name: 'Database Management Systems', semester: '2-2', description: 'Data modelling, relational databases, SQL, normalisation, transactions and database design.', units: ['Database Concepts and ER Model', 'Relational Model and Relational Algebra', 'SQL and Database Programming', 'Functional Dependencies and Normalisation', 'Transactions, Concurrency and Recovery'] },
  { id: 'cse-2-2-3', name: 'Operating Systems', semester: '2-2', description: 'Processes, threads, CPU scheduling, synchronisation, deadlocks, memory and file systems.', units: ['Operating-System Structures and Processes', 'Threads and CPU Scheduling', 'Process Synchronisation and Deadlocks', 'Memory Management and Virtual Memory', 'File Systems, Storage and I/O Management'] },
  { id: 'cse-3-1-4', name: 'Web Technologies', semester: '3-1', description: 'HTML, CSS, JavaScript, server-side development, APIs, databases and web application security.', units: ['HTML, CSS and Responsive Web Design', 'JavaScript and Browser Programming', 'Server-Side Programming and Frameworks', 'Databases, APIs and Full-Stack Integration', 'Web Security, Deployment and Performance'] },
  { id: 'cse-3-2-1', name: 'Compiler Design', semester: '3-2', description: 'Compiler phases, lexical and syntax analysis, semantic analysis, intermediate code and optimisation.', units: ['Introduction to Compilers and Lexical Analysis', 'Syntax Analysis and Parsing', 'Syntax-Directed Translation and Semantic Analysis', 'Intermediate Code Generation and Runtime Environments', 'Code Optimisation and Code Generation'] },
  { id: 'cse-3-2-2', name: 'Artificial Intelligence', semester: '3-2', description: 'Intelligent agents, search, knowledge representation, reasoning, planning and machine learning foundations.', units: ['Introduction to AI and Intelligent Agents', 'Uninformed and Informed Search Strategies', 'Knowledge Representation and Logical Reasoning', 'Planning, Uncertainty and Probabilistic Reasoning', 'Machine Learning Foundations and AI Applications'] },
  { id: 'cse-3-2-3', name: 'Machine Learning', semester: '3-2', description: 'Data preparation, supervised and unsupervised learning, model evaluation and practical ML workflows.', units: ['Introduction to Machine Learning and Data Preparation', 'Regression and Classification', 'Decision Trees, Ensembles and Support Vector Machines', 'Clustering and Dimensionality Reduction', 'Model Evaluation, Deployment and Responsible ML'] },
  { id: 'cse-4-1-1', name: 'Cloud Computing', semester: '4-1', description: 'Cloud architectures, service and deployment models, virtualisation, storage, security and cloud-native systems.', units: ['Cloud Computing Concepts and Architecture', 'Virtualisation and Cloud Service Models', 'Cloud Storage, Networking and Resource Management', 'Cloud Security, Reliability and Governance', 'Cloud-Native Applications and Case Studies'] },
  { id: 'cse-4-1-3', name: 'Internet of Things', semester: '4-1', description: 'IoT architecture, sensors, embedded connectivity, protocols, platforms, data processing and security.', units: ['IoT Concepts, Architecture and Applications', 'Sensors, Actuators and Embedded Platforms', 'IoT Communication Protocols and Connectivity', 'IoT Data Processing, Cloud and Edge Platforms', 'IoT Security, Privacy and Case Studies'] },
];

const generatedExistingUpperSubjects: TechnicalSubject[] = existingUpperSeeds.map((seed) =>
  makeSubject(seed.id, seed.name, seed.description, buildAdvancedUnits(seed), seed.semester),
);

const upperSemesterSubjects: TechnicalSubject[] = [
  // Semester 2-1 (subject order matches the Select Subject screen)
  ...generatedExistingUpperSubjects.filter((s) => s.semester === '2-1' && s.id === 'cse-2-1-1'),
  ...detailedUpperSubjects.filter((s) => s.semester === '2-1'),
  ...generatedExistingUpperSubjects.filter((s) => s.semester === '2-1' && ['cse-2-1-3', 'cse-2-1-4'].includes(s.id)),
  // Semester 2-2
  ...detailedUpperSubjects.filter((s) => s.semester === '2-2' && s.id === 'cse-2-2-1'),
  ...generatedExistingUpperSubjects.filter((s) => s.semester === '2-2'),
  ...detailedUpperSubjects.filter((s) => s.semester === '2-2' && s.id === 'cse-2-2-4'),
  // Semester 3-1
  ...detailedUpperSubjects.filter((s) => s.semester === '3-1'),
  ...generatedExistingUpperSubjects.filter((s) => s.semester === '3-1'),
  // Semester 3-2
  ...generatedExistingUpperSubjects.filter((s) => s.semester === '3-2'),
  ...detailedUpperSubjects.filter((s) => s.semester === '3-2'),
  // Semester 4-1
  ...generatedExistingUpperSubjects.filter((s) => s.id === 'cse-4-1-1'),
  ...detailedUpperSubjects.filter((s) => s.id === 'cse-4-1-2'),
  ...generatedExistingUpperSubjects.filter((s) => s.id === 'cse-4-1-3'),
  ...detailedUpperSubjects.filter((s) => s.id === 'cse-4-1-4'),
  // Semester 4-2
  ...detailedUpperSubjects.filter((s) => s.semester === '4-2'),
];

const cse: TechnicalBranchContent = {
  branchId: 'cse',
  branchName: 'Computer Science and Engineering',
  subjects: [
    makeSubject(
      'cse-1-1-1',
      'Mathematics-I',
      'Mathematical foundations for engineering and computing, including matrices, calculus and optimisation.',
      mathematicsUnits,
    ),
    makeSubject(
      'cse-1-1-2',
      'Engineering Physics',
      'Physics concepts relevant to modern engineering, optics, quantum systems and electronic materials.',
      physicsUnits,
    ),
    makeSubject(
      'cse-1-1-3',
      'Communicative English',
      'Reading, writing, listening, speaking and professional communication skills for engineering students.',
      englishUnits,
    ),
    makeSubject(
      'cse-1-1-4',
      'Programming for Problem Solving',
      'Problem-solving methods and C programming fundamentals, from algorithms to functions and pointers.',
      programmingUnits,
    ),
    ...semester12Subjects,
    ...upperSemesterSubjects,
  ],
};

export default cse;
