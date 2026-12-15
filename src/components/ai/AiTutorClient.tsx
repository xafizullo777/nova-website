"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BookOpen,
  Bot,
  Camera,
  CheckCircle2,
  Loader2,
  Lock,
  Mic,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  X,
} from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { isStaffRole } from "@/lib/auth/roles";
import { getSupabaseClient } from "@/lib/supabase/client";

const SUBJECTS = [
  "Barcha fanlar",
  "Matematika",
  "Fizika",
  "Kimyo",
  "Biologiya",
  "Informatika",
  "Ingliz tili",
  "Tarix / Ona tili",
];

const QUICK_PROMPTS = [
  "Kvadrat tenglama diskriminantini misol bilan tushuntirib bering",
  "Nyutonning 2-qonuni bo'yicha bitta olimpiada masalasi va yechimi",
  "IELTS Writing Task 2 da kuchli kirish (Introduction) qanday yoziladi?",
  "Python'da rekursiya nima? Oddiy faktorial misolida ko'rsating",
];

interface ChatMsg {
  id: string;
  role: "user" | "model";
  text: string;
  imagePreview?: string;
  hasAudio?: boolean;
  audioDurationSec?: number;
}

interface PendingImage {
  previewUrl: string;
  mimeType: string;
  base64: string;
}

interface PendingAudio {
  previewUrl: string;
  mimeType: string;
  base64: string;
  durationSec: number;
}

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

async function compressImageToBase64(file: File): Promise<PendingImage> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Rasmni o'qib bo'lmadi."));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Rasm formati yaroqsiz."));
      img.onload = () => {
        const maxSide = 1280;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas ishlamadi."));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        const base64 = dataUrl.split(",")[1] || "";
        resolve({
          previewUrl: dataUrl,
          mimeType: "image/jpeg",
          base64,
        });
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

async function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Audioni o'qib bo'lmadi."));
    reader.onloadend = () => {
      const result = String(reader.result || "");
      const idx = result.indexOf(",");
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.readAsDataURL(blob);
  });
}

function renderFormattedText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return (
      <p
        key={lineIdx}
        className={line.trim() === "" ? "h-2" : "leading-relaxed"}
      >
        {parts.map((part, pIdx) => {
          if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
            return (
              <strong key={pIdx} className="font-bold">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
            return (
              <code
                key={pIdx}
                className="rounded bg-nova-navy/10 px-1.5 py-0.5 font-mono text-[12px] dark:bg-white/15"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          return <React.Fragment key={pIdx}>{part}</React.Fragment>;
        })}
      </p>
    );
  });
}

export function AiTutorClient() {
  const { user, loading } = useAuth();
  const [subject, setSubject] = useState("Barcha fanlar");
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [pendingImage, setPendingImage] = useState<PendingImage | null>(null);
  const [pendingAudio, setPendingAudio] = useState<PendingAudio | null>(null);

  // Voice recording state
  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const recordSecondsRef = useRef(0);

  // API & quota state
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usedToday, setUsedToday] = useState(0);
  const [dailyLimit, setDailyLimit] = useState(10);
  const [configured, setConfigured] = useState(true);
  const [quotaLoaded, setQuotaLoaded] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const isStaff = isStaffRole(user?.role);
  const isApproved = isStaff || user?.membershipStatus === "approved";

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  useEffect(() => {
    let cancelled = false;
    async function fetchQuota() {
      if (!user) {
        setQuotaLoaded(true);
        return;
      }
      const supabase = getSupabaseClient();
      if (!supabase) {
        setQuotaLoaded(true);
        return;
      }
      const { data } = await supabase.auth.getSession();
      const token = data?.session?.access_token;
      if (!token) {
        setQuotaLoaded(true);
        return;
      }
      try {
        const res = await fetch("/api/ai/tutor", {
          cache: "no-store",
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json();
        if (!cancelled) {
          setConfigured(Boolean(json.configured));
          setUsedToday(Number(json.usedToday || 0));
          setDailyLimit(Number(json.dailyLimit || (isStaff ? 50 : 10)));
          setQuotaLoaded(true);
        }
      } catch {
        if (!cancelled) setQuotaLoaded(true);
      }
    }
    fetchQuota();
    return () => {
      cancelled = true;
    };
  }, [user, isStaff]);

  // Cleanup audio object URL and recorder on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Faqat rasm fayli (JPG, PNG, WebP) yuklang.");
      return;
    }
    try {
      const compressed = await compressImageToBase64(file);
      setPendingImage(compressed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Rasmni yuklab bo'lmadi.");
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "recording"
    ) {
      mediaRecorderRef.current.stop();
    }
    setRecording(false);
  };

  const startRecording = async () => {
    setError(null);
    if (
      typeof window === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setError(
        "Brauzeringiz ovoz yozishni qo'llab-quvvatlamaydi. Matn yoki rasm orqali savol bering."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredTypes = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
        "audio/ogg",
      ];
      const chosenType =
        preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || "";

      const recorder = chosenType
        ? new MediaRecorder(stream, { mimeType: chosenType })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      recordSecondsRef.current = 0;
      setRecordSeconds(0);
      setPendingAudio(null);

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        const mimeType = recorder.mimeType || chosenType || "audio/webm";
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        if (blob.size < 200) {
          setError("Ovoz juda qisqa bo'ldi. Qaytadan yozib ko'ring.");
          return;
        }
        try {
          const base64 = await blobToBase64(blob);
          const previewUrl = URL.createObjectURL(blob);
          setPendingAudio({
            previewUrl,
            mimeType,
            base64,
            durationSec: Math.max(1, recordSecondsRef.current),
          });
        } catch {
          setError("Ovozli xabarni tayyorlab bo'lmadi.");
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);

      timerRef.current = setInterval(() => {
        recordSecondsRef.current += 1;
        setRecordSeconds(recordSecondsRef.current);
        if (recordSecondsRef.current >= 60) {
          stopRecording();
        }
      }, 1000);
    } catch {
      setError(
        "Mikrofonga ruxsat berilmadi. Brauzer sozlamalaridan mikrofonni yoqing."
      );
    }
  };

  const handleSend = async (overrideText?: string) => {
    setError(null);
    const textToSend = (overrideText ?? input).trim();
    if (!textToSend && !pendingImage && !pendingAudio) return;
    if (sending) return;

    if (usedToday >= dailyLimit) {
      setError(
        `Bugungi kunlik limitingiz tugadi (${usedToday}/${dailyLimit}). Ertaga 00:00 da yangilanadi.`
      );
      return;
    }

    const supabase = getSupabaseClient();
    const sessionRes = supabase ? await supabase.auth.getSession() : null;
    const token = sessionRes?.data?.session?.access_token;
    if (!token) {
      setError("Sessiya topilmadi. Iltimos, qaytadan kiring.");
      return;
    }

    const imageSnapshot = pendingImage;
    const audioSnapshot = pendingAudio;

    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      text:
        textToSend ||
        (imageSnapshot && audioSnapshot
          ? "Rasm va ovozli savol yuborildi"
          : imageSnapshot
            ? "Rasmdagi masalani tushuntirib bering"
            : "Ovozli savol yuborildi"),
      imagePreview: imageSnapshot?.previewUrl,
      hasAudio: Boolean(audioSnapshot),
      audioDurationSec: audioSnapshot?.durationSec,
    };

    const historyForApi = messages.slice(-6).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setInput("");
    setPendingImage(null);
    setPendingAudio(null);
    setSending(true);

    try {
      const res = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: textToSend,
          subject,
          image: imageSnapshot
            ? { mimeType: imageSnapshot.mimeType, data: imageSnapshot.base64 }
            : null,
          audio: audioSnapshot
            ? { mimeType: audioSnapshot.mimeType, data: audioSnapshot.base64 }
            : null,
          history: historyForApi,
        }),
      });

      const json = await res.json();
      if (res.status !== 503) setConfigured(true);

      if (typeof json.usedToday === "number") setUsedToday(json.usedToday);
      if (typeof json.dailyLimit === "number") setDailyLimit(json.dailyLimit);

      if (!res.ok || !json.reply) {
        setError(json.error || "AI javob bera olmadi.");
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: "model",
          text: json.reply,
        },
      ]);
    } catch {
      setError("Internet aloqasini tekshiring va qaytadan urinib ko'ring.");
    } finally {
      setSending(false);
    }
  };

  const remaining = Math.max(0, dailyLimit - usedToday);

  if (loading) {
    return (
      <div className="nova-container py-16">
        <div className="h-64 animate-pulse rounded-3xl bg-nova-navy/10 dark:bg-white/10" />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="nova-airy-bg py-14 pb-28">
        <div className="nova-container max-w-2xl text-center">
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-8 shadow-academic-lg dark:border-white/12 dark:bg-[#101B32] sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-nova-blue/10 text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
              <Bot className="h-8 w-8" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold text-nova-navy dark:text-white">
              NOVA AI Ustoz
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-nova-navy/70 dark:text-white/70">
              Matn, masala rasmi yoki ovozli xabar yuboring — AI Ustoz faqat
              maktab va olimpiada fanlari bo&apos;yicha bosqichma-bosqich
              tushuntirib beradi. Foydalanish uchun NOVA akkauntingizga kiring.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
              >
                Kirish
              </Link>
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-6 py-3 text-sm font-bold text-nova-navy transition hover:border-nova-blue dark:border-white/15 dark:bg-white/10 dark:text-white"
              >
                A&apos;zo bo&apos;lish
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!isApproved) {
    return (
      <section className="nova-airy-bg py-14 pb-28">
        <div className="nova-container max-w-2xl text-center">
          <div className="rounded-3xl border border-amber-500/30 bg-white p-8 shadow-academic-lg dark:bg-[#101B32] sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <Lock className="h-8 w-8" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-extrabold text-nova-navy dark:text-white sm:text-3xl">
              Tasdiqlangan a&apos;zolar uchun
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-nova-navy/70 dark:text-white/70">
              NOVA AI Ustozdan faqat a&apos;zoligi tasdiqlangan maktab
              o&apos;quvchilari foydalana oladi. Arizangiz ko&apos;rib
              chiqilgach, kuniga 10 ta bepul savol limiti avtomatik ochiladi.
            </p>
            <div className="mt-6 flex justify-center">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
              >
                Kabinetga qaytish
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="nova-airy-bg py-6 pb-28 sm:py-10">
      <div className="nova-container max-w-4xl">
        {/* Top Header Card */}
        <div className="rounded-3xl border border-nova-navy/10 bg-white p-4 shadow-sm dark:border-white/12 dark:bg-[#101B32] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-xl font-extrabold text-nova-navy dark:text-white sm:text-2xl">
                    NOVA AI Ustoz
                  </h1>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="h-3 w-3" />
                    Faqat fanlar
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-nova-navy/65 dark:text-white/65">
                  Matn, masala rasmi yoki ovozli savol yuboring — bosqichma-bosqich
                  tushuntiradi.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div
                className={`rounded-2xl border px-3.5 py-2 text-right ${
                  remaining === 0
                    ? "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                    : "border-nova-blue/20 bg-nova-blue/5 text-nova-navy dark:border-nova-gold/25 dark:bg-nova-gold/10 dark:text-white"
                }`}
              >
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                  Bugungi limit
                </div>
                <div className="text-sm font-extrabold">
                  {quotaLoaded ? `${usedToday} / ${dailyLimit}` : "..."}
                </div>
              </div>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    setError(null);
                  }}
                  title="Suhbatni tozalash"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-nova-navy/10 bg-[#F5F6FA] text-nova-navy/70 transition hover:text-rose-600 dark:border-white/10 dark:bg-white/5 dark:text-white/70"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Subject Pills */}
          <div className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-1">
            {SUBJECTS.map((subj) => {
              const active = subject === subj;
              return (
                <button
                  key={subj}
                  type="button"
                  onClick={() => setSubject(subj)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-nova-blue text-white dark:bg-nova-gold dark:text-nova-navy"
                      : "bg-nova-navy/[0.05] text-nova-navy/75 hover:bg-nova-navy/[0.1] dark:bg-white/[0.06] dark:text-white/75"
                  }`}
                >
                  {subj}
                </button>
              );
            })}
          </div>
        </div>

        {/* Not Configured Banner */}
        {quotaLoaded && !configured && (
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs font-semibold text-amber-800 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              {isStaff
                ? "GEMINI_API_KEY hali Vercel'ga qo'shilmagan. Google AI Studio'dan bepul API kalit olib, Vercel → Settings → Environment Variables bo'limiga GEMINI_API_KEY sifatida qo'shing va Redeploy qiling."
                : "NOVA AI Ustoz hozir sozlanmoqda. Tez orada ishga tushadi!"}
            </div>
          </div>
        )}

        {/* Chat Window */}
        <div className="mt-4 flex min-h-[380px] flex-col rounded-3xl border border-nova-navy/10 bg-white shadow-sm dark:border-white/12 dark:bg-[#101B32]">
          <div className="flex-1 space-y-4 p-4 sm:p-6">
            {messages.length === 0 ? (
              <div className="py-6 text-center">
                <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-nova-blue/10 px-3 py-1 text-xs font-bold text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
                  <Sparkles className="h-3.5 w-3.5" />
                  Rasm + Ovoz + Matn
                </div>
                <h2 className="mt-3 font-display text-lg font-extrabold text-nova-navy dark:text-white">
                  Qaysi fandan yordam kerak?
                </h2>
                <p className="mx-auto mt-1 max-w-md text-xs text-nova-navy/65 dark:text-white/65">
                  Daftar yoki kitobdagi masalani rasmga olib yuklang, mikrofon
                  orqali ovozli savol bering yoki pastdagi namunalardan birini
                  tanlang.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2 text-left sm:grid-cols-2">
                  {QUICK_PROMPTS.map((qp) => (
                    <button
                      key={qp}
                      type="button"
                      disabled={sending || remaining === 0}
                      onClick={() => handleSend(qp)}
                      className="flex items-start gap-2.5 rounded-2xl border border-nova-navy/10 bg-[#F8F9FC] p-3 text-xs font-semibold text-nova-navy transition hover:border-nova-blue/40 hover:bg-nova-blue/[0.04] disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/90"
                    >
                      <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-nova-blue dark:text-nova-gold" />
                      <span>{qp}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm sm:max-w-[80%] ${
                      msg.role === "user"
                        ? "bg-nova-blue text-white dark:bg-nova-gold dark:text-nova-navy"
                        : "border border-nova-navy/10 bg-[#F7F8FC] text-nova-navy dark:border-white/10 dark:bg-white/[0.06] dark:text-white/95"
                    }`}
                  >
                    {msg.role === "model" && (
                      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-nova-blue dark:text-nova-gold">
                        <Bot className="h-3.5 w-3.5" />
                        NOVA AI Ustoz
                      </div>
                    )}
                    {msg.imagePreview && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={msg.imagePreview}
                        alt="Yuklangan masala rasmi"
                        className="mb-2 max-h-52 rounded-xl border border-white/20 object-contain"
                      />
                    )}
                    {msg.hasAudio && (
                      <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-black/15 px-2.5 py-1 text-[11px] font-bold">
                        <Volume2 className="h-3.5 w-3.5" />
                        Ovozli xabar ({formatTimer(msg.audioDurationSec || 1)})
                      </div>
                    )}
                    <div className="space-y-1 text-[13.5px]">
                      {renderFormattedText(msg.text)}
                    </div>
                  </div>
                </div>
              ))
            )}

            {sending && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-nova-navy/10 bg-[#F7F8FC] px-4 py-3 text-xs font-bold text-nova-navy dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                  <Loader2 className="h-4 w-4 animate-spin text-nova-blue dark:text-nova-gold" />
                  NOVA AI Ustoz o&apos;ylamoqda...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mx-4 mb-3 flex items-center justify-between gap-2 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
              <span className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </span>
              <button
                type="button"
                onClick={() => setError(null)}
                aria-label="Yopish"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Attachments Preview */}
          {(pendingImage || pendingAudio) && (
            <div className="flex flex-wrap items-center gap-2.5 border-t border-nova-navy/10 px-4 py-3 dark:border-white/10">
              {pendingImage && (
                <div className="relative inline-flex items-center gap-2 rounded-2xl border border-nova-navy/15 bg-[#F5F6FA] p-1.5 pr-7 dark:border-white/15 dark:bg-white/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pendingImage.previewUrl}
                    alt="Tanlangan rasm"
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <span className="text-[11px] font-bold text-nova-navy dark:text-white">
                    Rasm tayyor
                  </span>
                  <button
                    type="button"
                    onClick={() => setPendingImage(null)}
                    aria-label="Rasmni olib tashlash"
                    className="absolute right-1.5 top-1.5 rounded-full bg-nova-navy/10 p-1 text-nova-navy hover:bg-rose-500 hover:text-white dark:bg-white/15 dark:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}

              {pendingAudio && (
                <div className="relative inline-flex items-center gap-2 rounded-2xl border border-nova-blue/25 bg-nova-blue/5 px-3 py-2 pr-8 dark:border-nova-gold/25 dark:bg-nova-gold/10">
                  <Volume2 className="h-4 w-4 shrink-0 text-nova-blue dark:text-nova-gold" />
                  <audio
                    controls
                    src={pendingAudio.previewUrl}
                    className="h-7 max-w-[180px]"
                  />
                  <button
                    type="button"
                    onClick={() => setPendingAudio(null)}
                    aria-label="Audioni olib tashlash"
                    className="absolute right-1.5 top-1.5 rounded-full bg-nova-navy/10 p-1 text-nova-navy hover:bg-rose-500 hover:text-white dark:bg-white/15 dark:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Composer Bar */}
          <div className="border-t border-nova-navy/10 p-3 dark:border-white/10 sm:p-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImagePick}
              className="hidden"
            />

            {recording && (
              <div className="mb-2.5 flex items-center justify-between rounded-2xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-bold text-rose-700 dark:text-rose-300">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-500" />
                  Ovoz yozilmoqda... {formatTimer(recordSeconds)} / 01:00
                </span>
                <button
                  type="button"
                  onClick={stopRecording}
                  className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-3 py-1 text-[11px] font-bold text-white"
                >
                  <Square className="h-3 w-3 fill-current" />
                  To&apos;xtatish
                </button>
              </div>
            )}

            <div className="flex items-end gap-2">
              <button
                type="button"
                disabled={sending || recording || remaining === 0}
                onClick={() => fileInputRef.current?.click()}
                title="Masala rasmini yuklash"
                aria-label="Masala rasmini yuklash"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-nova-navy/12 bg-[#F5F6FA] text-nova-navy transition hover:border-nova-blue hover:text-nova-blue disabled:opacity-40 dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                <Camera className="h-5 w-5" />
              </button>

              <button
                type="button"
                disabled={sending || remaining === 0}
                onClick={recording ? stopRecording : startRecording}
                title={recording ? "Yozishni to'xtatish" : "Ovozli savol yozish"}
                aria-label={recording ? "Yozishni to'xtatish" : "Ovozli savol yozish"}
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition disabled:opacity-40 ${
                  recording
                    ? "border-rose-500 bg-rose-600 text-white"
                    : "border-nova-navy/12 bg-[#F5F6FA] text-nova-navy hover:border-nova-blue hover:text-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
                }`}
              >
                {recording ? (
                  <Square className="h-4 w-4 fill-current" />
                ) : (
                  <Mic className="h-5 w-5" />
                )}
              </button>

              <textarea
                rows={1}
                value={input}
                disabled={sending || remaining === 0}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={
                  remaining === 0
                    ? "Bugungi limit tugadi (ertaga 00:00 da yangilanadi)"
                    : "Fan bo'yicha savol yozing..."
                }
                className="max-h-28 min-h-[44px] flex-1 resize-none rounded-2xl border border-nova-navy/12 bg-[#F8F9FC] px-3.5 py-2.5 text-sm text-nova-navy placeholder:text-nova-navy/45 focus:border-nova-blue focus:outline-none disabled:opacity-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40"
              />

              <button
                type="button"
                disabled={
                  sending ||
                  recording ||
                  remaining === 0 ||
                  (!input.trim() && !pendingImage && !pendingAudio)
                }
                onClick={() => handleSend()}
                aria-label="Yuborish"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-nova-blue text-white shadow-sm transition hover:bg-nova-navy disabled:opacity-40 dark:bg-nova-gold dark:text-nova-navy"
              >
                {sending ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </button>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-nova-navy/55 dark:text-white/55">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                Faqat maktab va olimpiada fanlari bo&apos;yicha ishlaydi
              </span>
              <span>Onlayn imtihon paytida AI Ustozdan foydalanish taqiqlanadi</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
