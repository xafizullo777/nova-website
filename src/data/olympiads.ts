import type { OlympiadItem } from "@/types";

/**
 * Sample olympiad records demonstrating the NOVA Olympiad architecture.
 * Official dates, results, and winners are never fabricated and will be
 * published exclusively through the authenticated Admin system in Phase 9.
 */
export const SAMPLE_OLYMPIADS: OlympiadItem[] = [
  {
    id: "math-sample-56",
    title: "NOVA Junior Logic & Mathematics Olympiad",
    subjectSlug: "mathematics",
    subjectName: "Mathematics",
    gradeCategory: "5–6",
    startDate: "Sample — Spring Cycle",
    registrationDeadline: "Sample — 7 days before start",
    status: "In Preparation",
    format: "Written analytical & proof round",
    duration: "120 minutes",
    description:
      "Demonstrates the Grades 5–6 olympiad format focused on logical deduction, pigeonhole principle, counting, and non-routine problem solving.",
    topics: [
      "Pigeonhole principle and parity arguments",
      "Divisibility and modular arithmetic basics",
      "Introductory geometric reasoning",
    ],
    stages: [
      "Stage 1: Qualifying Round (Sample)",
      "Stage 2: Written Proof Final (Sample)",
    ],
    rules: [
      "Individual participation only; no unauthorized external aids.",
      "Full written reasoning is required for maximum credit.",
      "Submissions are reviewed manually by the Olympiad Committee.",
    ],
    isSample: true,
  },
  {
    id: "math-sample-911",
    title: "NOVA Senior Academic Mathematics Cup",
    subjectSlug: "mathematics",
    subjectName: "Mathematics",
    gradeCategory: "9–11",
    startDate: "Sample — Autumn Cycle",
    registrationDeadline: "Sample — 10 days before start",
    status: "Scheduled",
    format: "Full written proof (Olympiad standard)",
    duration: "240 minutes",
    description:
      "Senior olympiad blueprint spanning algebra, Euclidean geometry, combinatorics, and number theory aligned with international competition standards.",
    topics: [
      "Functional equations and classical inequalities",
      "Synthetic and analytic plane geometry",
      "Number theory and extremal combinatorics",
    ],
    stages: [
      "Stage 1: Academic Qualifier (Sample)",
      "Stage 2: 4-Hour Proof Final (Sample)",
    ],
    rules: [
      "Standard 7-point olympiad grading scale per problem.",
      "Clear justification required for every non-trivial lemma.",
      "Official rankings and certificates published after jury verification.",
    ],
    isSample: true,
  },
  {
    id: "phys-sample-78",
    title: "NOVA Young Physicists Olympiad",
    subjectSlug: "physics",
    subjectName: "Physics",
    gradeCategory: "7–8",
    startDate: "Sample — Winter Cycle",
    registrationDeadline: "Sample — 7 days before start",
    status: "Registration Open",
    format: "Theoretical & graphical data analysis",
    duration: "150 minutes",
    description:
      "Grades 7–8 physics competition blueprint combining Newtonian mechanics, energy conservation, thermal balance, and DC circuit reasoning.",
    topics: [
      "Kinematics graphs and Newton’s laws",
      "Conservation of energy and calorimetry",
      "DC electrical circuits and power",
    ],
    stages: [
      "Stage 1: Theoretical Analysis (Sample)",
      "Stage 2: Graphical Measurement Round (Sample)",
    ],
    rules: [
      "Non-programmable scientific calculators permitted where specified.",
      "All final answers must include proper SI units and derivations.",
    ],
    isSample: true,
  },
  {
    id: "phys-sample-911",
    title: "NOVA Theoretical & Experimental Physics Tournament",
    subjectSlug: "physics",
    subjectName: "Physics",
    gradeCategory: "9–11",
    startDate: "Sample — Spring Cycle",
    registrationDeadline: "Sample — 14 days before start",
    status: "Scheduled",
    format: "Theoretical round + Experimental analysis",
    duration: "210 minutes",
    description:
      "Senior physics tournament format testing physical modeling, electromagnetism, optics, and rigorous error-bar evaluation.",
    topics: [
      "Rotational mechanics and statics",
      "Electromagnetism and oscillations",
      "Experimental uncertainty and linearization",
    ],
    stages: [
      "Stage 1: Theoretical Problems (Sample)",
      "Stage 2: Experimental Data Evaluation (Sample)",
    ],
    rules: [
      "Dimensional consistency and uncertainty bounds are graded.",
      "All work must be original and individually written.",
    ],
    isSample: true,
  },
  {
    id: "eng-sample-78",
    title: "NOVA Academic English Challenge",
    subjectSlug: "english",
    subjectName: "English",
    gradeCategory: "7–8",
    startDate: "Sample — Spring Cycle",
    registrationDeadline: "Sample — 7 days before start",
    status: "Registration Open",
    format: "Critical reading + Academic essay",
    duration: "120 minutes",
    description:
      "Evaluates analytical reading of scientific and humanities texts alongside structured, evidence-based essay writing.",
    topics: [
      "Critical reading and inference",
      "Academic vocabulary and cohesion",
      "Structured argumentative essay writing",
    ],
    stages: [
      "Stage 1: Reading & Academic Usage (Sample)",
      "Stage 2: Essay & Short Defense (Sample)",
    ],
    rules: [
      "Strictly original writing; plagiarism results in disqualification.",
      "Scored on argument clarity, evidence, organization, and accuracy.",
    ],
    isSample: true,
  },
  {
    id: "prog-sample-911",
    title: "NOVA Algorithmic Programming Olympiad",
    subjectSlug: "programming",
    subjectName: "Programming",
    gradeCategory: "9–11",
    startDate: "Sample — Autumn Cycle",
    registrationDeadline: "Sample — 5 days before start",
    status: "In Preparation",
    format: "Safe question delivery & mentor-reviewed code submissions",
    duration: "180 minutes",
    description:
      "Algorithmic problem-solving competition in C++, Python, or Java emphasizing optimal complexity, data structures, and clean engineering.",
    topics: [
      "Dynamic programming and graph algorithms",
      "Binary search and segment structures",
      "Algorithmic complexity and edge-case proofs",
    ],
    stages: [
      "Stage 1: Practice & Verification Round (Sample)",
      "Stage 2: Main Algorithmic Round — 5 Problems (Sample)",
    ],
    rules: [
      "Submitted code is reviewed safely off the main application server.",
      "Solutions are evaluated for correctness, complexity, and clarity.",
    ],
    isSample: true,
  },
  {
    id: "prog-sample-56",
    title: "NOVA Junior Algorithms Stage",
    subjectSlug: "programming",
    subjectName: "Programming",
    gradeCategory: "5–6",
    startDate: "Sample — Winter Cycle",
    registrationDeadline: "Sample — 7 days before start",
    status: "Scheduled",
    format: "Algorithmic logic & introductory coding",
    duration: "90 minutes",
    description:
      "Grades 5–6 computational thinking format covering structured logic, loops, string tasks, and step-by-step tracing.",
    topics: [
      "Algorithmic sequences and flow control",
      "Conditionals and iterative patterns",
      "Foundational string and number tasks",
    ],
    stages: ["Stage 1: Applied Logic & Coding Tasks (Sample)"],
    rules: [
      "Focuses on clear algorithmic reasoning and step tracing.",
      "Manually reviewed by Programming Department mentors.",
    ],
    isSample: true,
  },
];
