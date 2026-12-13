import type {
  SatAnswerValue,
  SatAttempt,
  SatExam,
  SatQuestion,
} from "@/lib/auth/AuthProvider";

export function normalizeTextAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/,/g, ".")
    .replace(/\s*\/\s*/g, "/")
    .replace(/\s*:\s*/g, ":")
    .replace(/\s+/g, " ");
}

export function parseNumericValue(raw: string): number | null {
  const cleaned = normalizeTextAnswer(raw).replace(/\s+/g, "");
  if (!cleaned) return null;

  if (/^[+-]?\d+(\.\d+)?\/[+-]?\d+(\.\d+)?$/.test(cleaned)) {
    const [numStr, denStr] = cleaned.split("/");
    const num = Number(numStr);
    const den = Number(denStr);
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
      return num / den;
    }
    return null;
  }

  if (/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(cleaned)) {
    const val = Number(cleaned);
    return Number.isFinite(val) ? val : null;
  }

  return null;
}

export function isShortAnswerQuestion(q: SatQuestion): boolean {
  return q.type === "short_answer";
}

export function getQuestionPoints(q: SatQuestion): number {
  return typeof q.points === "number" && Number.isFinite(q.points) && q.points > 0
    ? q.points
    : 1;
}

export function formatPoints(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(Number(rounded.toFixed(1)));
}

export function isQuestionAnswered(
  q: SatQuestion,
  answer: SatAnswerValue | undefined
): boolean {
  if (isShortAnswerQuestion(q)) {
    return typeof answer === "string" && answer.trim().length > 0;
  }
  return typeof answer === "number" && !Number.isNaN(answer);
}

export function isQuestionCorrect(
  q: SatQuestion,
  answer: SatAnswerValue | undefined
): boolean {
  if (isShortAnswerQuestion(q)) {
    if (typeof answer !== "string" || !answer.trim()) return false;

    const candidates: string[] = [];
    if (typeof q.correctAnswer === "string" && q.correctAnswer.trim()) {
      for (const part of q.correctAnswer.split("|")) {
        if (part.trim()) candidates.push(part.trim());
      }
    }
    if (Array.isArray(q.acceptedAnswers)) {
      for (const part of q.acceptedAnswers) {
        if (typeof part === "string" && part.trim()) {
          candidates.push(part.trim());
        }
      }
    }
    if (candidates.length === 0) return false;

    const normUser = normalizeTextAnswer(answer);
    const numUser = parseNumericValue(answer);

    return candidates.some((cand) => {
      if (normalizeTextAnswer(cand) === normUser) return true;
      if (numUser !== null) {
        const numCand = parseNumericValue(cand);
        if (numCand !== null && Math.abs(numUser - numCand) < 1e-6) {
          return true;
        }
      }
      return false;
    });
  }

  return typeof answer === "number" && answer === q.correctIndex;
}

export interface EvaluatedAttempt {
  correctCount: number;
  totalQuestions: number;
  earnedPoints: number;
  maxPoints: number;
  hasWeightedPoints: boolean;
  percentage: number;
}

export function evaluateExamAnswers(
  exam: SatExam,
  answers: Record<string, SatAnswerValue>
): EvaluatedAttempt {
  let correctCount = 0;
  let earnedPoints = 0;
  let maxPoints = 0;
  let hasWeightedPoints = false;

  for (const q of exam.questions) {
    const pts = getQuestionPoints(q);
    if (Math.abs(pts - 1) > 1e-6) {
      hasWeightedPoints = true;
    }
    maxPoints += pts;
    if (isQuestionCorrect(q, answers[q.id])) {
      correctCount += 1;
      earnedPoints += pts;
    }
  }

  earnedPoints = Math.round(earnedPoints * 100) / 100;
  maxPoints = Math.round(maxPoints * 100) / 100;

  const percentage =
    maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;

  return {
    correctCount,
    totalQuestions: exam.questions.length,
    earnedPoints,
    maxPoints,
    hasWeightedPoints,
    percentage,
  };
}

export function evaluateAttempt(
  exam: SatExam | null | undefined,
  attempt: Pick<SatAttempt, "answers" | "score" | "totalQuestions">
): EvaluatedAttempt {
  if (exam && exam.questions.length > 0) {
    return evaluateExamAnswers(exam, attempt.answers || {});
  }
  const total = attempt.totalQuestions || 0;
  const pct = total > 0 ? Math.round((attempt.score / total) * 100) : 0;
  return {
    correctCount: attempt.score,
    totalQuestions: total,
    earnedPoints: attempt.score,
    maxPoints: total,
    hasWeightedPoints: false,
    percentage: pct,
  };
}

// ---------- Strict Exam Scheduling, Delayed Reveal & Deterministic Shuffle ----------

export type ExamTimeWindowState = "upcoming" | "open" | "ended";

export interface ExamTimeStatus {
  state: ExamTimeWindowState;
  secondsUntilStart: number | null;
  secondsUntilEnd: number | null;
}

export function getExamTimeStatus(
  exam: Pick<SatExam, "startsAt" | "endsAt">,
  nowMs: number
): ExamTimeStatus {
  const startMs = exam.startsAt ? Date.parse(exam.startsAt) : NaN;
  const endMs = exam.endsAt ? Date.parse(exam.endsAt) : NaN;

  if (Number.isFinite(startMs) && nowMs < startMs) {
    return {
      state: "upcoming",
      secondsUntilStart: Math.max(1, Math.ceil((startMs - nowMs) / 1000)),
      secondsUntilEnd: Number.isFinite(endMs)
        ? Math.max(0, Math.floor((endMs - nowMs) / 1000))
        : null,
    };
  }

  if (Number.isFinite(endMs) && nowMs >= endMs) {
    return {
      state: "ended",
      secondsUntilStart: 0,
      secondsUntilEnd: 0,
    };
  }

  return {
    state: "open",
    secondsUntilStart: 0,
    secondsUntilEnd: Number.isFinite(endMs)
      ? Math.max(1, Math.floor((endMs - nowMs) / 1000))
      : null,
  };
}

export interface AnswerRevealStatus {
  revealed: boolean;
  revealAtMs: number | null;
  secondsUntilReveal: number | null;
}

export function getAnswerRevealStatus(
  exam: Pick<SatExam, "revealAnswers" | "endsAt" | "revealDelayMinutes">,
  nowMs: number
): AnswerRevealStatus {
  if (exam.revealAnswers) {
    return { revealed: true, revealAtMs: null, secondsUntilReveal: 0 };
  }

  const endMs = exam.endsAt ? Date.parse(exam.endsAt) : NaN;
  const delayMin =
    typeof exam.revealDelayMinutes === "number" && exam.revealDelayMinutes >= 0
      ? exam.revealDelayMinutes
      : 60;

  if (Number.isFinite(endMs)) {
    const revealAtMs = endMs + delayMin * 60_000;
    if (nowMs >= revealAtMs) {
      return { revealed: true, revealAtMs, secondsUntilReveal: 0 };
    }
    return {
      revealed: false,
      revealAtMs,
      secondsUntilReveal: Math.max(1, Math.ceil((revealAtMs - nowMs) / 1000)),
    };
  }

  // No fixed end time: stay hidden until Admin explicitly clicks "Javoblarni ochish"
  return { revealed: false, revealAtMs: null, secondsUntilReveal: null };
}

export function formatCountdownHMS(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(arr: T[], rand: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export interface PresentedOption {
  label: string;
  originalIndex: number;
}

export interface PresentedQuestion {
  question: SatQuestion;
  presentedOptions: PresentedOption[];
}

export function prepareExamPresentation(
  questions: SatQuestion[],
  shouldShuffle: boolean,
  seedKey: string
): PresentedQuestion[] {
  const base: PresentedQuestion[] = questions.map((q) => ({
    question: q,
    presentedOptions: (q.options || []).map((label, idx) => ({
      label,
      originalIndex: idx,
    })),
  }));

  if (!shouldShuffle) return base;

  const rand = mulberry32(hashSeed(seedKey));
  const shuffledQs = seededShuffle(base, rand);
  return shuffledQs.map((item) => ({
    question: item.question,
    presentedOptions:
      item.presentedOptions.length > 1
        ? seededShuffle(item.presentedOptions, rand)
        : item.presentedOptions,
  }));
}

export function isChallengeAnswerCorrect(
  userAnswer: string,
  acceptedAnswers: string[]
): boolean {
  const normUser = normalizeTextAnswer(userAnswer);
  if (!normUser) return false;
  const userNum = parseNumericValue(userAnswer);

  for (const candidate of acceptedAnswers) {
    for (const part of candidate.split("|")) {
      const normCand = normalizeTextAnswer(part);
      if (!normCand) continue;
      if (normUser === normCand) return true;
      if (userNum !== null) {
        const candNum = parseNumericValue(part);
        if (candNum !== null && Math.abs(userNum - candNum) < 1e-6) {
          return true;
        }
      }
    }
  }
  return false;
}

export function normalizeGradeNumber(grade: string | null | undefined): string {
  const match = String(grade || "").match(/\d+/);
  if (!match) return "";
  const num = Number(match[0]);
  if (num >= 5 && num <= 11) return String(num);
  return "";
}
