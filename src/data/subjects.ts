import type { SubjectDetail, SubjectSlug } from "@/types";

export const SUBJECTS: Record<SubjectSlug, SubjectDetail> = {
  mathematics: {
    slug: "mathematics",
    name: "Mathematics",
    shortTitle: "Proof & Analysis",
    tagline: "Logical rigor, geometric elegance, and creative problem solving",
    shortDescription:
      "Olympiad algebra, synthetic geometry, combinatorics, and number theory structured across Grades 5–11.",
    overview:
      "The NOVA Mathematics Department moves students beyond formula memorization toward formal mathematical proof, structural intuition, and international olympiad reasoning.",
    accentGradient: "from-nova-blue via-nova-navy to-nova-navy-deep",
    badgeText: "Exact Sciences • Proof & Structure",
    tracks: [
      {
        grade: "5–6",
        title: "Logical Foundations & Junior Olympiad",
        focus: "Pigeonhole principle, parity, counting, and geometric intuition",
        topics: [
          "Divisibility, primes, and modular patterns",
          "Pigeonhole principle and strategic games",
          "Foundational combinatorics and invariants",
          "Visual geometry and spatial reasoning",
        ],
      },
      {
        grade: "7–8",
        title: "Structural Algebra & Plane Geometry",
        focus: "Formal proof writing, inequalities, and triangle-circle geometry",
        topics: [
          "Polynomials, factoring, and algebraic identities",
          "Euclidean triangle & circle theorems",
          "Number theory: GCD, LCM, and congruences",
          "Introduction to graph theory and extremal ideas",
        ],
      },
      {
        grade: "9–11",
        title: "Senior Olympiad & Proof Mastery",
        focus: "International olympiad techniques and advanced synthesis",
        topics: [
          "Functional equations and classical inequalities (AM-GM, Cauchy-Schwarz)",
          "Projective, inversion, and analytic geometry methods",
          "Advanced combinatorics and probabilistic arguments",
          "Formal written proof presentation standards",
        ],
      },
    ],
    methodology: [
      {
        title: "Proof-First Pedagogy",
        description:
          "Every solution is evaluated for logical completeness, clarity, and rigor rather than final numeric guesses.",
      },
      {
        title: "Curated Problem Seminars",
        description:
          "Weekly tiered problem sets cultivate independent discovery before guided collaborative review.",
      },
      {
        title: "Olympiad Grading Feedback",
        description:
          "Structured written critiques modeled on international olympiad marking schemes.",
      },
    ],
    resources: [
      {
        title: "Guide to Writing Olympiad Proofs (Sample)",
        type: "Methodology Guide",
        level: "All Grades",
        note: "Will connect to the verified resource repository in Phase 6.",
      },
      {
        title: "Combinatorics & Invariants Compendium (Sample)",
        type: "Problem Bank",
        level: "7–8",
        note: "Topic-grouped exercises with progressive difficulty.",
      },
      {
        title: "Classical Inequalities & Functional Equations (Sample)",
        type: "Seminar Notes",
        level: "9–11",
        note: "Senior olympiad preparation syllabus.",
      },
    ],
  },
  physics: {
    slug: "physics",
    name: "Physics",
    shortTitle: "Theory & Experiment",
    tagline: "Modeling natural laws, waves, fields, and experimental precision",
    shortDescription:
      "Classical mechanics, thermodynamics, electromagnetism, optics, and experimental error analysis.",
    overview:
      "The NOVA Physics Department trains students to translate physical phenomena into clean mathematical models, analyze experimental uncertainty, and connect theory with computation.",
    accentGradient: "from-nova-navy via-nova-blue to-nova-navy-deep",
    badgeText: "Physical Sciences • Models & Waves",
    tracks: [
      {
        grade: "5–6",
        title: "Scientific Observation & Physical Intuition",
        focus: "Measurement precision, graphs, motion, density, and light",
        topics: [
          "Instruments, units, and experimental graphing",
          "Kinematics, relative motion, and velocity graphs",
          "Pressure, buoyancy, and fluid intuition",
          "Introductory thermal and optical phenomena",
        ],
      },
      {
        grade: "7–8",
        title: "Classical Mechanics & Electric Circuits",
        focus: "Force systems, conservation laws, heat balance, and DC circuits",
        topics: [
          "Newtonian dynamics and free-body analysis",
          "Energy, momentum, and collision conservation",
          "Calorimetry and phase transitions",
          "DC circuit networks, Ohm’s and Joule’s laws",
        ],
      },
      {
        grade: "9–11",
        title: "Olympiad Physics & Experimental Analysis",
        focus: "Rotational dynamics, electromagnetism, waves, and uncertainty",
        topics: [
          "Rigid-body statics, rotation, and non-inertial frames",
          "Thermodynamics and kinetic theory",
          "Electromagnetic induction and oscillatory circuits",
          "Wave optics and experimental error propagation",
        ],
      },
    ],
    methodology: [
      {
        title: "First-Principles Modeling",
        description:
          "Students identify reference frames, symmetries, and limiting cases before writing equations.",
      },
      {
        title: "Experimental Data Literacy",
        description:
          "Linearization, uncertainty bounds, and systematic error analysis are integrated early.",
      },
      {
        title: "Computational Simulation",
        description:
          "Interactive simulations bridge analytical physics with numerical exploration.",
      },
    ],
    resources: [
      {
        title: "Experimental Uncertainty & Graphing Handbook (Sample)",
        type: "Lab Guide",
        level: "All Grades",
        note: "Core methodology for experimental olympiad rounds.",
      },
      {
        title: "Mechanics & Conservation Problem Set (Sample)",
        type: "Problem Collection",
        level: "7–8",
        note: "Guided analytical steps and physical sanity checks.",
      },
      {
        title: "Electromagnetism & Wave Optics Seminars (Sample)",
        type: "Lecture Notes",
        level: "9–11",
        note: "Advanced preparation pack for senior students.",
      },
    ],
  },
  english: {
    slug: "english",
    name: "English",
    shortTitle: "Academic Discourse",
    tagline: "Critical reading, persuasive writing, and international communication",
    shortDescription:
      "Academic essays, scientific literacy, rhetorical precision, and international presentation skills.",
    overview:
      "The NOVA English Department develops English as a global instrument of scientific inquiry—equipping students to read academic literature critically, write rigorous essays, and present research internationally.",
    accentGradient: "from-nova-gold-deep/80 via-nova-navy to-nova-navy-deep",
    badgeText: "Academic Language • Rhetoric & Writing",
    tracks: [
      {
        grade: "5–6",
        title: "Structured Literacy & Analytical Reading",
        focus: "Core grammar precision, vocabulary depth, and coherent paragraphs",
        topics: [
          "Extracting central arguments and supporting evidence",
          "Paragraph architecture and logical transitions",
          "Active listening and evidence-based responses",
          "Systematic academic vocabulary expansion",
        ],
      },
      {
        grade: "7–8",
        title: "Argumentative Writing & Critical Reading",
        focus: "Essay composition, textual evaluation, and structured speaking",
        topics: [
          "Evaluating author tone, bias, and reasoning",
          "Multi-paragraph analytical and argumentative essays",
          "Academic grammar, concision, and style",
          "Short structured presentations and Q&A defense",
        ],
      },
      {
        grade: "9–11",
        title: "Scientific English & Global Competition Prep",
        focus: "Research abstracts, academic editing, and conference discourse",
        topics: [
          "Reading peer-reviewed STEM and humanities articles",
          "Writing research abstracts and structured reports",
          "Advanced rhetorical precision and self-editing",
          "International debate and symposium presentation skills",
        ],
      },
    ],
    methodology: [
      {
        title: "Close-Reading Seminars",
        description:
          "Students dissect authentic academic texts through guided inquiry and structured discussion.",
      },
      {
        title: "Iterative Revision Cycles",
        description:
          "Writing is refined for thesis clarity, evidence strength, and academic register.",
      },
      {
        title: "Scientific Presentation Labs",
        description:
          "Students practice defending research findings clearly before international-style panels.",
      },
    ],
    resources: [
      {
        title: "Academic Essay Architecture Rubric (Sample)",
        type: "Writing Guide",
        level: "All Grades",
        note: "Thesis, cohesion, and evidence evaluation framework.",
      },
      {
        title: "STEM Academic Reading Anthology (Sample)",
        type: "Reading Pack",
        level: "7–8",
        note: "Curated scientific articles with analytical prompts.",
      },
      {
        title: "Research Abstract & Symposium Language Guide (Sample)",
        type: "Workshop Material",
        level: "9–11",
        note: "Designed for international research submissions.",
      },
    ],
  },
  programming: {
    slug: "programming",
    name: "Programming",
    shortTitle: "Algorithms & Systems",
    tagline: "Algorithmic thinking, clean architecture, and intelligent systems",
    shortDescription:
      "Competitive programming algorithms, data structures, AI foundations, and modern software engineering.",
    overview:
      "The NOVA Programming Department unites algorithmic problem solving with modern software engineering—preparing students for informatics olympiads, hackathons, and computational research.",
    accentGradient: "from-nova-navy-deep via-nova-blue to-nova-violet/60",
    badgeText: "Computer Science • Algorithms & AI",
    tracks: [
      {
        grade: "5–6",
        title: "Algorithmic Thinking & Core Coding",
        focus: "Logical decomposition, control flow, functions, and debugging",
        topics: [
          "Python fundamentals: variables, conditionals, and loops",
          "Modular functions and structured problem decomposition",
          "Arrays, strings, and foundational simulations",
          "Systematic testing and debugging habits",
        ],
      },
      {
        grade: "7–8",
        title: "Data Structures & Olympiad Algorithms",
        focus: "Asymptotic complexity, sorting, search, and graph traversal",
        topics: [
          "Big-O analysis, binary search, and two-pointer methods",
          "Stacks, queues, hash maps, and recursion",
          "Graph traversal (BFS, DFS) and greedy strategies",
          "Introductory dynamic programming",
        ],
      },
      {
        grade: "9–11",
        title: "Advanced Algorithms & Software Engineering",
        focus: "Dynamic programming, trees, web systems, and AI prototypes",
        topics: [
          "Advanced DP, shortest paths, and segment trees",
          "Git workflows, TypeScript architecture, and clean code",
          "Applied AI, data analysis, and scientific tooling",
          "Team hackathon engineering and technical demos",
        ],
      },
    ],
    methodology: [
      {
        title: "Algorithm Before Syntax",
        description:
          "Every problem starts with invariants, complexity bounds, and edge-case analysis.",
      },
      {
        title: "Peer & Mentor Code Reviews",
        description:
          "Solutions are reviewed for readability, modularity, and correctness.",
      },
      {
        title: "Applied Innovation Projects",
        description:
          "Algorithmic rigor is applied directly to real web, AI, and physics simulation tools.",
      },
    ],
    resources: [
      {
        title: "Complexity & Core Data Structures Reference (Sample)",
        type: "Technical Guide",
        level: "All Grades",
        note: "Illustrated examples in Python and C++.",
      },
      {
        title: "Graphs & Dynamic Programming Workbook (Sample)",
        type: "Problem Set",
        level: "7–8",
        note: "Progressive olympiad practice problems.",
      },
      {
        title: "Hackathon & AI Prototyping Playbook (Sample)",
        type: "Engineering Guide",
        level: "9–11",
        note: "Architecture and presentation standards for student teams.",
      },
    ],
  },
};

export const SUBJECT_LIST: SubjectDetail[] = [
  SUBJECTS.mathematics,
  SUBJECTS.physics,
  SUBJECTS.english,
  SUBJECTS.programming,
];
