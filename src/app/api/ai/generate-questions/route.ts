import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { callGeminiWithFallback } from "@/lib/ai/gemini";
import { isStaffRole } from "@/lib/auth/roles";

export const dynamic = "force-dynamic";

const SUBJECT_NAMES: Record<string, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

function getUserSupabase(token: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  });
}

interface GenerateQuestionsBody {
  subjectSlug?: string;
  gradeCategory?: string;
  topic?: string;
  count?: number;
  difficulty?: string;
  questionMode?: "mcq" | "short_answer" | "mixed";
}

export async function POST(req: Request) {
  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY Vercel'da sozlanmagan." },
      { status: 503 }
    );
  }

  const header = req.headers.get("authorization") || "";
  const token = header.toLowerCase().startsWith("bearer ")
    ? header.slice(7).trim()
    : "";
  if (!token) {
    return NextResponse.json({ error: "Kirish talab qilinadi." }, { status: 401 });
  }

  const supabase = getUserSupabase(token);
  if (!supabase) {
    return NextResponse.json({ error: "Supabase sozlanmagan." }, { status: 503 });
  }

  const { data: userData, error: userErr } = await supabase.auth.getUser(token);
  if (userErr || !userData?.user) {
    return NextResponse.json({ error: "Sessiya yaroqsiz." }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userData.user.id)
    .maybeSingle();

  if (!isStaffRole(profile?.role)) {
    return NextResponse.json(
      { error: "Bu vosita faqat NOVA Admin va Jamoasi uchun." },
      { status: 403 }
    );
  }

  let body: GenerateQuestionsBody;
  try {
    body = (await req.json()) as GenerateQuestionsBody;
  } catch {
    return NextResponse.json({ error: "Noto'g'ri JSON." }, { status: 400 });
  }

  const subjectSlug = body.subjectSlug || "mathematics";
  const subjectName = SUBJECT_NAMES[subjectSlug] || "Matematika";
  const gradeCategory = (body.gradeCategory || "5–11-sinflar").trim();
  const topic = (body.topic || "").trim();
  const count = Math.min(10, Math.max(1, Number(body.count) || 5));
  const difficulty = (body.difficulty || "O'rta").trim();
  const mode = body.questionMode || "mcq";

  if (!topic) {
    return NextResponse.json(
      { error: "Mavzuni kiriting (masalan: Kvadrat tenglamalar)." },
      { status: 400 }
    );
  }

  const modeInstruction =
    mode === "mcq"
      ? `Barcha savollar "type": "mcq" bo'lsin (4 ta variant, aniq 1 ta to'g'ri javob "correctIndex": 0..3).`
      : mode === "short_answer"
        ? `Barcha savollar "type": "short_answer" bo'lsin (qisqa aniq son yoki so'z ko'rinishidagi "correctAnswer").`
        : `Savollarning taxminan 70% i "mcq", 30% i "short_answer" bo'lsin.`;

  const langInstruction =
    subjectSlug === "english"
      ? "Savollar va variantlar ingliz tilida (SAT/IELTS/Grammar formatida), izoh (explanation) esa o'zbek tilida bo'lsin."
      : "Barcha savollar, variantlar va izohlar sof, adabiy o'zbek tilida bo'lsin.";

  const systemInstruction = `Sen NOVA Science & Olympiad Society uchun olimpiada va maktab testlari tuzuvchi ekspert pedagogsan.
FAQAT toza JSON massiv (array) qaytar. Hech qanday markdown belgisi yoki qo'shimcha matn yozma.
Har bir obyekt quyidagi formatda bo'lishi shart:
- MCQ uchun: {"type":"mcq","prompt":"...","options":["A...","B...","C...","D..."],"correctIndex":0,"points":1,"explanation":"..."}
- Short answer uchun: {"type":"short_answer","prompt":"...","correctAnswer":"...","points":2,"explanation":"..."}
Barcha hisob-kitoblarni ikki marta tekshir — to'g'ri javob 100% aniq bo'lishi shart.`;

  const prompt = `Fan: ${subjectName}
Sinf toifasi: ${gradeCategory}
Mavzu: ${topic}
Qiyinlik darajasi: ${difficulty}
Savollar soni: ${count} ta
${modeInstruction}
${langInstruction}
FAQAT JSON massiv qaytaring.`;

  const result = await callGeminiWithFallback({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    systemInstruction,
    temperature: 0.3,
    maxOutputTokens: 2500,
    responseMimeType: "application/json",
  });

  if (!result.ok || !result.text) {
    return NextResponse.json(
      { error: result.error || "Savollar yaratib bo'lmadi." },
      { status: result.status || 502 }
    );
  }

  // Parse and sanitize JSON array
  try {
    const cleaned = result.text
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    const parsed = JSON.parse(cleaned);
    if (!Array.isArray(parsed)) {
      return NextResponse.json(
        { error: "AI noto'g'ri format qaytardi. Qaytadan urinib ko'ring." },
        { status: 502 }
      );
    }

    const sanitized = parsed
      .map((item: Record<string, unknown>, idx: number) => {
        const qType = item.type === "short_answer" ? "short_answer" : "mcq";
        const qPrompt =
          typeof item.prompt === "string" ? item.prompt.trim() : "";
        if (!qPrompt) return null;
        const pts = Number(item.points);
        const points =
          Number.isFinite(pts) && pts > 0 ? Math.round(pts * 100) / 100 : 1;
        const explanation =
          typeof item.explanation === "string" ? item.explanation.trim() : "";

        if (qType === "short_answer") {
          const correctAnswer = String(item.correctAnswer ?? "").trim();
          if (!correctAnswer) return null;
          return {
            id: `ai-q-${Date.now()}-${idx}`,
            type: "short_answer" as const,
            prompt: qPrompt,
            options: [] as string[],
            correctIndex: 0,
            correctAnswer,
            points,
            explanation,
          };
        }

        const rawOpts = Array.isArray(item.options)
          ? item.options.map((o) => String(o ?? "").trim()).filter(Boolean)
          : [];
        if (rawOpts.length < 2) return null;
        const ci = Number(item.correctIndex);
        const correctIndex =
          Number.isInteger(ci) && ci >= 0 && ci < rawOpts.length ? ci : 0;

        return {
          id: `ai-q-${Date.now()}-${idx}`,
          type: "mcq" as const,
          prompt: qPrompt,
          options: rawOpts.slice(0, 4),
          correctIndex,
          points,
          explanation,
        };
      })
      .filter(Boolean);

    if (sanitized.length === 0) {
      return NextResponse.json(
        { error: "Yaroqli savollar topilmadi. Mavzuni aniqroq yozib ko'ring." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      questions: sanitized,
      model: result.model,
    });
  } catch {
    return NextResponse.json(
      { error: "AI javobini o'qishda xatolik. Qaytadan urinib ko'ring." },
      { status: 502 }
    );
  }
}
