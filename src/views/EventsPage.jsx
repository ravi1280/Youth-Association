'use client';

import { useState } from 'react';
import EventCard from '../components/EventCard';
import { useLanguage } from '../context/LanguageContext';
import { EVENTS } from '../data/associationData';

const CATEGORIES = ['All', 'Leadership', 'Service', 'Sports', 'Community'];

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [rsvpedIds, setRsvpedIds] = useState([]);
  const { t } = useLanguage();

  const filteredEvents =
    selectedCategory === 'All'
      ? EVENTS
      : EVENTS.filter((evt) => evt.category === selectedCategory);

  const handleRsvp = (id) => {
    setRsvpedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-700">
            {t.events.badge}
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            {t.events.title}
          </h1>
          <p className="mt-3 text-base text-slate-600">{t.events.subtitle}</p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {t.events.categories[category]}
              </button>
            );
          })}
        </div>

        {/* Events Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onRsvp={handleRsvp}
              isRsvped={rsvpedIds.includes(event.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
