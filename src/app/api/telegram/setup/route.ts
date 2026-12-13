import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nova-website-roan.vercel.app";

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

export async function GET() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Vercel Environment Variables ichida TELEGRAM_BOT_TOKEN topilmadi. Avval Vercel'da TELEGRAM_BOT_TOKEN qo'shib Redeploy qiling.",
      },
      { status: 500 }
    );
  }

  const webhookUrl = `${SITE_URL}/api/telegram/webhook`;
  const [webhookRes, commandsRes, menuRes] = await Promise.all([
    tgCall(token, "setWebhook", {
      url: webhookUrl,
      allowed_updates: ["message", "callback_query"],
    }),
    tgCall(token, "setMyCommands", {
      commands: [
        { command: "start", description: "Bosh menyu va NOVA platformasi" },
        { command: "olympiads", description: "Ochiq olimpiadalar va testlar" },
        { command: "challenge", description: "Haftalik Challenge masalalari" },
        { command: "reyting", description: "Sinflar bellashuvi (5–11)" },
        { command: "verify", description: "Sertifikat kodini tekshirish" },
        { command: "myid", description: "Telegram ID raqamimni bilish" },
      ],
    }),
    tgCall(token, "setChatMenuButton", {
      menu_button: {
        type: "web_app",
        text: "NOVA",
        web_app: { url: SITE_URL },
      },
    }),
  ]);

  return NextResponse.json({
    ok: Boolean(webhookRes?.ok),
    bot: "@nova_olympiad_bot",
    webhookUrl,
    webhook: webhookRes,
    commands: Boolean(commandsRes?.ok),
    menuButton: Boolean(menuRes?.ok),
  });
}
