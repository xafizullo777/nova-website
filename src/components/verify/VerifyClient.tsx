"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Award,
  CheckCircle2,
  Download,
  ExternalLink,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { useAuth, type CertificateItem } from "@/lib/auth/AuthProvider";
import { downloadNovaCertificatePdf } from "@/lib/certificates/generateCertificatePdf";
import { Badge } from "@/components/ui/Badge";

export function VerifyClient() {
  const searchParams = useSearchParams();
  const { verifyCertificate } = useAuth();

  const initialCode = searchParams.get("code") || "";
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<CertificateItem | null>(null);
  const [searched, setSearched] = useState(false);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (!initialCode) return;
    let active = true;
    setChecking(true);
    verifyCertificate(initialCode).then((found) => {
      if (!active) return;
      setResult(found);
      setSearched(true);
      setChecking(false);
    });
    return () => {
      active = false;
    };
  }, [initialCode, verifyCertificate]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setChecking(true);
    const found = await verifyCertificate(code);
    setResult(found);
    setSearched(true);
    setChecking(false);
  };

  return (
    <section className="nova-airy-bg py-10 pb-24 sm:py-16">
      <div className="nova-container max-w-2xl space-y-6">
        <div className="relative overflow-hidden rounded-3xl bg-[#0B1324] p-6 text-white shadow-academic-lg sm:p-8">
          <Image
            src="/images/auth-star.webp"
            alt="NOVA Sertifikat foni"
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover object-right opacity-85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1324]/95 via-[#0B1324]/75 to-[#0B1324]/30"
          />
          <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-nova-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nova-navy">
            <ShieldCheck className="h-3.5 w-3.5" />
            Rasmiy tekshiruv
          </span>
          <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Sertifikatni tekshirish
          </h1>
          <p className="mt-1.5 text-xs text-white/75 sm:text-sm">
            Sertifikatda yozilgan unikal kodni (masalan,{" "}
            <span className="font-mono text-nova-gold">NOVA-2026-XXXXXX</span>)
            kiriting va uning haqiqiyligini tekshiring.
          </p>

          <form
            onSubmit={handleVerify}
            className="mt-5 flex flex-col gap-2.5 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="NOVA-2026-XXXXXX"
                className="w-full rounded-full border border-white/15 bg-white/10 py-3 pl-10 pr-4 font-mono text-sm text-white placeholder:text-white/45 outline-none focus:border-nova-gold"
              />
            </div>
            <button
              type="submit"
              disabled={checking}
              className="rounded-full bg-nova-gold px-6 py-3 text-sm font-bold text-nova-navy transition hover:bg-nova-gold-soft disabled:opacity-60"
            >
              {checking ? "Tekshirilmoqda..." : "Tekshirish"}
            </button>
          </form>
          </div>
        </div>

        {searched && !checking && (
          <>
            {result ? (
              <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-academic dark:border-emerald-500/30 dark:bg-[#101B32] sm:p-8">
                <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6 shrink-0" />
                  <span className="font-display text-lg font-extrabold">
                    Haqiqiy NOVA sertifikati tasdiqlandi
                  </span>
                </div>

                <div className="mt-5 space-y-3 rounded-2xl border border-nova-navy/[0.08] bg-[#F5F6FA] p-5 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="gold">{result.category}</Badge>
                    <span className="font-mono text-xs text-nova-navy/60 dark:text-white/60">
                      {result.issuedDate}
                    </span>
                  </div>

                  <h2 className="font-display text-xl font-extrabold text-nova-navy dark:text-white">
                    {result.title}
                  </h2>

                  <p className="text-sm text-nova-navy/75 dark:text-white/75">
                    Kimga berilgan: <strong>{result.recipientName}</strong>
                  </p>

                  <p className="font-mono text-xs font-bold text-nova-blue dark:text-nova-gold">
                    Kod: {result.verificationCode}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => downloadNovaCertificatePdf(result)}
                    className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-5 py-2.5 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
                  >
                    <Download className="h-4 w-4" />
                    Rasmiy NOVA PDF yuklab olish
                  </button>

                  {result.fileUrl && (
                    <a
                      href={result.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Yuklangan PDF&apos;ni ochish
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-red-200 bg-white p-6 text-center shadow-academic dark:border-red-500/30 dark:bg-[#101B32] sm:p-8">
                <ShieldAlert className="mx-auto h-9 w-9 text-red-500" />
                <h2 className="mt-3 font-display text-lg font-extrabold text-nova-navy dark:text-white">
                  Sertifikat topilmadi
                </h2>
                <p className="mt-1 text-xs text-nova-navy/65 dark:text-white/65">
                  Kiritilgan kod bazada mavjud emas. Harflar va chiziqchalarni
                  qayta tekshirib ko&apos;ring.
                </p>
              </div>
            )}
          </>
        )}

        {!searched && (
          <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 text-center shadow-academic dark:border-white/10 dark:bg-[#101B32]">
            <Award className="mx-auto h-8 w-8 text-nova-gold" />
            <p className="mt-2 text-xs text-nova-navy/65 dark:text-white/65">
              Har bir NOVA sertifikati bazada unikal kod bilan ro&apos;yxatga
              olinadi.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
