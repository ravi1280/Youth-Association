'use client';

import Link from 'next/link';
import { ArrowRight, Award, Eye, Target } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { EXECUTIVE_COMMITTEE, IMPACT_STATS } from '../data/associationData';

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-700">
            {t.about.badge}
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            {t.about.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t.about.subtitle}
          </p>
        </div>

        {/* Vision, Mission, Values */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-7">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Eye className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
              {t.about.visionTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t.about.visionBody}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-7">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Target className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
              {t.about.missionTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t.about.missionBody}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-7">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Award className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
              {t.about.valuesTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t.about.valuesBody}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 gap-6 rounded-3xl bg-slate-900 p-8 text-white md:grid-cols-4">
          {IMPACT_STATS.map((s) => (
            <div key={s.label.en} className="text-center">
              <p className="font-display text-3xl font-extrabold">{s.value}</p>
              <p className="mt-1 text-xs font-medium text-slate-300">{s.label[lang]}</p>
            </div>
          ))}
        </div>

        {/* Executive Committee */}
        <div className="mt-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold text-slate-900">
                {t.about.committeeTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{t.about.committeeSubtitle}</p>
            </div>
            <Link
              href="/join"
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              {t.about.joinTeam}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXECUTIVE_COMMITTEE.map((leader) => (
              <div
                key={leader.name.en}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full font-display text-sm font-bold ${leader.color}`}
                >
                  {leader.initials}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {leader.name[lang]}
                </h3>
                <p className="text-xs font-semibold text-blue-600">{leader.role[lang]}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {leader.bio[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
