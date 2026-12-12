import type { ResearchItem } from "@/types";

export const SAMPLE_RESEARCH: ResearchItem[] = [
  {
    id: "res-1",
    title: "Visualizing Combinatorial Invariants for Secondary Olympiad Learners",
    category: "Scientific Project",
    field: "Mathematics Education",
    authors: ["Student Researcher #1 (Sample)", "Student Researcher #2 (Sample)"],
    mentor: "Mathematics Faculty Mentor (Sample)",
    summary:
      "A structured didactic model illustrating invariant and monovariant arguments through interactive state-space diagrams.",
    methodology:
      "Literature review, taxonomy of invariant problems, and comparative learning study design.",
    outcome:
      "Draft methodological paper and interactive seminar slide deck (Sample).",
    presentationFormat: "NOVA Young Researchers Symposium — Poster & Talk (Sample)",
    isSample: true,
  },
  {
    id: "res-2",
    title: "Measuring Air Drag Coefficients Using High-Frame-Rate Video Analysis",
    category: "Research Paper",
    field: "Experimental Physics",
    authors: ["Student Researcher #3 (Sample)"],
    mentor: "Physics Faculty Mentor (Sample)",
    summary:
      "Demonstrates accessible experimental physics methodology by tracking free-fall trajectories and quantifying systematic measurement uncertainty.",
    methodology:
      "Repeated controlled drops, frame-by-frame position logging, and non-linear curve fitting.",
    outcome:
      "Structured research manuscript with full error-propagation tables (Sample).",
    presentationFormat: "Academic Colloquium Defense (Sample)",
    isSample: true,
  },
  {
    id: "res-3",
    title: "Algorithmic Graph Visualizer & Complexity Explorer",
    category: "Tech & AI Innovation",
    field: "Computer Science",
    authors: ["Student Engineer #1 (Sample)", "Student Engineer #2 (Sample)"],
    mentor: "Technology Director / Mentor (Sample)",
    summary:
      "Interactive web engineering project animating BFS, DFS, and Dijkstra shortest-path exploration step by step.",
    methodology:
      "Modular TypeScript graph engine, deterministic step recording, and educational UX testing.",
    outcome: "Open-source interactive study prototype (Sample).",
    presentationFormat: "NOVA Hackathon & Tech Showcase (Sample)",
    stack: ["TypeScript", "Next.js", "Canvas API"],
    isSample: true,
  },
  {
    id: "res-4",
    title: "Wave Interference & Kinematics Computational Simulator",
    category: "Tech & AI Innovation",
    field: "Physics & Computation",
    authors: ["Student Researcher #4 (Sample)"],
    mentor: "Physics & CS Joint Mentor (Sample)",
    summary:
      "Real-time numerical simulation allowing students to modify wave frequencies, phase offsets, and damping to observe interference patterns.",
    methodology:
      "Numerical wave superposition modeling and interactive parameter visualization.",
    outcome: "Interactive browser-based lab companion (Sample).",
    presentationFormat: "Annual Science & Innovation Expo (Sample)",
    stack: ["TypeScript", "Numerical Methods", "WebGL"],
    isSample: true,
  },
  {
    id: "res-5",
    title: "Evaluating Argument Cohesion in High-School Scientific Writing",
    category: "Presentation",
    field: "Academic Linguistics",
    authors: ["Student Researcher #5 (Sample)"],
    mentor: "English Faculty Mentor (Sample)",
    summary:
      "Examines thesis-evidence alignment and structural clarity in secondary-level scientific essays and abstracts.",
    methodology:
      "Rubric-based evaluation of anonymized sample essays and structural error classification.",
    outcome: "Academic writing review checklist and colloquium presentation (Sample).",
    presentationFormat: "NOVA Academic Writing Colloquium (Sample)",
    isSample: true,
  },
];
