import type { AcademicProgram } from "@/types";

export const SAMPLE_ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: "acad-1",
    title: "Olympiad Foundations & Supplementary Classes",
    category: "Supplementary Classes",
    audience: "All Grades",
    scheduleFormat: "Weekly modular sessions (Sample)",
    summary:
      "Structured beyond-curriculum instruction across Mathematics, Physics, English, and Programming.",
    outcomes: [
      "Close foundational conceptual gaps",
      "Build disciplined problem-solving routines",
      "Follow a grade-tiered academic roadmap",
    ],
    isSample: true,
  },
  {
    id: "acad-2",
    title: "Scientific Research Methodology Seminars",
    category: "Seminars",
    audience: "9–11",
    scheduleFormat: "Bi-weekly open seminar (Sample)",
    summary:
      "Practical training on formulating hypotheses, reviewing literature, citing sources ethically, and presenting findings.",
    outcomes: [
      "Understand peer-reviewed paper structure",
      "Practice academic integrity and citation standards",
      "Design a mentor-supervised research proposal",
    ],
    isSample: true,
  },
  {
    id: "acad-3",
    title: "Olympiad Strategy & Time Management Masterclasses",
    category: "Masterclasses",
    audience: "7–8",
    scheduleFormat: "Seasonal intensive workshop (Sample)",
    summary:
      "Tactical workshops on problem triage, written proof presentation, and maintaining composure under exam timing.",
    outcomes: [
      "Allocate contest time strategically",
      "Avoid avoidable point deductions in written proofs",
      "Develop systematic verification habits",
    ],
    isSample: true,
  },
  {
    id: "acad-4",
    title: "NOVA Curated Academic Library & Resource Index",
    category: "Books & Resources",
    audience: "All Grades",
    scheduleFormat: "Continuously curated catalog (Sample)",
    summary:
      "Vetted textbooks, olympiad problem compendiums, lecture notes, and open scientific references organized by grade.",
    outcomes: [
      "Select trusted academic materials efficiently",
      "Follow a self-study roadmap per subject",
      "Access grade-appropriate problem collections",
    ],
    isSample: true,
  },
  {
    id: "acad-5",
    title: "Logical Thinking & Analytical Problem Club",
    category: "Logical Thinking",
    audience: "5–6",
    scheduleFormat: "Weekly interactive club (Sample)",
    summary:
      "Deduction puzzles, strategic games, paradoxes, and collaborative reasoning sessions for younger scholars.",
    outcomes: [
      "Strengthen independent non-routine thinking",
      "Explain reasoning clearly in speech and writing",
      "Build collaborative scientific curiosity",
    ],
    isSample: true,
  },
];
