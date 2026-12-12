import React from "react";
import { Compass, ArrowLeft, Trophy } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="nova-container flex flex-col items-center text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-nova-navy text-nova-gold shadow-academic mb-6">
          <Compass className="h-8 w-8" />
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.26em] text-nova-blue dark:text-nova-gold">
          Xatolik 404
        </p>

        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-bold text-nova-navy dark:text-nova-white">
          Sahifa topilmadi
        </h1>

        <p className="mt-4 max-w-lg text-sm sm:text-base text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
          Siz qidirayotgan manzil ko‘chirilgan yoki mavjud emas. NOVA platformasining
          bosh sahifasiga qaytishingiz yoki olimpiadalar bo‘limini ko‘rishingiz mumkin.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="primary" size="lg">
            <ArrowLeft className="h-4 w-4" />
            Bosh sahifaga qaytish
          </Button>
          <Button href="/olympiads" variant="outline" size="lg">
            <Trophy className="h-4 w-4" />
            Olimpiadalar bo‘limi
          </Button>
        </div>
      </div>
    </section>
  );
}
