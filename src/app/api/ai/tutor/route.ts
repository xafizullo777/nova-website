import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import {
  callGeminiWithFallback,
  NOVA_TUTOR_SYSTEM_INSTRUCTION,
  type GeminiContent,
  type GeminiPart,
} from "@/lib/ai/gemini";

export const dynamic = "force-dynamic";

const ALLOWED_IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const ALLOWED_AUDIO_PREFIXES = [
  "audio/webm",
  "audio/mp4",
  "audio/mpeg",
  "audio/mp3",
  "audio/ogg",
  "audio/wav",
  "audio/aac",
  "audio/x-m4a",
];

const MAX_BASE64_LEN = 4_200_000; // ~3.1 MB binary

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

function extractBearerToken(req: Request): string | null {
  const header = req.headers.get("authorization") || "";
  if (!header.toLowerCase().startsWith("bearer ")) return null;
  const token = header.slice(7).trim();
  return token || null;
}

export async function GET(req: Request) {
  const configured = Boolean(process.env.GEMINI_API_KEY);
  const token = extractBearerToken(req);

  if (!token) {
    return NextResponse.json({
      configured,
      usedToday: 0,
      dailyLimit: 10,
      isAllowed: false,
      reason: "not_authenticated",
    });
  }

  const supabase = getUserSupabase(token);
  if (!supabase) {
    return NextResponse.json({
      configured,
      usedToday: 0,
      dailyLimit: 10,
      isAllowed: false,
      reason: "supabase_not_configured",
    });
  }

  const { data: userData, error: userErr } = await supabase.auth.getUser(token);
  if (userErr || !userData?.user) {
    return NextResponse.json(
      {
        configured,
        usedToday: 0,
        dailyLimit: 10,
        isAllowed: false,
        reason: "invalid_session",
      },
      { status: 401 }
    );
  }

  const { data: usageRows, error: rpcErr } = await supabase.rpc(
    "get_my_ai_usage"
  );

  if (rpcErr || !Array.isArray(usageRows) || usageRows.length === 0) {
    // Fallback if v15 SQL migration hasn't been run yet
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, membership_status")
      .eq("id", userData.user.id)
      .maybeSingle();

    const role = profile?.role || "student";
    const isStaff = [
      "admin",
      "exam_manager",
      "mentor",
      "content_manager",
      "coordinator",
    ].includes(role);
    const isAllowed = isStaff || profile?.membership_status === "approved";

    return NextResponse.json({
      configured,
      usedToday: 0,
      dailyLimit: isStaff ? 50 : 10,
      isAllowed,
      migrationMissing: Boolean(rpcErr),
    });
  }

  const row = usageRows[0];
  return NextResponse.json({
    configured,
    usedToday: Number(row.used_today || 0),
    dailyLimit: Number(row.daily_limit || 10),
    isAllowed: Boolean(row.is_allowed),
    usageDate: row.usage_date,
  });
}

interface TutorRequestBody {
  message?: string;
  subject?: string;
  image?: { mimeType?: string; data?: string } | null;
  audio?: { mimeType?: string; data?: string } | null;
  history?: Array<{ role?: string; text?: string }>;
}

export async function POST(req: Request) {
  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json(
      {
        error:
          "NOVA AI Ustoz hali yoqilmagan: Admin Vercel'ga GEMINI_API_KEY qo'shishi kerak.",
      },
      { status: 503 }
    );
  }

  const token = extractBearerToken(req);
  if (!token) {
    return NextResponse.json(
      { error: "NOVA AI Ustozdan foydalanish uchun tizimga kiring." },
      { status: 401 }
    );
  }

  const supabase = getUserSupabase(token);
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase sozlanmagan." },
      { status: 503 }
    );
  }

  const { data: userData, error: userErr } = await supabase.auth.getUser(token);
  if (userErr || !userData?.user) {
    return NextResponse.json(
      { error: "Sessiya tugagan. Iltimos, qaytadan tizimga kiring." },
      { status: 401 }
    );
  }

  let body: TutorRequestBody;
  try {
    body = (await req.json()) as TutorRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Noto'g'ri so'rov formati." },
      { status: 400 }
    );
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const image = body.image && body.image.data ? body.image : null;
  const audio = body.audio && body.audio.data ? body.audio : null;

  if (!message && !image && !audio) {
    return NextResponse.json(
      { error: "Savol yozing, rasm yuklang yoki ovozli xabar yuboring." },
      { status: 400 }
    );
  }

  if (message.length > 2500) {
    return NextResponse.json(
      { error: "Savol juda uzun (maksimal 2500 belgi)." },
      { status: 400 }
    );
  }

  if (image) {
    const mime = (image.mimeType || "image/jpeg").toLowerCase();
    if (!ALLOWED_IMAGE_MIMES.has(mime)) {
      return NextResponse.json(
        { error: "Faqat JPG, PNG yoki WebP rasm yuklash mumkin." },
        { status: 400 }
      );
    }
    if ((image.data || "").length > MAX_BASE64_LEN) {
      return NextResponse.json(
        { error: "Rasm hajmi juda katta (maksimal 3 MB)." },
        { status: 400 }
      );
    }
  }

  if (audio) {
    const rawMime = (audio.mimeType || "audio/webm").toLowerCase();
    const baseMime = rawMime.split(";")[0].trim();
    const mimeAllowed = ALLOWED_AUDIO_PREFIXES.some((p) => baseMime === p);
    if (!mimeAllowed) {
      return NextResponse.json(
        { error: "Qo'llab-quvvatlanmaydigan audio formati." },
        { status: 400 }
      );
    }
    if ((audio.data || "").length > MAX_BASE64_LEN) {
      return NextResponse.json(
        { error: "Ovozli xabar juda uzun (maksimal 60 soniya / 3 MB)." },
        { status: 400 }
      );
    }
  }

  // Enforce atomic daily quota via Supabase RPC
  let usedToday = 0;
  let dailyLimit = 10;

  const { data: quotaRows, error: quotaErr } = await supabase.rpc(
    "consume_ai_quota"
  );

  if (quotaErr) {
    // Check if user is at least approved when v15 SQL wasn't applied yet
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, membership_status")
      .eq("id", userData.user.id)
      .maybeSingle();

    const isStaff = [
      "admin",
      "exam_manager",
      "mentor",
      "content_manager",
      "coordinator",
    ].includes(profile?.role || "");
    if (!isStaff && profile?.membership_status !== "approved") {
      return NextResponse.json(
        {
          error:
            "NOVA AI Ustoz faqat tasdiqlangan NOVA a'zolari uchun ochiq. Admin arizangizni tasdiqlashini kuting.",
        },
        { status: 403 }
      );
    }
    dailyLimit = isStaff ? 50 : 10;
  } else if (Array.isArray(quotaRows) && quotaRows.length > 0) {
    const q = quotaRows[0];
    usedToday = Number(q.used_today || 0);
    dailyLimit = Number(q.daily_limit || 10);
    if (!q.allowed) {
      if (q.reason === "not_approved") {
        return NextResponse.json(
          {
            error:
              "NOVA AI Ustoz faqat tasdiqlangan NOVA a'zolari uchun ochiq. Admin arizangizni tasdiqlashini kuting.",
            usedToday,
            dailyLimit,
          },
          { status: 403 }
        );
      }
      if (q.reason === "limit_reached") {
        return NextResponse.json(
          {
            error: `Bugungi kunlik limitingiz tugadi (${usedToday}/${dailyLimit} savol). Ertaga Toshkent vaqti bilan 00:00 da yangilanadi.`,
            usedToday,
            dailyLimit,
          },
          { status: 429 }
        );
      }
      return NextResponse.json(
        { error: "Ruxsat berilmadi.", usedToday, dailyLimit },
        { status: 403 }
      );
    }
  }

  // Build conversation contents (keep last 6 text turns for context)
  const contents: GeminiContent[] = [];
  if (Array.isArray(body.history)) {
    const recent = body.history.slice(-6);
    for (const h of recent) {
      if (
        (h.role === "user" || h.role === "model") &&
        typeof h.text === "string" &&
        h.text.trim()
      ) {
        contents.push({
          role: h.role,
          parts: [{ text: h.text.trim().slice(0, 1500) }],
        });
      }
    }
  }

  const userParts: GeminiPart[] = [];
  if (image?.data) {
    userParts.push({
      inlineData: {
        mimeType: (image.mimeType || "image/jpeg").toLowerCase(),
        data: image.data,
      },
    });
  }
  if (audio?.data) {
    const cleanAudioMime = (audio.mimeType || "audio/webm")
      .split(";")[0]
      .trim()
      .toLowerCase();
    userParts.push({
      inlineData: {
        mimeType: cleanAudioMime,
        data: audio.data,
      },
    });
  }

  const subjectPrefix =
    subject && subject !== "Barcha fanlar"
      ? `[Tanlangan fan: ${subject}]\n`
      : "";

  const fallbackPrompt =
    image && audio
      ? "Ushbu rasm va ovozli xabardagi o'quv savolini tushuntirib yechib bering."
      : image
        ? "Ushbu rasmdagi masala yoki mavzuni bosqichma-bosqich tushuntirib bering."
        : "Ushbu ovozli xabardagi o'quv savoliga bosqichma-bosqich javob bering.";

  userParts.push({
    text: `${subjectPrefix}${message || fallbackPrompt}`,
  });

  contents.push({ role: "user", parts: userParts });

  const result = await callGeminiWithFallback({
    contents,
    systemInstruction: NOVA_TUTOR_SYSTEM_INSTRUCTION,
    temperature: 0.35,
    maxOutputTokens: 1600,
  });

  if (!result.ok || !result.text) {
    return NextResponse.json(
      {
        error: result.error || "AI javob bera olmadi.",
        usedToday,
        dailyLimit,
      },
      { status: result.status || 502 }
    );
  }

  return NextResponse.json({
    reply: result.text,
    model: result.model,
    usedToday,
    dailyLimit,
  });
}
