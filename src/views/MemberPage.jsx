'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  LayoutDashboard,
  Megaphone,
  User,
} from 'lucide-react';
import EventCard from '../components/EventCard';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { EVENTS } from '../data/associationData';
import { INITIAL_ANNOUNCEMENTS } from '../data/presidentData';

const DUES_HISTORY = [
  { id: 'DUE-11', month: 'Nov 2026', amount: 'LKR 1,000', date: '2026-11-05' },
  { id: 'DUE-10', month: 'Oct 2026', amount: 'LKR 1,000', date: '2026-10-04' },
  { id: 'DUE-09', month: 'Sep 2026', amount: 'LKR 1,000', date: '2026-09-06' },
  { id: 'DUE-08', month: 'Aug 2026', amount: 'LKR 1,000', date: '2026-08-03' },
];

export default function MemberPage() {
  const { user } = useAuth();
  const { lang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  const [rsvpedIds, setRsvpedIds] = useState(['evt-1']);
  const [profile, setProfile] = useState({
    name: user?.name || 'Tharindu Wickramasinghe',
    email: user?.email || 'member@youth-association.org',
    phone: '+94 77 554 3311',
  });
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'member') {
      router.replace('/login');
    }
  }, [user, router]);

  if (!user || user.role !== 'member') {
    return null;
  }

  const upcomingEvents = EVENTS.filter((e) => e.status === 'Upcoming');

  const handleRsvp = (id) => {
    setRsvpedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const subTabs = [
    { to: '/member', label: t.member.tabs.overview, icon: LayoutDashboard, end: true },
    { to: '/member/events', label: t.member.tabs.events, icon: Calendar },
    { to: '/member/dues', label: t.member.tabs.dues, icon: User },
  ];

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4.5rem)] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
            <User className="h-3.5 w-3.5" />
            {t.member.badge} · {profile.name}
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900">
            {t.member.welcome}, {profile.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.member.subtitle}</p>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="mt-7 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {subTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.end
              ? pathname === tab.to
              : pathname?.startsWith(tab.to);
            return (
              <Link
                key={tab.to}
                href={tab.to}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </Link>
            );
          })}
        </div>

        {/* Nested Views */}
        <div className="mt-7">
          {pathname === '/member/events' ? (
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {t.member.eventsTitle}
              </h2>
              <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {upcomingEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onRsvp={handleRsvp}
                    isRsvped={rsvpedIds.includes(event.id)}
                  />
                ))}
              </div>
            </div>
          ) : pathname === '/member/dues' ? (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.member.duesHistoryTitle}
                </h2>
                <div className="mt-4 divide-y divide-slate-100">
                  {DUES_HISTORY.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-3.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {item.month}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.date} · {item.amount}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t.member.paidBadge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleSaveProfile}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.member.profileTitle}
                </h2>
                <div className="mt-4 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {t.member.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={profile.name}
                      onChange={(e) =>
                        setProfile((p) => ({ ...p, name: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {t.member.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={profile.email}
                      onChange={(e) =>
                        setProfile((p) => ({ ...p, email: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {t.member.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) =>
                        setProfile((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                    />
                  </div>
                </div>

                {profileSaved && (
                  <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-800">
                    {t.member.profileSaved}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  {t.member.saveProfile}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-7">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.member.kpis.memberId}</span>
                    <BadgeCheck className="h-4 w-4 text-slate-900" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                    YA-045
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.member.kpis.rsvps}</span>
                    <Calendar className="h-4 w-4 text-blue-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-blue-600">
                    {rsvpedIds.length}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.member.kpis.duesStatus}</span>
                    <CreditCard className="h-4 w-4 text-emerald-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-emerald-600">
                    {t.member.paidBadge}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.member.kpis.hours}</span>
                    <Clock className="h-4 w-4 text-amber-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                    18 hrs
                  </p>
                </div>
              </div>

              {/* Announcements */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2">
                  <Megaphone className="h-4 w-4 text-slate-900" />
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {t.member.announcementsTitle}
                  </h2>
                </div>

                <div className="mt-4 space-y-4">
                  {INITIAL_ANNOUNCEMENTS.map((ann) => (
                    <div
                      key={ann.id}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <p className="text-[11px] font-semibold text-slate-400">
                        {ann.date}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">
                        {ann.title[lang]}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {ann.body[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

