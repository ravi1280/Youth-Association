'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, MailCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { INTEREST_OPTIONS } from '../data/associationData';
import { sendWelcomeEmail } from '../services/emailService';

export default function JoinPage() {
  const { lang, t } = useLanguage();
  const interestList = INTEREST_OPTIONS[lang];

  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    email: '',
    phone: '',
    interestIndex: 0,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailStatus, setEmailStatus] = useState(null); // 'sent' | 'not_configured' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'interestIndex' ? Number(value) : value,
    }));
  };

  const selectedInterest = interestList[formData.interestIndex] || interestList[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const result = await sendWelcomeEmail({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        age: formData.age,
        interest: selectedInterest,
        message: formData.message,
        lang,
      });
      setEmailStatus(result.sent ? 'sent' : 'not_configured');
    } catch (err) {
      console.error('Welcome email failed:', err);
      setEmailStatus('error');
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white py-20">
        <div className="mx-auto max-w-lg px-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-5 font-display text-3xl font-extrabold text-slate-900">
            {t.join.successTitle}, {formData.fullName}!
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {t.join.successBodyPrefix}{' '}
            <span className="font-semibold text-slate-800">{selectedInterest}</span>.{' '}
            {t.join.successBodyMid}{' '}
            <span className="font-semibold text-slate-800">{formData.email}</span>{' '}
            {t.join.successBodySuffix}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-700">
            <MailCheck className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              {emailStatus === 'sent' && `${t.join.emailSentNote} ${formData.email}`}
              {emailStatus === 'not_configured' && t.join.emailNotConfiguredNote}
              {emailStatus === 'error' && t.join.emailErrorNote}
            </span>
          </div>

          <div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setEmailStatus(null);
                setFormData({
                  fullName: '',
                  age: '',
                  email: '',
                  phone: '',
                  interestIndex: 0,
                  message: '',
                });
              }}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              {t.join.submitAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-700">
            {t.join.badge}
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900">
            {t.join.title}
          </h1>
          <p className="mt-3 text-base text-slate-600">{t.join.subtitle}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700">
                {t.join.fullName}
              </label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder={t.join.fullNamePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {t.join.age}
              </label>
              <input
                type="number"
                name="age"
                min="16"
                max="35"
                required
                value={formData.age}
                onChange={handleChange}
                placeholder="22"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {t.join.email}
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {t.join.phone}
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+94 77 123 4567"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              {t.join.interest}
            </label>
            <select
              name="interestIndex"
              value={formData.interestIndex}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
            >
              {interestList.map((opt, idx) => (
                <option key={opt} value={idx}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              {t.join.whyJoin}
            </label>
            <textarea
              name="message"
              rows={3}
              value={formData.message}
              onChange={handleChange}
              placeholder={t.join.whyJoinPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {t.join.sending}
              </>
            ) : (
              <>
                {t.join.submit}
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
