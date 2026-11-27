'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SCHEDULE_ACTIVITIES,
  ScheduleDay,
  ScheduleCategory,
} from '@/data/comicverseData';
import { useEventStore } from '@/store/useEventStore';
import { Bookmark, Clock, MapPin, Users, Sparkles, Filter } from 'lucide-react';

export const ScheduleSection: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<ScheduleDay>('DÍA 1 · VIERNES');
  const [selectedCategory, setSelectedCategory] = useState<'TODAS' | ScheduleCategory>('TODAS');
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);

  const savedScheduleIds = useEventStore((s) => s.savedScheduleIds);
  const toggleSavedActivity = useEventStore((s) => s.toggleSavedActivity);
  const setAgendaDrawerOpen = useEventStore((s) => s.setAgendaDrawerOpen);

  const days: ScheduleDay[] = ['DÍA 1 · VIERNES', 'DÍA 2 · SÁBADO', 'DÍA 3 · DOMINGO'];
  const categories: ('TODAS' | ScheduleCategory)[] = [
    'TODAS',
    'MAIN STAGE',
    'COSPLAY',
    'CÓMIC & MANGA',
    'GAMING ARENA',
    'K-POP & ASIAN',
    'SCI-FI & ROL',
  ];

  const filteredActivities = SCHEDULE_ACTIVITIES.filter((act) => {
    const matchesDay = onlyFavorites ? true : act.day === selectedDay;
    const matchesCat = selectedCategory === 'TODAS' || act.category === selectedCategory;
    const matchesFav = !onlyFavorites || savedScheduleIds.includes(act.id);
    return matchesDay && matchesCat && matchesFav;
  });

  return (
    <section
      id="programa"
      aria-labelledby="schedule-heading"
      className="cv-section-perf py-20 lg:py-32 bg-zlime text-zink bg-paper-dots border-b-4 border-zink"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Top Gig Poster Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-12 border-b-4 border-zink font-mono text-xs font-bold">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-zink text-zpaper uppercase">
              CARTEL DE HORARIOS // GIG POSTER SETLIST
            </span>
            <span className="uppercase">
              ¡MONTA TU PROPIA RUTA DEL FESTIVAL!
            </span>
          </div>
          <button
            type="button"
            onClick={() => setAgendaDrawerOpen(true)}
            className="px-3 py-1 bg-zpink text-zink border-2 border-zink shadow-ink-sm inline-flex items-center gap-2 font-extrabold uppercase cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5 fill-zink" aria-hidden="true" />
            <span>ABRIR MI RUTA GUARDADA ({savedScheduleIds.length})</span>
          </button>
        </div>

        {/* Exact Required Title: "YOUR NEXT ADVENTURE STARTS HERE." */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div>
            <span className="font-marker text-lg text-zred block mb-1">
              ★ Escenarios en vivo, talleres de fanzine y batallas de dibujo:
            </span>
            <h2
              id="schedule-heading"
              className="font-display text-5xl sm:text-6xl xl:text-7xl uppercase tracking-tight text-zink leading-[0.9]"
            >
              YOUR NEXT ADVENTURE{' '}
              <span className="inline-block bg-zpaper text-zink px-4 py-0.5 border-4 border-zink shadow-ink -rotate-1">
                STARTS HERE.
              </span>
            </h2>
          </div>

          {/* Toggle Only Favorites Sticker Button */}
          <div>
            <button
              type="button"
              onClick={() => setOnlyFavorites(!onlyFavorites)}
              aria-pressed={onlyFavorites}
              className={`zine-btn min-h-[48px] px-5 py-2.5 font-mono text-xs font-extrabold uppercase flex items-center gap-2.5 cursor-pointer ${
                onlyFavorites
                  ? 'bg-zred text-zpaper'
                  : 'bg-zpaper text-zink hover:bg-zyellow'
              }`}
            >
              <Bookmark
                className={`w-4 h-4 ${onlyFavorites ? 'fill-zpaper' : 'fill-zpink text-zink'}`}
                aria-hidden="true"
              />
              <span>
                {onlyFavorites
                  ? `VIENDO MI RUTA (${savedScheduleIds.length})`
                  : `FILTRAR MIS FAVORITOS (${savedScheduleIds.length})`}
              </span>
            </button>
          </div>
        </div>

        {/* Day Navigation Tabs (Concert Poster Tabs) */}
        {!onlyFavorites && (
          <div
            role="tablist"
            aria-label="Seleccionar día del programa"
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6"
          >
            {days.map((day, i) => {
              const isSelected = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedDay(day)}
                  className={`zine-btn min-h-[56px] px-6 py-3 font-display text-2xl tracking-wider uppercase cursor-pointer ${
                    isSelected
                      ? 'bg-zred text-zpaper -rotate-1'
                      : i === 1
                      ? 'bg-zpaper text-zink hover:bg-zyellow rotate-1'
                      : 'bg-zpaper text-zink hover:bg-zyellow'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        )}

        {/* Category Filter Pills */}
        <div className="bg-zpaper border-3 border-zink p-4 mb-10 shadow-ink-sm flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-extrabold text-zink uppercase mr-2 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-zred" aria-hidden="true" />
            <span>Filtrar Escenario / Tema:</span>
          </span>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] px-3.5 py-1.5 font-mono text-xs font-extrabold uppercase border-2 border-zink transition-transform cursor-pointer ${
                  isSelected
                    ? 'bg-zblue text-zpaper -rotate-2 shadow-ink-sm'
                    : 'bg-white text-zink hover:bg-zyellow'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gig Poster Timetable Strips */}
        {filteredActivities.length === 0 ? (
          <div className="bg-zpaper border-4 border-zink p-12 text-center space-y-4 shadow-ink">
            <Sparkles className="w-10 h-10 text-zred mx-auto" aria-hidden="true" />
            <h3 className="font-display text-3xl text-zink uppercase">
              NO HAY ACTIVIDADES CON ESE FILTRO
            </h3>
            <p className="font-sans text-sm text-zink/80 max-w-md mx-auto">
              Restablece los filtros para ver toda la cartelera callejera del festival.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('TODAS');
                setOnlyFavorites(false);
              }}
              className="zine-btn min-h-[44px] px-6 py-2.5 bg-zyellow text-zink font-mono text-xs font-extrabold uppercase cursor-pointer"
            >
              MOSTRAR CARTEL COMPLETO
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredActivities.map((act, idx) => {
              const isSaved = savedScheduleIds.includes(act.id);
              return (
                <motion.article
                  key={act.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  className={`border-4 border-zink p-5 sm:p-6 transition-all grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative ${
                    isSaved
                      ? 'bg-zyellow shadow-ink-lg -rotate-[0.4deg]'
                      : 'bg-zpaper hover:bg-white shadow-ink'
                  }`}
                >
                  {/* Time Stamp Block */}
                  <div className="lg:col-span-3 space-y-1.5 border-b-2 lg:border-b-0 lg:border-r-3 border-dashed border-zink pb-4 lg:pb-0 lg:pr-4">
                    <div className="inline-block px-2.5 py-0.5 bg-zink text-zpaper font-mono text-[11px] font-bold uppercase">
                      {act.day}
                    </div>
                    <div className="font-display text-3xl text-zink tracking-wide flex items-center gap-2">
                      <Clock className="w-5 h-5 text-zred shrink-0" aria-hidden="true" />
                      <span>{act.time}</span>
                    </div>
                    <div className="font-mono text-xs font-bold text-zblue">
                      DURACIÓN: {act.duration}
                    </div>
                  </div>

                  {/* Activity Details Column */}
                  <div className="lg:col-span-6 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-zred text-zpaper border-2 border-zink font-mono text-[11px] font-extrabold uppercase">
                        {act.category}
                      </span>
                      <span className="font-mono text-xs font-bold text-zink flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-zblue" aria-hidden="true" />
                        {act.stage}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl text-zink uppercase tracking-wide">
                      {act.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-zink/85 font-medium leading-relaxed">
                      {act.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs font-bold text-zink/80">
                      <Users className="w-3.5 h-3.5 text-zred" aria-hidden="true" />
                      <span>Con: {act.guests.join(' · ')}</span>
                    </div>
                  </div>

                  {/* Save to My Agenda Sticker Button */}
                  <div className="lg:col-span-3 flex lg:justify-end">
                    <button
                      type="button"
                      onClick={() => toggleSavedActivity(act.id)}
                      aria-pressed={isSaved}
                      aria-label={
                        isSaved
                          ? `Quitar ${act.title} de Mi Agenda`
                          : `Guardar ${act.title} en Mi Agenda`
                      }
                      className={`zine-btn w-full sm:w-auto min-h-[48px] px-5 py-2.5 font-mono text-xs font-extrabold uppercase inline-flex items-center justify-center gap-2 cursor-pointer ${
                        isSaved
                          ? 'bg-zpink text-zink'
                          : 'bg-white hover:bg-zyellow text-zink'
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? 'fill-zink' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isSaved ? '¡APUNTADO EN MI RUTA!' : 'APUNTAR EN MI RUTA'}</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
