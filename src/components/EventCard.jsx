'use client';

import Link from 'next/link';
import { Calendar, MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CATEGORY_STYLES = {
  Leadership: 'bg-blue-50 text-blue-700 border-blue-100',
  Sports: 'bg-amber-50 text-amber-700 border-amber-100',
  Service: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  Community: 'bg-indigo-50 text-indigo-700 border-indigo-100',
};

export default function EventCard({ event, onRsvp, isRsvped }) {
  const { lang, t } = useLanguage();
  const badgeStyle = CATEGORY_STYLES[event.category] || 'bg-slate-100 text-slate-700';

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${badgeStyle}`}
          >
            {event.categoryLabel[lang]}
          </span>
          <span className="text-xs font-medium text-slate-500">{event.spots[lang]}</span>
        </div>

        <h3 className="mt-4 font-display text-lg font-bold text-slate-900 group-hover:text-slate-700 transition-colors">
          {event.title[lang]}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{event.summary[lang]}</p>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-4">
        <div className="flex flex-col gap-1.5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            {event.date} · {event.time}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            {event.location[lang]}
          </span>
        </div>

        {onRsvp ? (
          <button
            type="button"
            onClick={() => onRsvp(event.id)}
            disabled={event.status === 'Completed'}
            className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              event.status === 'Completed'
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : isRsvped
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {event.status === 'Completed' ? (
              t.events.completed
            ) : isRsvped ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t.events.rsvped}
              </>
            ) : (
              <>
                {t.events.reserve}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        ) : (
          <Link
            href="/events"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-900 hover:underline"
          >
            {t.events.viewDetails}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </article>
  );
}
