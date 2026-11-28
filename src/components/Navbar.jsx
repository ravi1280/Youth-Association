'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowRight, Crown, FileText, LogOut, Menu, ShieldCheck, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { ASSOCIATION_INFO } from '../data/associationData';

function LanguageToggle({ lang, setLang }) {
  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`rounded-full px-2.5 py-1 transition-all ${
          lang === 'en'
            ? 'bg-slate-900 text-white shadow-xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('si')}
        className={`rounded-full px-2.5 py-1 transition-all ${
          lang === 'si'
            ? 'bg-slate-900 text-white shadow-xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        සිං
      </button>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const navLinks = [
    { label: t.nav.initiatives, href: '/#initiatives' },
    { label: t.nav.communities, href: '/#pillars' },
    { label: t.nav.events, href: '/events' },
    { label: t.nav.about, href: '/about' },
  ];

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    router.push('/');
  };

  const portalLink =
    user?.role === 'president'
      ? { href: '/president', label: t.nav.presidentPortal, Icon: Crown }
      : user?.role === 'secretary'
        ? { href: '/secretary', label: t.nav.secretaryPortal, Icon: FileText }
        : user?.role === 'treasurer'
          ? { href: '/treasurer', label: t.nav.treasurerPortal, Icon: ShieldCheck }
          : user?.role === 'member'
            ? { href: '/member', label: t.nav.memberPortal, Icon: User }
            : null;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-85"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white font-display font-bold text-sm tracking-tight shadow-sm">
            {ASSOCIATION_INFO.shortName}
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900">
            {ASSOCIATION_INFO.shortName}
            <span className="hidden sm:inline font-medium text-slate-500 text-sm ml-1.5">
              · {t.nav.brandSubtitle}
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((item) => {
            const isActive = !item.href.includes('#') && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-slate-900 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {portalLink ? (
            <Link
              href={portalLink.href}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                pathname?.startsWith(portalLink.href)
                  ? 'text-slate-900'
                  : 'text-blue-700 hover:text-blue-800'
              }`}
            >
              <portalLink.Icon className="h-4 w-4" />
              {portalLink.label}
            </Link>
          ) : (
            <Link
              href="/login"
              className={`text-sm font-medium transition-colors ${
                pathname === '/login'
                  ? 'text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.nav.login}
            </Link>
          )}

          <LanguageToggle lang={lang} setLang={setLang} />

          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              {t.nav.logout}
            </button>
          ) : (
            <Link
              href="/join"
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 hover:-translate-y-0.5 active:translate-y-0"
            >
              {t.nav.joinFree}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <LanguageToggle lang={lang} setLang={setLang} />
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full p-2 text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                {item.label}
              </Link>
            ))}
            {portalLink ? (
              <Link
                href={portalLink.href}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-slate-50"
              >
                <portalLink.Icon className="h-4 w-4" />
                {portalLink.label}
              </Link>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                {t.nav.memberLogin}
              </Link>
            )}

            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-800"
              >
                <LogOut className="h-4 w-4" />
                {t.nav.logout}
              </button>
            ) : (
              <Link
                href="/join"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
              >
                {t.nav.joinFree}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
