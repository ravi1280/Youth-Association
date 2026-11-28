'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Calendar,
  Check,
  Crown,
  FileCheck2,
  LayoutDashboard,
  Megaphone,
  Plus,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { EVENTS } from '../data/associationData';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_APPLICATIONS,
  INITIAL_PROPOSALS,
} from '../data/presidentData';

export default function PresidentPage() {
  const { user } = useAuth();
  const { lang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [events, setEvents] = useState(EVENTS);
  const [proposals, setProposals] = useState(INITIAL_PROPOSALS);
  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);

  const [showNoticeForm, setShowNoticeForm] = useState(false);
  const [newNotice, setNewNotice] = useState({ title: '', body: '' });

  const [showEventForm, setShowEventForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    category: 'Leadership',
    date: '',
    location: '',
  });

  const stats = useMemo(
    () => ({
      activeMembers: 450 + applications.filter((a) => a.status === 'approved').length,
      pendingApps: applications.filter((a) => a.status === 'pending').length,
      upcomingEvents: events.filter((e) => e.status === 'Upcoming').length,
      openProposals: proposals.filter((p) => p.status === 'pending').length,
    }),
    [applications, events, proposals]
  );

  useEffect(() => {
    if (!user || user.role !== 'president') {
      router.replace('/login');
    }
  }, [user, router]);

  if (!user || user.role !== 'president') {
    return null;
  }

  const handleAppAction = (id, status) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app))
    );
  };

  const handleProposalAction = (id, status) => {
    setProposals((prev) =>
      prev.map((prop) => (prop.id === id ? { ...prop, status } : prop))
    );
  };

  const handlePublishNotice = (e) => {
    e.preventDefault();
    if (!newNotice.title.trim() || !newNotice.body.trim()) return;
    const item = {
      id: `ANN-${announcements.length + 10}`,
      date: new Date().toISOString().slice(0, 10),
      title: { en: newNotice.title.trim(), si: newNotice.title.trim() },
      body: { en: newNotice.body.trim(), si: newNotice.body.trim() },
    };
    setAnnouncements((prev) => [item, ...prev]);
    setNewNotice({ title: '', body: '' });
    setShowNoticeForm(false);
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (!newEvent.title.trim() || !newEvent.date.trim()) return;
    const created = {
      id: `evt-${events.length + 10}`,
      title: { en: newEvent.title.trim(), si: newEvent.title.trim() },
      category: newEvent.category,
      categoryLabel: {
        en: newEvent.category,
        si: t.events.categories[newEvent.category] || newEvent.category,
      },
      date: newEvent.date,
      time: '10:00 AM',
      location: {
        en: newEvent.location.trim() || 'YA Community Center',
        si: newEvent.location.trim() || 'YA ප්‍රජා මධ්‍යස්ථානය',
      },
      spots: { en: 'Open for registration', si: 'ලියාපදිංචිය විවෘතයි' },
      status: 'Upcoming',
      summary: {
        en: 'Newly approved executive initiative.',
        si: 'සභාපතිවරයා විසින් අනුමත කළ නව වැඩසටහන.',
      },
    };
    setEvents((prev) => [created, ...prev]);
    setNewEvent({ title: '', category: 'Leadership', date: '', location: '' });
    setShowEventForm(false);
  };

  const subTabs = [
    { to: '/president', label: t.president.tabs.overview, icon: LayoutDashboard, end: true },
    { to: '/president/members', label: t.president.tabs.members, icon: UserCheck },
    { to: '/president/events', label: t.president.tabs.events, icon: Calendar },
    { to: '/president/announcements', label: t.president.tabs.announcements, icon: Megaphone },
  ];

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4.5rem)] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
              <Crown className="h-3.5 w-3.5" />
              {t.president.badge} · {user.name}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              {t.president.welcome}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{t.president.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowNoticeForm((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-slate-800"
          >
            <Megaphone className="h-4 w-4" />
            {t.president.publishNotice}
          </button>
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

        {/* Publish Announcement Inline Form */}
        {showNoticeForm && (
          <form
            onSubmit={handlePublishNotice}
            className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {t.president.noticeForm.title}
                </label>
                <input
                  type="text"
                  required
                  value={newNotice.title}
                  onChange={(e) =>
                    setNewNotice((p) => ({ ...p, title: e.target.value }))
                  }
                  placeholder={t.president.noticeForm.titlePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {t.president.noticeForm.body}
                </label>
                <textarea
                  rows={2}
                  required
                  value={newNotice.body}
                  onChange={(e) =>
                    setNewNotice((p) => ({ ...p, body: e.target.value }))
                  }
                  placeholder={t.president.noticeForm.bodyPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowNoticeForm(false)}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                {t.president.noticeForm.cancel}
              </button>
              <button
                type="submit"
                className="rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                {t.president.noticeForm.save}
              </button>
            </div>
          </form>
        )}

        {/* Nested Views */}
        <div className="mt-7">
          {pathname === '/president/members' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {t.president.appsTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-500">{t.president.appsSubtitle}</p>

              <div className="mt-5 divide-y divide-slate-100">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {app.name[lang]} ({app.age})
                      </p>
                      <p className="text-xs text-slate-500">
                        {app.id} · {app.interest[lang]} · {app.email} · {app.appliedDate}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {app.status === 'pending' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleAppAction(app.id, 'approved')}
                            className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                          >
                            <Check className="h-3.5 w-3.5" />
                            {t.president.approve}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAppAction(app.id, 'declined')}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                          >
                            <X className="h-3.5 w-3.5" />
                            {t.president.decline}
                          </button>
                        </>
                      ) : (
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            app.status === 'approved'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {app.status === 'approved'
                            ? t.president.approved
                            : t.president.declined}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : pathname === '/president/events' ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.president.eventsTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowEventForm((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {t.president.addEvent}
                </button>
              </div>

              {showEventForm && (
                <form
                  onSubmit={handleCreateEvent}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="grid gap-4 sm:grid-cols-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700">
                        {t.president.eventForm.title}
                      </label>
                      <input
                        type="text"
                        required
                        value={newEvent.title}
                        onChange={(e) =>
                          setNewEvent((p) => ({ ...p, title: e.target.value }))
                        }
                        placeholder={t.president.eventForm.titlePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t.president.eventForm.category}
                      </label>
                      <select
                        value={newEvent.category}
                        onChange={(e) =>
                          setNewEvent((p) => ({ ...p, category: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                      >
                        <option value="Leadership">{t.events.categories.Leadership}</option>
                        <option value="Service">{t.events.categories.Service}</option>
                        <option value="Sports">{t.events.categories.Sports}</option>
                        <option value="Community">{t.events.categories.Community}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t.president.eventForm.date}
                      </label>
                      <input
                        type="text"
                        required
                        value={newEvent.date}
                        onChange={(e) =>
                          setNewEvent((p) => ({ ...p, date: e.target.value }))
                        }
                        placeholder="Feb 15, 2027"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="submit"
                      className="rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      {t.president.eventForm.save}
                    </button>
                  </div>
                </form>
              )}

              <div className="rounded-2xl border border-slate-200 bg-white p-6 divide-y divide-slate-100">
                {events.map((evt) => (
                  <div
                    key={evt.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {evt.title[lang]}
                      </p>
                      <p className="text-xs text-slate-500">
                        {evt.categoryLabel[lang]} · {evt.date} · {evt.location[lang]}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        evt.status === 'Upcoming'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {evt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : pathname === '/president/announcements' ? (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.president.proposalsTitle}
                </h2>
                <div className="mt-5 space-y-4">
                  {proposals.map((prop) => (
                    <div
                      key={prop.id}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <p className="text-sm font-semibold text-slate-900">
                        {prop.title[lang]}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">{prop.lead[lang]}</p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {prop.summary[lang]}
                      </p>

                      <div className="mt-3 flex items-center gap-2">
                        {prop.status === 'pending' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleProposalAction(prop.id, 'approved')}
                              className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                            >
                              <Check className="h-3.5 w-3.5" />
                              {t.president.endorse}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleProposalAction(prop.id, 'declined')}
                              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                            >
                              {t.president.hold}
                            </button>
                          </>
                        ) : (
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              prop.status === 'approved'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {prop.status === 'approved'
                              ? t.president.approved
                              : t.president.hold}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.president.noticesTitle}
                </h2>
                <div className="mt-5 space-y-4">
                  {announcements.map((ann) => (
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
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {ann.body[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-7">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.president.kpis.activeMembers}</span>
                    <Users className="h-4 w-4 text-slate-900" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                    {stats.activeMembers}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.president.kpis.pendingApps}</span>
                    <UserCheck className="h-4 w-4 text-blue-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-blue-600">
                    {stats.pendingApps}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.president.kpis.upcomingEvents}</span>
                    <Calendar className="h-4 w-4 text-emerald-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-emerald-600">
                    {stats.upcomingEvents}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.president.kpis.openProposals}</span>
                    <FileCheck2 className="h-4 w-4 text-amber-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                    {stats.openProposals}
                  </p>
                </div>
              </div>

              {/* Pending Applications Preview */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {t.president.recentApps}
                  </h2>
                  <Link
                    href="/president/members"
                    className="text-xs font-semibold text-slate-700 hover:text-slate-900 hover:underline"
                  >
                    {t.president.viewAll}
                  </Link>
                </div>

                <div className="mt-4 divide-y divide-slate-100">
                  {applications.slice(0, 4).map((app) => (
                    <div
                      key={app.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {app.name[lang]} · {app.age}
                        </p>
                        <p className="text-xs text-slate-500">
                          {app.interest[lang]} · {app.email}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {app.status === 'pending' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleAppAction(app.id, 'approved')}
                              className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                            >
                              <Check className="h-3.5 w-3.5" />
                              {t.president.approve}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAppAction(app.id, 'declined')}
                              className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                            >
                              <X className="h-3.5 w-3.5" />
                              {t.president.decline}
                            </button>
                          </>
                        ) : (
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              app.status === 'approved'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {app.status === 'approved'
                              ? t.president.approved
                              : t.president.declined}
                          </span>
                        )}
                      </div>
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

