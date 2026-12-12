"use client";

import React, { useState } from "react";
import { CheckCircle2, ShieldCheck, Users, Compass } from "lucide-react";
import { TEAM_DEPARTMENTS } from "@/data/team";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export function TeamClient() {
  const [joinModalOpen, setJoinModalOpen] = useState(false);

  return (
    <div className="py-12 sm:py-16">
      <div className="nova-container space-y-10">
        <SectionHeader
          eyebrow="NOVA Jamoasi"
          title="Tashkiliy Tuzilma va Akademik Yo‘nalishlar"
          description="NOVA jamoasi fan koordinatorlari, tadqiqot mentorlari va texnologiya mutaxassislaridan tashkil topadi. Rasmiy tarkib tasdiqlangach, har bir a'zoning profili ushbu sahifada e'lon qilinadi."
          action={
            <Button
              variant="gold"
              size="md"
              onClick={() => setJoinModalOpen(true)}
            >
              <Users className="h-4 w-4" />
              Jamoaga qo‘shilish tartibi
            </Button>
          }
        />

        <SampleNotice message="Soxta shaxslar va tasdiqlanmagan raqamlarni ko‘rsatmaslik tamoyiliga ko‘ra, ushbu bosqichda NOVA jamoasining haqiqiy tashkiliy tuzilmasi va mas'uliyat yo‘nalishlari taqdim etilgan." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TEAM_DEPARTMENTS.map((dept, index) => (
            <article key={dept.id} className="nova-card p-6 sm:p-7 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-nova-navy text-nova-gold font-mono text-sm font-bold">
                  0{index + 1}
                </div>
                <Badge variant="sample">{dept.statusLabel}</Badge>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-nova-blue dark:text-nova-gold">
                  {dept.roleTitle}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-nova-navy dark:text-nova-white">
                  {dept.name}
                </h2>
                <p className="mt-2.5 text-sm text-nova-navy/75 dark:text-nova-white/75 leading-relaxed">
                  {dept.focus}
                </p>
              </div>

              <div className="border-t border-nova-navy/8 dark:border-white/10 pt-4 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-nova-navy/60 dark:text-nova-white/60">
                  Asosiy vazifalar
                </p>
                <ul className="space-y-2">
                  {dept.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-nova-navy/80 dark:text-nova-white/80"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-nova-blue dark:text-nova-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Governance Principle */}
        <div className="nova-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-nova-blue dark:text-nova-gold">
              <ShieldCheck className="h-4 w-4" />
              <span>Akademik halollik va shaffoflik</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-nova-navy dark:text-nova-white">
              O‘qituvchilar, mentorlar va faol o‘quvchilar hamkorligi
            </h3>
            <p className="text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
              NOVA platformasi maktab ichidagi va maktablararo akademik muhitni
              kuchaytirishga qaratilgan. Jamoa tarkibi ochiq mezonlar asosida
              shakllantiriladi.
            </p>
          </div>
          <Button href="/about" variant="primary" size="md" className="shrink-0">
            <Compass className="h-4 w-4" />
            Biz haqimizda
          </Button>
        </div>
      </div>

      <Modal
        isOpen={joinModalOpen}
        onClose={() => setJoinModalOpen(false)}
        title="NOVA jamoasiga qo‘shilish tartibi"
        subtitle="Koordinator, mentor yoki texnik hamkor sifatida ishtirok etish"
      >
        <div className="space-y-4 text-sm text-nova-navy/80 dark:text-nova-white/80 leading-relaxed">
          <p>
            NOVA jamoasi quyidagi yo‘nalishlarda tashabbuskor ustozlar va yuqori
            sinf o‘quvchilarini jalb etishni rejalashtiradi:
          </p>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-nova-blue dark:text-nova-gold" />
              <span>Fan bo‘yicha masala tuzish va seminar o‘tkazish koordinatorlari</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-nova-blue dark:text-nova-gold" />
              <span>Ilmiy loyihalar va maqolalar uchun ustoz-mentorlar</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-nova-blue dark:text-nova-gold" />
              <span>Frontend, backend va AI loyihalarini rivojlantiruvchi texnik jamoa</span>
            </li>
          </ul>
          <p className="rounded-xl bg-nova-gold/12 border border-nova-gold/30 p-3.5 text-xs">
            Onlayn ariza topshirish shakli keyingi bosqichda backend tizimi
            ulangach ishga tushiriladi.
          </p>
          <div className="flex justify-end pt-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => setJoinModalOpen(false)}
            >
              Tushunarli
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
