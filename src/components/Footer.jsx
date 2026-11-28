'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ASSOCIATION_INFO } from '../data/associationData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-slate-100 bg-slate-50/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white font-display font-bold text-sm">
                {ASSOCIATION_INFO.shortName}
              </span>
              <span className="font-display text-lg font-bold text-slate-900">
                {ASSOCIATION_INFO.name[lang]}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              {ASSOCIATION_INFO.description[lang]}
            </p>
            <div className="mt-5 flex flex-col gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {ASSOCIATION_INFO.location[lang]}
              </span>
              <span className="inline-flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                {ASSOCIATION_INFO.email}
              </span>
              <span className="inline-flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-slate-400" />
                {ASSOCIATION_INFO.phone}
              </span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900">
              {t.footer.associationTitle}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/about" className="hover:text-slate-900 transition-colors">
                  {t.footer.aboutLink}
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-slate-900 transition-colors">
                  {t.footer.eventsLink}
                </Link>
              </li>
              <li>
                <Link href="/join" className="hover:text-slate-900 transition-colors">
                  {t.footer.joinLink}
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-slate-900 transition-colors">
                  {t.footer.portalLink}
                </Link>
              </li>
            </ul>
          </div>

          {/* Pillars */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900">
              {t.footer.focusTitle}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              {t.footer.focusItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {ASSOCIATION_INFO.name[lang]}. {t.footer.rights}
          </p>
          <p>{t.footer.est}</p>
        </div>
      </div>
    </footer>
  );
}
