'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Quote,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import EventCard from '../components/EventCard';
import { useLanguage } from '../context/LanguageContext';
import {
  CORE_PILLARS,
  EVENTS,
  EXECUTIVE_COMMITTEE,
  IMPACT_STATS,
  TESTIMONIALS,
} from '../data/associationData';

const PILLAR_ICONS = {
  leadership: Compass,
  service: HeartHandshake,
  sports: Trophy,
  network: Users,
};

export default function HomePage() {
  const { lang, t } = useLanguage();
  const upcomingEvents = EVENTS.filter((e) => e.status === 'Upcoming').slice(0, 3);

  return (
    <div className="bg-white">
      {/* Hero Section — Modeled after the clean reference layout */}
      <section className="relative overflow-hidden bg-white pt-8 sm:pt-12 lg:pt-14">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
              {t.home.heroLine1}
              <br />
              {t.home.heroLine2}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.home.heroSubtitle}
            </p>

            {/* Dual Pill CTAs matching reference */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/join"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 hover:-translate-y-0.5"
              >
                {t.home.joinFree}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/events"
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-slate-300 hover:bg-slate-50"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                {t.home.exploreCommunities}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom-anchored 3D Group Illustration — Tightly framed above the fold */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative z-0 mx-auto -mt-14 max-w-5xl px-4 sm:-mt-28 sm:px-6 lg:-mt-40"
        >
          <img
            src="/hero-group.jpg"
            alt="Youth Association community members smiling together"
            className="mx-auto w-full object-contain mix-blend-multiply select-none"
          />
        </motion.div>
      </section>

      {/* Impact Stats Strip */}
      <section className="border-y border-slate-100 bg-slate-50/60">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label.en} className="text-center">
                <p className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  {stat.label[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section id="pillars" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-700">
            {t.home.pillarsBadge}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.home.pillarsTitle}
          </h2>
          <p className="mt-3 text-base text-slate-600">{t.home.pillarsSubtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || Users;
            return (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${pillar.accent}`}
                    >
                      {pillar.tag[lang]}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Upcoming Events */}
      <section id="initiatives" className="bg-slate-50/70 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-slate-700 border border-slate-200">
                {t.home.calendarBadge}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900">
                {t.home.eventsTitle}
              </h2>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
            >
              {t.home.viewAllEvents}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Voices */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-700">
              {t.home.storiesBadge}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900">
              {t.home.storiesTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600">{t.home.storiesSubtitle}</p>

            <div className="mt-8 space-y-5">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.author.en}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5"
                >
                  <Quote className="h-5 w-5 text-slate-400" />
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    &ldquo;{item.quote[lang]}&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-semibold text-slate-900">
                    {item.author[lang]}{' '}
                    <span className="font-normal text-slate-500">
                      · {item.role[lang]}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {EXECUTIVE_COMMITTEE.map((leader) => (
              <div
                key={leader.name.en}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full font-display text-sm font-bold ${leader.color}`}
                >
                  {leader.initials}
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                  {leader.name[lang]}
                </h3>
                <p className="text-xs font-semibold text-slate-500">{leader.role[lang]}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {leader.bio[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 px-6 py-14 text-center text-white sm:px-12">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {t.home.ctaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            {t.home.ctaSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/join"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-all hover:bg-slate-100"
            >
              {t.home.becomeMember}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              {t.home.learnMore}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
