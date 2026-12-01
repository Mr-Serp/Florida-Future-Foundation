export const degreePaths = {
  physics: {
    undergraduate: [
      ['B.Sc. Physics', 'Build a core in mechanics, electromagnetism, quantum mechanics, thermal physics, and experimental methods.', [
        ['Optics', 'Study diffraction, imaging, and interferometry.', [9103, 9110, 'optics-photonics']],
        ['Computational Physics', 'Use numerical integration, simulation, and uncertainty analysis to test physical models.', ['numerical-analysis', 9111]],
        ['Astrophysics', 'Apply mechanics and radiation physics to stars, galaxies, and compact objects.', [9104, 'astrophysics-cosmology']],
        ['Quantum and Particle Physics', 'Connect quantum mechanics to scattering and the Standard Model.', [9107, 9109, 'particle-nuclear-physics']],
      ]],
    ],
    graduate: [
      ['M.Sc. Physics', 'Take advanced theory and methods courses, then complete a supervised thesis or research project.', [
        ['Quantum Gravity', 'Study general relativity, quantum field theory, and selected approaches to quantum gravity.', ['/graduate.html']],
        ['Optics and Precision Metrology', 'Study Fourier optics, ultrafast measurement, and calibration.', ['/graduate-optics.html', 'optical-metrology-research']],
      ]],
    ],
  },
  mathematics: {
    undergraduate: [
      ['B.Sc. Mathematics', 'Progress from calculus and linear algebra to proof writing, analysis, and abstract algebra.', [
        ['Pure Mathematics', 'Study proof-based structures and their connections across algebra, analysis, and topology.', ['real-analysis-i', 'abstract-algebra-i', 'point-set-topology']],
        ['Applied Mathematics', 'Use differential equations and numerical methods to model continuous systems.', [1104, 'numerical-analysis', 'applied-mathematics']],
        ['Probability and Statistics', 'Study random processes, estimation, and statistical inference.', ['probability', 'mathematical-statistics']],
      ]],
    ],
    graduate: [
      ['M.Sc. Mathematics', 'Develop depth in advanced mathematics through a thesis or extended research project.', [
        ['Analysis and PDEs', 'Study measure, function spaces, and differential equations.', ['measure-theory', 'functional-analysis', 'partial-differential-equations']],
        ['Algebra and Geometry', 'Study algebraic structures and the geometry of manifolds.', ['graduate-algebra-i', 'differential-geometry', 'algebraic-topology']],
        ['Scientific Computing', 'Analyze numerical algorithms for accuracy, stability, and convergence.', ['graduate-numerical-analysis', 'scientific-computing-systems']],
      ]],
    ],
  },
  biology: {
    undergraduate: [
      ['B.Sc. Biology', 'Build a foundation in cell biology, genetics, evolution, ecology, microbiology, biochemistry, and experimental design.', [
        ['Molecular and Cellular Biology', 'Study gene expression, cell signaling, and the molecular basis of cell function.', ['biochemistry', 'genetics']],
        ['Genetics and Genomics', 'Study inheritance and gene regulation, then interpret genomic datasets.', ['genetics', 'probability']],
        ['Ecology and Evolution', 'Study populations, ecosystems, and adaptation through quantitative analysis.', ['genetics', 'mathematical-statistics']],
        ['Biophysics', 'Apply mechanics, transport, and physical measurement to living systems.', ['biophysics', 9110]],
        ['Xenobiology', 'Use Earth life as a baseline for studying habitability and evaluating candidate biosignatures.', ['#xenobiology']],
      ]],
    ],
    graduate: [
      ['M.Sc. Biology', 'Develop an independent research question using appropriate statistics, a literature review, and supervised research.', [
        ['Molecular Biology and Genetics', 'Investigate inheritance and gene regulation using molecular or genomic evidence.', ['biochemistry', 'genetics', 'graduate-probability']],
        ['Quantitative Biology', 'Use mathematical models and reproducible data analysis to study biological systems.', ['biophysics', 'scientific-computing-systems']],
      ]],
    ],
  },
  chemistry: {
    undergraduate: [
      ['B.Sc. Chemistry', 'Complete general, organic, analytical, inorganic, and physical chemistry with associated lab work.', [
        ['Analytical Chemistry', 'Focus on calibration, spectroscopy, and quantitative measurement.', ['analytical-chemistry', 'instrumental-analysis', 'analytical-chemistry-lab']],
        ['Materials and Polymer Chemistry', 'Study how composition, structure, and processing determine material behavior.', ['inorganic-chemistry', 'materials', 'polymers']],
        ['Chemical Biology', 'Use chemical reasoning to study biomolecules and their interactions.', ['organic-chemistry-ii', 'biochemistry']],
      ]],
    ],
    graduate: [
      ['M.Sc. Chemistry', 'Develop a specialization through advanced coursework and a thesis or supervised research project.', [
        ['Physical and Computational Chemistry', 'Model electronic structure and interpret molecular spectra.', ['graduate-quantum-chemistry', 'computational-chemistry', 'advanced-molecular-spectroscopy']],
        ['Organic Chemistry', 'Evaluate mechanistic evidence and plan synthetic routes at the conceptual level.', ['advanced-organic-mechanisms', 'advanced-organic-synthesis']],
        ['Analytical Chemistry and Chemometrics', 'Validate measurement models and analyze multivariate data.', ['advanced-analytical-chemistry', 'graduate-chemistry-seminar']],
      ]],
    ],
  },
  engineering: {
    undergraduate: [
      ['B.Sc. Mechanical Engineering', 'Study statics, dynamics, thermodynamics, materials, and design with an integrating design capstone.', [
        ['Thermal and Fluid Systems', 'Analyze fluid flow, heat transfer, and energy conversion.', ['engineering-dynamics', 'engineering-thermofluids']],
        ['Mechatronics', 'Integrate mechanisms, sensors, actuators, and feedback.', ['circuits-instrumentation', 'feedback-control', 'engineering-design-capstone']],
      ]],
      ['B.Sc. Electrical Engineering', 'Study circuits, electronics, signals, and computing hardware.', [
        ['Instrumentation and Control', 'Design measurement chains and verify feedback performance.', ['circuits-instrumentation', 'feedback-control']],
        ['Embedded Electronics', 'Develop microcontroller-based sensing and signal processing.', ['circuits-instrumentation', 'computer-organization']],
      ]],
      ['B.Sc. Aerospace Engineering', 'Study aerodynamics, flight dynamics, aerospace structures, and design.', [
        ['Flight Systems', 'Analyze flight dynamics, structures, and control.', ['engineering-statics', 'engineering-dynamics', 'feedback-control']],
        ['Space Systems', 'Apply mechanics and instrumentation to spacecraft design and mission analysis.', [9101, 'circuits-instrumentation', 'engineering-design-capstone']],
      ]],
    ],
    graduate: [
      ['M.Sc. Engineering', 'Complete advanced methods coursework and verify a design, instrument, or system in a graduate project.', [
        ['Systems Engineering', 'Study requirements, reliability, and verification for complex systems.', ['graduate-system-reliability', 'graduate-engineering-design']],
        ['Scientific Instrumentation', 'Design and evaluate precision measurement systems.', ['graduate-instrumentation', 'graduate-design-optimization']],
      ]],
    ],
  },
  'computer-science': {
    undergraduate: [
      ['B.Sc. Computer Science', 'Study programming, discrete mathematics, algorithms, operating systems, and computer organization.', [
        ['Software Engineering', 'Design, test, and maintain reliable software as a team.', ['software-engineering', 'computer-science-capstone']],
        ['Systems and Networks', 'Study operating systems, hardware interfaces, and networked applications.', ['computer-organization', 'operating-systems', 'computer-networks']],
        ['Scientific Computing', 'Build and verify software for numerical models and data analysis.', ['algorithm-design', 'numerical-analysis', 9111]],
      ]],
    ],
    graduate: [
      ['M.Sc. Computer Science', 'Study advanced algorithms and research methods, followed by a thesis or systems project.', [
        ['Distributed Systems', 'Evaluate replication and consistency under realistic failure models.', ['distributed-systems', 'computer-science-research']],
        ['High-Performance and Scientific Computing', 'Build reproducible numerical workflows and evaluate their performance.', ['graduate-algorithms', 'scientific-computing-systems']],
      ]],
    ],
  },
  'ai-cybersecurity': {
    undergraduate: [
      ['B.Sc. Artificial Intelligence', 'Build a foundation in programming, linear algebra, probability, and model evaluation.', [
        ['Machine Learning', 'Train and evaluate models with reproducible experiments and error analysis.', ['ai-foundations', 'machine-learning', 'deep-learning']],
        ['AI Systems', 'Develop and test a model within a complete software workflow.', ['programming-fundamentals', 'machine-learning', 'computer-science-capstone']],
      ]],
      ['B.Sc. Cybersecurity', 'Study networks, operating systems, security principles, and cryptography.', [
        ['Defensive Security Operations', 'Analyze alerts and evaluate incident response and recovery.', ['computer-networks', 'cybersecurity-foundations', 'defensive-security-operations']],
        ['Secure Systems and Identity', 'Design access controls and apply established cryptographic tools.', ['operating-systems', 'applied-cryptography']],
      ]],
    ],
    graduate: [
      ['M.Sc. Artificial Intelligence', 'Design rigorous learning experiments and assess model performance and reliability.', [
        ['AI Assurance', 'Evaluate robustness, document risks, and design human oversight for AI systems.', ['graduate-machine-learning', 'ai-assurance']],
        ['Generative AI', 'Evaluate generative models on defined tasks and analyze failure modes.', ['graduate-machine-learning', 'generative-models']],
      ]],
      ['M.Sc. Cybersecurity', 'Evaluate security controls and complete a supervised defensive research project.', [
        ['Secure Architecture', 'Design and assess isolation, least privilege, and defense in depth.', ['secure-systems-architecture', 'ai-cybersecurity-capstone']],
        ['Digital Forensics and Incident Response', 'Interpret incident evidence and evaluate response and recovery decisions.', ['digital-forensics', 'ai-cybersecurity-capstone']],
      ]],
    ],
  },
  'game-design': {
    undergraduate: [
      ['B.Sc. Game Development', 'Combine software development, interactive systems, design, and studio production.', [
        ['Gameplay Programming', 'Build playable mechanics and test their behavior in an engine.', ['data-structures', 'game-programming', 'indie-game-studio']],
        ['Game and Level Design', 'Design rules, levels, and player onboarding, then iterate through playtests.', ['game-design-foundations', 'game-level-design', 'indie-game-studio']],
      ]],
      ['B.F.A. Digital Arts', 'Build studio skills in visual development, animation, and real-time production with a portfolio.', [
        ['2D Art and Animation', 'Develop characters, environments, sprites, and animation for interactive media.', ['digital-illustration', 'pixel-art-animation']],
        ['3D and Technical Art', 'Develop real-time assets and manage visual quality within performance budgets.', ['game-3d-art', 'indie-game-studio']],
      ]],
    ],
    graduate: [
      ['M.Sc. Game Design', 'Use playtesting and production research to develop and assess an original game in a graduate studio.', [
        ['Procedural Systems', 'Design and measure procedural content and gameplay systems.', ['procedural-game-systems', 'game-design-research-studio']],
        ['Player Research and Accessibility', 'Plan playtests and use qualitative and quantitative evidence to improve accessibility.', ['game-user-research', 'game-design-research-studio']],
      ]],
    ],
  },
};

export const xenobiologyYears = [
  ['Biology and chemistry foundations', 'General Biology I–II with labs, General Chemistry I–II with labs, calculus, scientific writing, and general education.', 'Interpret an observation, document uncertainty, and write a reproducible lab report.', [1101, 'general-chemistry-i', 'general-chemistry-lab']],
  ['Evolution and molecular mechanisms', 'Genetics, cell biology, evolution, microbiology, organic chemistry, biochemistry, and biostatistics.', 'Use public data to compare possible explanations for a biological pattern.', ['genetics', 'organic-chemistry-i', 'biochemistry', 'mathematical-statistics']],
  ['Planetary environments and life detection', 'Microbial ecology, extremophiles, geochemistry, planetary science, origins of life, and introductory spectroscopy.', 'Compare Earth analog environments and explain the limits of each analogy.', ['instrumental-analysis', 'biophysics', 'astrophysics-cosmology']],
  ['Biosignatures and supervised research', 'Biosignature interpretation, analytical methods, planetary protection, research ethics, and a supervised capstone.', 'Deliver a research report, reproducible analysis, and oral defense with uncertainty and alternative explanations.', [9110, 'chemistry-capstone']],
];
