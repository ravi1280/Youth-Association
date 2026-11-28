'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Crown, FileText, Lock, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function LoginPage() {
  const [role, setRole] = useState('president');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    const loggedIn = login({ email, role });
    if (loggedIn.role === 'president') {
      router.push('/president');
    } else if (loggedIn.role === 'secretary') {
      router.push('/secretary');
    } else if (loggedIn.role === 'treasurer') {
      router.push('/treasurer');
    } else {
      router.push('/member');
    }
  };

  const handleQuickLogin = (targetRole) => {
    if (targetRole === 'president') {
      login({
        email: 'president@youth-association.org',
        role: 'president',
        name: 'Kasun Perera',
      });
      router.push('/president');
      return;
    }

    if (targetRole === 'secretary') {
      login({
        email: 'secretary@youth-association.org',
        role: 'secretary',
        name: 'Dilshan Fernando',
      });
      router.push('/secretary');
      return;
    }

    if (targetRole === 'treasurer') {
      login({
        email: 'treasurer@youth-association.org',
        role: 'treasurer',
        name: 'Amila Jayawardena',
      });
      router.push('/treasurer');
      return;
    }

    login({
      email: 'member@youth-association.org',
      role: 'member',
      name: 'Tharindu Wickramasinghe',
    });
    router.push('/member');
  };

  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-md px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xs">
          <div className="text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Lock className="h-5 w-5" />
            </span>
            <h1 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
              {t.login.title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">{t.login.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {/* Role Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {t.login.roleLabel}
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('president')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                    role === 'president'
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Crown className="h-3.5 w-3.5" />
                  {t.login.rolePresident}
                </button>
                <button
                  type="button"
                  onClick={() => setRole('secretary')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                    role === 'secretary'
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  {t.login.roleSecretary}
                </button>
                <button
                  type="button"
                  onClick={() => setRole('treasurer')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                    role === 'treasurer'
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {t.login.roleTreasurer}
                </button>
                <button
                  type="button"
                  onClick={() => setRole('member')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                    role === 'member'
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <User className="h-3.5 w-3.5" />
                  {t.login.roleMember}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {t.login.email}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="secretary@youth-association.org"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {t.login.password}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-slate-800"
            >
              {t.login.signIn}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-3 grid gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('president')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <Crown className="h-3.5 w-3.5 text-slate-900" />
              {t.login.quickPresident}
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('secretary')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <FileText className="h-3.5 w-3.5 text-slate-900" />
              {t.login.quickSecretary}
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('treasurer')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-slate-900" />
              {t.login.quickTreasurer}
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('member')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <User className="h-3.5 w-3.5 text-slate-900" />
              {t.login.quickMember}
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            {t.login.notMember}{' '}
            <Link href="/join" className="font-semibold text-slate-900 hover:underline">
              {t.login.joinFree}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
