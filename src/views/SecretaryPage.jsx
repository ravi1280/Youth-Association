'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Mail,
  Plus,
  Search,
  Send,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  INITIAL_CIRCULARS,
  INITIAL_MEETINGS,
  MEMBER_DIRECTORY,
} from '../data/secretaryData';

export default function SecretaryPage() {
  const { user } = useAuth();
  const { lang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  const [meetings, setMeetings] = useState(INITIAL_MEETINGS);
  const [circulars, setCirculars] = useState(INITIAL_CIRCULARS);
  const [searchQuery, setSearchQuery] = useState('');

  const [showMeetingForm, setShowMeetingForm] = useState(false);
  const [newMeeting, setNewMeeting] = useState({
    title: '',
    date: '',
    time: '6:00 PM',
    venue: '',
    agenda: '',
  });

  const [showCircularForm, setShowCircularForm] = useState(false);
  const [newCircular, setNewCircular] = useState({
    recipient: '',
    subject: '',
  });

  const stats = useMemo(
    () => ({
      directoryCount: MEMBER_DIRECTORY.length,
      upcomingMeetings: meetings.filter((m) => !m.minutesFiled).length,
      minutesFiled: meetings.filter((m) => m.minutesFiled).length,
      circularsSent: circulars.filter((c) => c.status === 'dispatched').length,
    }),
    [meetings, circulars]
  );

  useEffect(() => {
    if (!user || user.role !== 'secretary') {
      router.replace('/login');
    }
  }, [user, router]);

  if (!user || user.role !== 'secretary') {
    return null;
  }

  const handleCreateMeeting = (e) => {
    e.preventDefault();
    if (!newMeeting.title.trim() || !newMeeting.date.trim()) return;

    const item = {
      id: `MTG-0${meetings.length + 1}`,
      title: { en: newMeeting.title.trim(), si: newMeeting.title.trim() },
      date: newMeeting.date,
      time: newMeeting.time || '6:00 PM',
      venue: {
        en: newMeeting.venue.trim() || 'YA Boardroom',
        si: newMeeting.venue.trim() || 'YA රැස්වීම් ශාලාව',
      },
      agenda: {
        en: newMeeting.agenda.trim() || 'General committee agenda.',
        si: newMeeting.agenda.trim() || 'සාමාන්‍ය කමිටු න්‍යාය පත්‍රය.',
      },
      minutesFiled: false,
    };

    setMeetings((prev) => [item, ...prev]);
    setNewMeeting({ title: '', date: '', time: '6:00 PM', venue: '', agenda: '' });
    setShowMeetingForm(false);
  };

  const toggleMinutesFiled = (id) => {
    setMeetings((prev) =>
      prev.map((m) => (m.id === id ? { ...m, minutesFiled: !m.minutesFiled } : m))
    );
  };

  const handleDispatchCircular = (e) => {
    e.preventDefault();
    if (!newCircular.recipient.trim() || !newCircular.subject.trim()) return;

    const entry = {
      id: `CIR-${404 + circulars.length}`,
      date: new Date().toISOString().slice(0, 10),
      recipient: {
        en: newCircular.recipient.trim(),
        si: newCircular.recipient.trim(),
      },
      subject: {
        en: newCircular.subject.trim(),
        si: newCircular.subject.trim(),
      },
      status: 'dispatched',
    };

    setCirculars((prev) => [entry, ...prev]);
    setNewCircular({ recipient: '', subject: '' });
    setShowCircularForm(false);
  };

  const markDispatched = (id) => {
    setCirculars((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'dispatched' } : c))
    );
  };

  const filteredDirectory = MEMBER_DIRECTORY.filter((m) => {
    const q = searchQuery.toLowerCase();
    return (
      m.name[lang].toLowerCase().includes(q) ||
      m.role[lang].toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q)
    );
  });

  const subTabs = [
    { to: '/secretary', label: t.secretary.tabs.overview, icon: LayoutDashboard, end: true },
    { to: '/secretary/meetings', label: t.secretary.tabs.meetings, icon: ClipboardList },
    { to: '/secretary/directory', label: t.secretary.tabs.directory, icon: Users },
    { to: '/secretary/notices', label: t.secretary.tabs.notices, icon: Mail },
  ];

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4.5rem)] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
              <FileText className="h-3.5 w-3.5" />
              {t.secretary.badge} · {user.name}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              {t.secretary.welcome}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{t.secretary.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowMeetingForm((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
            {t.secretary.scheduleMeeting}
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

        {/* Schedule Meeting Inline Form */}
        {showMeetingForm && (
          <form
            onSubmit={handleCreateMeeting}
            className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">
                  {t.secretary.meetingForm.title}
                </label>
                <input
                  type="text"
                  required
                  value={newMeeting.title}
                  onChange={(e) =>
                    setNewMeeting((p) => ({ ...p, title: e.target.value }))
                  }
                  placeholder={t.secretary.meetingForm.titlePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {t.secretary.meetingForm.date}
                </label>
                <input
                  type="date"
                  required
                  value={newMeeting.date}
                  onChange={(e) =>
                    setNewMeeting((p) => ({ ...p, date: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {t.secretary.meetingForm.venue}
                </label>
                <input
                  type="text"
                  value={newMeeting.venue}
                  onChange={(e) =>
                    setNewMeeting((p) => ({ ...p, venue: e.target.value }))
                  }
                  placeholder={t.secretary.meetingForm.venuePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-700">
                {t.secretary.meetingForm.agenda}
              </label>
              <input
                type="text"
                value={newMeeting.agenda}
                onChange={(e) =>
                  setNewMeeting((p) => ({ ...p, agenda: e.target.value }))
                }
                placeholder={t.secretary.meetingForm.agendaPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
              />
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowMeetingForm(false)}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                {t.secretary.meetingForm.cancel}
              </button>
              <button
                type="submit"
                className="rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                {t.secretary.meetingForm.save}
              </button>
            </div>
          </form>
        )}

        {/* Nested Views */}
        <div className="mt-7">
          {pathname === '/secretary/meetings' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {t.secretary.upcomingMeetingsTitle}
              </h2>
              <div className="mt-5 space-y-4">
                {meetings.map((mtg) => (
                  <div
                    key={mtg.id}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {mtg.title[lang]}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {mtg.id} · {mtg.date} · {mtg.time} · {mtg.venue[lang]}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          {mtg.agenda[lang]}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleMinutesFiled(mtg.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          mtg.minutesFiled
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        {mtg.minutesFiled
                          ? t.secretary.minutesFiledBadge
                          : t.secretary.markMinutesFiled}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : pathname === '/secretary/directory' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.secretary.directoryTitle}
                </h2>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.secretary.searchPlaceholder}
                    className="w-full rounded-full border border-slate-200 py-2 pl-9 pr-4 text-xs text-slate-900 outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="mt-5 divide-y divide-slate-100">
                {filteredDirectory.map((member) => (
                  <div
                    key={member.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {member.name[lang]}
                      </p>
                      <p className="text-xs text-slate-500">
                        {member.id} · {member.role[lang]} · {member.email} · {member.phone}
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {member.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : pathname === '/secretary/notices' ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.secretary.circularsTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowCircularForm((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {t.secretary.draftCircular}
                </button>
              </div>

              {showCircularForm && (
                <form
                  onSubmit={handleDispatchCircular}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t.secretary.circularForm.recipient}
                      </label>
                      <input
                        type="text"
                        required
                        value={newCircular.recipient}
                        onChange={(e) =>
                          setNewCircular((p) => ({ ...p, recipient: e.target.value }))
                        }
                        placeholder={t.secretary.circularForm.recipientPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t.secretary.circularForm.subject}
                      </label>
                      <input
                        type="text"
                        required
                        value={newCircular.subject}
                        onChange={(e) =>
                          setNewCircular((p) => ({ ...p, subject: e.target.value }))
                        }
                        placeholder={t.secretary.circularForm.subjectPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="submit"
                      className="rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      {t.secretary.circularForm.save}
                    </button>
                  </div>
                </form>
              )}

              <div className="rounded-2xl border border-slate-200 bg-white p-6 divide-y divide-slate-100">
                {circulars.map((cir) => (
                  <div
                    key={cir.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {cir.subject[lang]}
                      </p>
                      <p className="text-xs text-slate-500">
                        {cir.id} · {cir.date} · {cir.recipient[lang]}
                      </p>
                    </div>

                    {cir.status === 'dispatched' ? (
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                        {t.secretary.dispatched}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => markDispatched(cir.id)}
                        className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                      >
                        <Send className="h-3 w-3" />
                        {t.secretary.dispatchNow}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-7">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.secretary.kpis.directoryCount}</span>
                    <Users className="h-4 w-4 text-slate-900" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                    {stats.directoryCount}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.secretary.kpis.upcomingMeetings}</span>
                    <Calendar className="h-4 w-4 text-blue-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-blue-600">
                    {stats.upcomingMeetings}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.secretary.kpis.minutesFiled}</span>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-emerald-600">
                    {stats.minutesFiled}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.secretary.kpis.circularsSent}</span>
                    <Send className="h-4 w-4 text-amber-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                    {stats.circularsSent}
                  </p>
                </div>
              </div>

              {/* Meetings Preview */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.secretary.upcomingMeetingsTitle}
                </h2>
                <div className="mt-4 divide-y divide-slate-100">
                  {meetings.map((mtg) => (
                    <div
                      key={mtg.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {mtg.title[lang]}
                        </p>
                        <p className="text-xs text-slate-500">
                          {mtg.date} · {mtg.time} · {mtg.venue[lang]}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          mtg.minutesFiled
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {mtg.minutesFiled
                          ? t.secretary.minutesFiledBadge
                          : t.secretary.scheduledBadge}
                      </span>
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

