"use client";

import React, { useState, useEffect, useCallback } from "react";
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
  const [searching, setSearching] = useState(false);
  const [checked, setChecked] = useState(false);
  const [result, setResult] = useState<CertificateItem | null>(null);

  const runVerify = useCallback(
    async (targetCode: string) => {
      if (!targetCode.trim()) return;
      setSearching(true);
      const found = await verifyCertificate(targetCode);
      setResult(found);
      setChecked(true);
      setSearching(false);
    },
    [verifyCertificate]
  );

  useEffect(() => {
    if (initialCode) {
      runVerify(initialCode);
    }
  }, [initialCode, runVerify]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runVerify(code);
  };

  return (
    <section className="nova-airy-bg py-12 pb-24 sm:py-16">
      <div className="nova-container max-w-3xl space-y-8">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-nova-blue/15 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-nova-blue shadow-sm dark:border-nova-gold/30 dark:bg-white/10 dark:text-nova-gold">
            <ShieldCheck className="h-3.5 w-3.5 text-nova-gold" />
            Official Credential Verification
          </span>
          <h1 className="font-display text-3xl font-extrabold text-nova-navy dark:text-white sm:text-5xl">
            Verify a NOVA Certificate
          </h1>
          <p className="mx-auto max-w-xl text-sm text-nova-navy/70 dark:text-white/70 sm:text-base">
            Enter the unique verification code printed on any NOVA Science &amp;
            Olympiad Society certificate to confirm authenticity.
          </p>
        </div>

        {/* Search Box */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 rounded-3xl border border-nova-navy/10 bg-white p-4 shadow-academic dark:border-white/12 dark:bg-[#101B32] sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-nova-navy/40 dark:text-white/40" />
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="e.g., NOVA-2026-A7K9P2"
              className="w-full rounded-2xl border border-nova-navy/12 bg-[#F5F6FA] py-3 pl-11 pr-4 font-mono text-sm font-semibold uppercase tracking-wider text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>
          <button
            type="submit"
            disabled={searching}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-nova-blue px-6 py-3 text-sm font-bold text-white transition hover:bg-nova-navy disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
          >
            {searching ? "Verifying..." : "Verify Code"}
          </button>
        </form>

        {/* Result Card */}
        {checked &&
          (result ? (
            <div className="rounded-3xl border border-emerald-500/35 bg-white p-7 shadow-academic-lg dark:bg-[#101B32] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Authentic NOVA Certificate
                </div>
                <span className="font-mono text-xs font-bold text-nova-navy/60 dark:text-white/60">
                  {result.verificationCode}
                </span>
              </div>

              <div className="mt-6 flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-nova-gold/20 text-nova-gold-deep dark:text-nova-gold">
                  <Award className="h-7 w-7" />
                </div>
                <div>
                  <Badge variant="gold">{result.category}</Badge>
                  <h2 className="mt-2 font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                    {result.title}
                  </h2>
                  <p className="mt-1 text-sm text-nova-navy/75 dark:text-white/75">
                    Awarded to <strong>{result.recipientName}</strong>
                  </p>
                  <p className="mt-1 text-xs text-nova-navy/55 dark:text-white/55">
                    Issued on {result.issuedDate}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-nova-navy/10 pt-5 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => downloadNovaCertificatePdf(result)}
                  className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-5 py-2.5 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
                >
                  <Download className="h-4 w-4" />
                  Download Official NOVA PDF
                </button>
                {result.fileUrl && (
                  <a
                    href={result.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-nova-navy/15 px-5 py-2.5 text-xs font-bold text-nova-navy transition hover:border-nova-blue dark:border-white/15 dark:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Attached PDF
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-red-300/60 bg-white p-7 text-center shadow-academic dark:border-red-500/30 dark:bg-[#101B32]">
              <ShieldAlert className="mx-auto h-10 w-10 text-red-500" />
              <h2 className="mt-3 font-display text-xl font-bold text-nova-navy dark:text-white">
                Certificate Not Found
              </h2>
              <p className="mt-1 text-sm text-nova-navy/65 dark:text-white/65">
                No verified NOVA certificate matched{" "}
                <code className="font-mono font-bold">{code}</code>. Double-check
                the code and try again.
              </p>
            </div>
          ))}
      </div>
    </section>
  );
}
