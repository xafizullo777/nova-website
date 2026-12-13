"use client";

import React, { useEffect, useRef, useState } from "react";
import { Lock, RefreshCw, Send, Trash2 } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { ROLE_LABELS } from "@/lib/auth/roles";

export function AdminStaffChatTab() {
  const {
    user,
    staffMessages,
    sendStaffMessage,
    deleteStaffMessage,
    refreshStaffMessages,
  } = useAuth();

  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Auto-refresh every 8 seconds while chat tab is open
  useEffect(() => {
    refreshStaffMessages();
    const timer = setInterval(() => {
      refreshStaffMessages();
    }, 8000);
    return () => clearInterval(timer);
  }, [refreshStaffMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [staffMessages.length]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || sending) return;
    setErrorMsg(null);
    setSending(true);
    const res = await sendStaffMessage(text);
    setSending(false);
    if (!res.ok) {
      setErrorMsg(res.error || "Xabar yuborilmadi.");
      return;
    }
    setText("");
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-nova-navy/10 bg-white shadow-sm dark:border-white/10 dark:bg-[#101B32]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-nova-navy/10 px-5 py-3.5 dark:border-white/10">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-nova-blue dark:text-nova-gold" />
          <div>
            <h2 className="font-display text-sm font-extrabold text-nova-navy dark:text-white">
              NOVA Jamoa Chati (Maxfiy)
            </h2>
            <p className="text-[11px] text-nova-navy/60 dark:text-white/60">
              Faqat Bosh Admin, Olimpiada mas&apos;ullari, Mentorlar va
              Koordinatorlar ko&apos;ra oladi
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={async () => {
            setRefreshing(true);
            await refreshStaffMessages();
            setRefreshing(false);
          }}
          className="inline-flex items-center gap-1 rounded-xl border border-nova-navy/15 px-3 py-1.5 text-xs font-bold text-nova-navy hover:bg-nova-navy/[0.04] dark:border-white/15 dark:text-white"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
          />
          Yangilash
        </button>
      </div>

      {/* Messages Area */}
      <div className="h-[420px] space-y-3 overflow-y-auto bg-nova-navy/[0.02] p-4 dark:bg-[#0B1325]/60">
        {staffMessages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center text-xs text-nova-navy/55 dark:text-white/55">
            <Lock className="mb-2 h-7 w-7 opacity-40" />
            Hali xabarlar yo&apos;q. Jamoa bilan rejalarni shu yerda muhokama
            qiling!
          </div>
        ) : (
          staffMessages.map((msg) => {
            const isMine = msg.senderId === user?.id;
            const canDelete = isMine || user?.role === "admin";

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-sm sm:max-w-[70%] ${
                    isMine
                      ? "rounded-br-md bg-nova-blue text-white dark:bg-nova-gold dark:text-nova-navy"
                      : "rounded-bl-md border border-nova-navy/10 bg-white text-nova-navy dark:border-white/10 dark:bg-[#14233F] dark:text-white"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold opacity-80">
                    <span>
                      {msg.senderName} · {ROLE_LABELS[msg.senderRole]}
                      {msg.senderTitle ? ` (${msg.senderTitle})` : ""}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span>{msg.createdAt}</span>
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => deleteStaffMessage(msg.id)}
                          aria-label="Xabarni o'chirish"
                          className="opacity-70 hover:opacity-100"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed">
                    {msg.body}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSend}
        className="border-t border-nova-navy/10 p-3 dark:border-white/10"
      >
        {errorMsg && (
          <p className="mb-2 text-xs font-bold text-rose-600 dark:text-rose-400">
            {errorMsg}
          </p>
        )}
        <div className="flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Jamoaga xabar yozing..."
            className="w-full rounded-2xl border border-nova-navy/15 bg-nova-navy/[0.02] px-4 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
          />
          <button
            type="submit"
            disabled={sending || !text.trim()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl bg-nova-blue px-4 py-2.5 text-xs font-bold text-white hover:bg-nova-blue/90 disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
          >
            <Send className="h-4 w-4" />
            Yuborish
          </button>
        </div>
      </form>
    </div>
  );
}
