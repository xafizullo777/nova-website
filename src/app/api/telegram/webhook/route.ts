import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { formatPoints, normalizeGradeNumber } from "@/lib/exams/scoring";

export const dynamic = "force-dynamic";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nova-website-roan.vercel.app";
const CHANNEL_USERNAME = "@Nova_olympiad";
const BOT_USERNAME = "nova_olympiad_bot";

const SUBJECT_NAMES: Record<string, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

function getServerSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function tgCall(
  token: string,
  method: string,
  payload: Record<string, unknown>
) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

function mainKeyboard() {
  return {
    inline_keyboard: [
      [{ text: "🚀 NOVA Platformasini ochish", web_app: { url: SITE_URL } }],
      [
        { text: "🏆 Olimpiadalar", callback_data: "olympiads" },
        { text: "🎯 Haftalik Challenge", callback_data: "challenge" },
      ],
      [
        { text: "📊 Sinflar bellashuvi", callback_data: "classes" },
        { text: "🎓 Sertifikat tekshirish", callback_data: "verify_help" },
      ],
      [
        {
          text: "📢 Rasmiy kanal (@Nova_olympiad)",
          url: "https://t.me/Nova_olympiad",
        },
      ],
    ],
  };
}

async function buildOlympiadsMessage() {
  const supabase = getServerSupabase();
  if (!supabase) {
    return {
      text: "🏆 <b>NOVA Olimpiadalari</b>\n\nBarcha olimpiada va testlarni saytda ko'ring:",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "🏆 Olimpiadalarni ochish",
              web_app: { url: `${SITE_URL}/olympiads` },
            },
          ],
        ],
      },
    };
  }

  const [{ data: olympiads }, { data: exams }] = await Promise.all([
    supabase
      .from("olympiads")
      .select("title, subject_slug, schedule_label, status")
      .order("created_at", { ascending: false })
      .limit(6),
    supabase
      .from("sat_exams")
      .select("title, subject_slug, grade_category, duration_minutes")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const lines: string[] = [
    "🏆 <b>NOVA — Ochiq Olimpiadalar va Onlayn Testlar</b>\n",
  ];
  if (exams && exams.length > 0) {
    lines.push("📝 <b>Faol onlayn testlar:</b>");
    for (const ex of exams) {
      const subj = SUBJECT_NAMES[ex.subject_slug] || ex.subject_slug;
      lines.push(
        `• <b>${escapeHtml(ex.title)}</b> (${escapeHtml(subj)}, ${escapeHtml(
          ex.grade_category || "5–11"
        )}, ${ex.duration_minutes} daq)`
      );
    }
    lines.push("");
  }
  if (olympiads && olympiads.length > 0) {
    lines.push("📅 <b>Rejalashtirilgan olimpiadalar:</b>");
    for (const o of olympiads) {
      const subj = SUBJECT_NAMES[o.subject_slug] || o.subject_slug;
      lines.push(
        `• <b>${escapeHtml(o.title)}</b> — ${escapeHtml(subj)} (${escapeHtml(
          o.status || "Ochiq"
        )})${o.schedule_label ? ` · ${escapeHtml(o.schedule_label)}` : ""}`
      );
    }
  } else if (!exams || exams.length === 0) {
    lines.push("Hozircha faol olimpiada yoki test e'lon qilinmagan.");
  }

  return {
    text: lines.join("\n"),
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "🚀 Olimpiada & Testlarga kirish",
            web_app: { url: `${SITE_URL}/olympiads` },
          },
        ],
        [{ text: "⬅️ Bosh menyu", callback_data: "home" }],
      ],
    },
  };
}

async function buildChallengeMessage() {
  const supabase = getServerSupabase();
  if (!supabase) {
    return {
      text: "🎯 <b>Haftalik Challenge</b>",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "🎯 Challenge ochish",
              web_app: { url: `${SITE_URL}/challenge` },
            },
          ],
        ],
      },
    };
  }

  const { data: items } = await supabase
    .from("challenges")
    .select("title, subject_slug, grade_category, points")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(5);

  const lines: string[] = ["🎯 <b>NOVA — Haftalik Challenge</b>\n"];
  if (items && items.length > 0) {
    for (const c of items) {
      const subj = SUBJECT_NAMES[c.subject_slug] || c.subject_slug;
      lines.push(
        `• <b>${escapeHtml(c.title)}</b>\n  ${escapeHtml(subj)} · ${escapeHtml(
          c.grade_category || "5–11-sinflar"
        )} · <b>+${c.points} ball</b>`
      );
    }
  } else {
    lines.push("Hozircha faol haftalik masala yo'q.");
  }

  return {
    text: lines.join("\n"),
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "🎯 Masalani yechish",
            web_app: { url: `${SITE_URL}/challenge` },
          },
        ],
        [{ text: "⬅️ Bosh menyu", callback_data: "home" }],
      ],
    },
  };
}

async function buildClassLeaderboardMessage() {
  const supabase = getServerSupabase();
  const grades = ["5", "6", "7", "8", "9", "10", "11"];
  const pointsByGrade: Record<string, number> = {};
  const usersByGrade: Record<string, Set<string>> = {};
  for (const g of grades) {
    pointsByGrade[g] = 0;
    usersByGrade[g] = new Set();
  }

  if (supabase) {
    const [{ data: examScores }, { data: challengeScores }] = await Promise.all(
      [
        supabase.rpc("get_leaderboard_exam_scores"),
        supabase.rpc("get_leaderboard_challenge_scores"),
      ]
    );

    if (Array.isArray(examScores)) {
      for (const r of examScores) {
        const g = normalizeGradeNumber(r.student_grade);
        if (!g) continue;
        pointsByGrade[g] += Number(r.weighted_score ?? r.score) || 0;
        usersByGrade[g].add(String(r.user_id));
      }
    }
    if (Array.isArray(challengeScores)) {
      for (const r of challengeScores) {
        if (!r.is_correct) continue;
        const g = normalizeGradeNumber(r.student_grade);
        if (!g) continue;
        pointsByGrade[g] += Number(r.points_awarded) || 0;
        usersByGrade[g].add(String(r.user_id));
      }
    }
  }

  const sorted = grades
    .map((g) => ({
      grade: g,
      points: pointsByGrade[g],
      students: usersByGrade[g].size,
    }))
    .sort((a, b) => b.points - a.points || b.students - a.students);

  const medals = ["🥇", "🥈", "🥉"];
  const lines: string[] = [
    "📊 <b>NOVA — Sinflar bellashuvi (5–11-sinflar)</b>\n",
  ];
  sorted.forEach((row, idx) => {
    const icon = idx < 3 && row.points > 0 ? medals[idx] : `${idx + 1}.`;
    lines.push(
      `${icon} <b>${row.grade}-sinf</b> — <b>${formatPoints(
        row.points
      )} ball</b> (${row.students} ishtirokchi)`
    );
  });

  return {
    text: lines.join("\n"),
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "🏅 Shaxsiy & Sinflar reytingi",
            web_app: { url: `${SITE_URL}/leaderboard` },
          },
        ],
        [{ text: "⬅️ Bosh menyu", callback_data: "home" }],
      ],
    },
  };
}

async function verifyCertificateCode(codeRaw: string): Promise<string> {
  const code = codeRaw.trim().toUpperCase();
  const supabase = getServerSupabase();
  if (!supabase) return `🎓 Sertifikatni saytda tekshiring: ${SITE_URL}/verify`;

  const { data } = await supabase
    .from("certificates")
    .select(
      "certificate_code, recipient_name, recipient_grade, title, category, issue_date"
    )
    .ilike("certificate_code", code)
    .maybeSingle();

  if (!data) {
    return `❌ <b>${escapeHtml(code)}</b> kodli sertifikat bazadan topilmadi.`;
  }

  return [
    "✅ <b>Sertifikat tasdiqlandi!</b>\n",
    `🆔 Kod: <code>${escapeHtml(data.certificate_code)}</code>`,
    `👤 Egasi: <b>${escapeHtml(data.recipient_name)}</b>${
      data.recipient_grade ? ` (${escapeHtml(data.recipient_grade)}-sinf)` : ""
    }`,
    `🏅 Nomi: <b>${escapeHtml(data.title)}</b>`,
    `📅 Sana: ${escapeHtml(data.issue_date || "")}`,
  ].join("\n");
}

export async function POST(req: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  let update: Record<string, unknown>;
  try {
    update = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: true });
  }

  const cb = update.callback_query as
    | { id: string; data?: string; message?: { chat?: { id: number } } }
    | undefined;

  if (cb && cb.message?.chat?.id) {
    const chatId = cb.message.chat.id;
    const action = cb.data || "";
    await tgCall(token, "answerCallbackQuery", { callback_query_id: cb.id });

    if (action === "home") {
      await tgCall(token, "sendMessage", {
        chat_id: chatId,
        text: "✨ <b>NOVA — Science &amp; Olympiad Society</b>\n\nKerakli bo'limni tanlang:",
        parse_mode: "HTML",
        reply_markup: mainKeyboard(),
      });
    } else if (action === "olympiads") {
      const msg = await buildOlympiadsMessage();
      await tgCall(token, "sendMessage", {
        chat_id: chatId,
        parse_mode: "HTML",
        ...msg,
      });
    } else if (action === "challenge") {
      const msg = await buildChallengeMessage();
      await tgCall(token, "sendMessage", {
        chat_id: chatId,
        parse_mode: "HTML",
        ...msg,
      });
    } else if (action === "classes") {
      const msg = await buildClassLeaderboardMessage();
      await tgCall(token, "sendMessage", {
        chat_id: chatId,
        parse_mode: "HTML",
        ...msg,
      });
    } else if (action === "verify_help") {
      await tgCall(token, "sendMessage", {
        chat_id: chatId,
        text: "🎓 Sertifikat kodini yuboring (masalan: <code>NOVA-2026-001</code>) — bazadan tekshirib beraman.",
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: "🎓 Saytda tekshirish",
                web_app: { url: `${SITE_URL}/verify` },
              },
            ],
          ],
        },
      });
    }
    return NextResponse.json({ ok: true });
  }

  const message = update.message as
    | {
        chat?: { id: number };
        from?: { id: number; first_name?: string };
        text?: string;
      }
    | undefined;

  if (!message?.chat?.id || !message.text) {
    return NextResponse.json({ ok: true });
  }

  const chatId = message.chat.id;
  const senderId = String(message.from?.id || chatId);
  const firstName = message.from?.first_name || "Do'stim";
  const text = message.text.trim();
  const lower = text.toLowerCase();

  if (lower.startsWith("/start")) {
    await tgCall(token, "sendMessage", {
      chat_id: chatId,
      text: [
        `Assalomu alaykum, <b>${escapeHtml(firstName)}</b>! 👋`,
        "",
        "✨ <b>NOVA — Science &amp; Olympiad Society</b> rasmiy botiga xush kelibsiz!",
        "<i>O'RGAN. IZLAN. BELLASH. YARAT.</i>",
      ].join("\n"),
      parse_mode: "HTML",
      reply_markup: mainKeyboard(),
    });
  } else if (lower.startsWith("/olympiads")) {
    const msg = await buildOlympiadsMessage();
    await tgCall(token, "sendMessage", {
      chat_id: chatId,
      parse_mode: "HTML",
      ...msg,
    });
  } else if (lower.startsWith("/challenge")) {
    const msg = await buildChallengeMessage();
    await tgCall(token, "sendMessage", {
      chat_id: chatId,
      parse_mode: "HTML",
      ...msg,
    });
  } else if (lower.startsWith("/reyting")) {
    const msg = await buildClassLeaderboardMessage();
    await tgCall(token, "sendMessage", {
      chat_id: chatId,
      parse_mode: "HTML",
      ...msg,
    });
  } else if (lower.startsWith("/myid")) {
    await tgCall(token, "sendMessage", {
      chat_id: chatId,
      text: `🆔 Telegram ID: <code>${senderId}</code>`,
      parse_mode: "HTML",
    });
  } else if (lower.startsWith("/verify") || /^nova-[a-z0-9-]+$/i.test(text)) {
    const code = text.replace(/^\/verify\s*/i, "").trim();
    const reply = code
      ? await verifyCertificateCode(code)
      : "Kod yozing: <code>/verify NOVA-2026-001</code>";
    await tgCall(token, "sendMessage", {
      chat_id: chatId,
      text: reply,
      parse_mode: "HTML",
    });
  } else if (lower.startsWith("/post")) {
    const adminIds = (process.env.TELEGRAM_ADMIN_ID || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (!adminIds.includes(senderId)) {
      await tgCall(token, "sendMessage", {
        chat_id: chatId,
        text: "🔒 Faqat Admin uchun. /myid orqali ID olib Vercel'da TELEGRAM_ADMIN_ID ga kiriting.",
      });
    } else {
      const body = text.replace(/^\/post\s*/i, "").trim();
      if (body) {
        const res = await tgCall(token, "sendMessage", {
          chat_id: CHANNEL_USERNAME,
          text: `${escapeHtml(
            body
          )}\n\n✨ <b>NOVA — Science &amp; Olympiad Society</b>`,
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: [
              [{ text: "🚀 NOVA Platformasiga kirish", url: SITE_URL }],
              [
                {
                  text: "🤖 NOVA Botga kirish",
                  url: `https://t.me/${BOT_USERNAME}`,
                },
              ],
            ],
          },
        });
        await tgCall(token, "sendMessage", {
          chat_id: chatId,
          text: res?.ok
            ? `✅ Post ${CHANNEL_USERNAME} kanaliga joylandi!`
            : `❌ Xatolik: ${String(
                res?.description || "Botni kanalga Admin qiling"
              )}`,
        });
      }
    }
  } else {
    await tgCall(token, "sendMessage", {
      chat_id: chatId,
      text: "Kerakli bo'limni tanlang yoki sertifikat kodini (<code>NOVA-...</code>) yuboring:",
      parse_mode: "HTML",
      reply_markup: mainKeyboard(),
    });
  }

  return NextResponse.json({ ok: true });
}
