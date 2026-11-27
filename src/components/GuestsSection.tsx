'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { SPECIAL_GUESTS_DEMO, SpecialGuest, GuestCategory } from '@/data/comicverseData';
import { Calendar, Sparkles, Info, X, MapPin, Mic2 } from 'lucide-react';
import { HandDrawnStarSvg } from './FanzineIllustrations';

export const GuestsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'TODOS' | GuestCategory>('TODOS');
  const [selectedGuest, setSelectedGuest] = useState<SpecialGuest | null>(null);

  const filterCategories: ('TODOS' | GuestCategory)[] = [
    'TODOS',
    'Actores',
    'Dibujantes',
    'Ilustradores',
    'Cosplayers',
    'Creadores de contenido',
    'Invitados especiales',
  ];

  const filteredGuests =
    activeFilter === 'TODOS'
      ? SPECIAL_GUESTS_DEMO
      : SPECIAL_GUESTS_DEMO.filter((g) => g.category === activeFilter);

  const polaroidRotations = [
    '-rotate-2',
    'rotate-1',
    '-rotate-1',
    'rotate-2',
    '-rotate-2',
    'rotate-1',
  ];

  const stampColors = [
    'bg-zred text-zpaper',
    'bg-zblue text-zpaper',
    'bg-zyellow text-zink',
    'bg-zpink text-zink',
    'bg-zlime text-zink',
    'bg-zred text-zpaper',
  ];

  return (
    <section
      id="invitados"
      aria-labelledby="guests-heading"
      className="cv-section-perf py-20 lg:py-32 bg-zpaper text-zink bg-sketch-grid border-b-4 border-zink"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Top Sketchbook Wall Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-12 border-b-4 border-zink font-mono text-xs font-bold">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-zblue text-zpaper border-2 border-zink uppercase -rotate-1">
              MURAL DE AUTORES // SKETCHBOOK &amp; POLAROIDS
            </span>
            <span className="font-marker text-base text-zred">
              &quot;ARTISTS. FREAKS. COLLECTORS.&quot;
            </span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zyellow border-2 border-zink text-zink">
            <Info className="w-3.5 h-3.5" aria-hidden="true" />
            <span>FICHAS DE DEMOSTRACIÓN CLARAMENTE IDENTIFICADAS</span>
          </div>
        </div>

        {/* Exact Required Title: "MEET YOUR HEROES." + Handwritten Sticker Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zpink border-2 border-zink font-comic text-xl uppercase rotate-1 mb-3 shadow-ink-sm">
              <HandDrawnStarSvg className="w-5 h-5 text-zink" />
              <span>FIRMAS, CHARLAS &amp; DIBUJO EN VIVO</span>
            </div>
            <h2
              id="guests-heading"
              className="font-display text-5xl sm:text-6xl xl:text-7xl uppercase tracking-tight text-zink leading-[0.9]"
            >
              MEET YOUR{' '}
              <span className="inline-block bg-zlime text-zink px-4 py-0.5 border-4 border-zink shadow-ink -rotate-1">
                HEROES.
              </span>
            </h2>
          </div>

          {/* Required Filters styled as Hand-Cut Sticker Pills */}
          <div
            role="tablist"
            aria-label="Filtrar invitados por categoría"
            className="flex flex-wrap gap-2.5"
          >
            {filterCategories.map((cat) => {
              const isSelected = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(cat)}
                  className={`sticker-pill min-h-[42px] px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-wider cursor-pointer ${
                    isSelected
                      ? 'bg-zred text-zpaper -rotate-2'
                      : 'bg-white text-zink hover:bg-zyellow'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Distinct Layout: Taped Polaroid & Sketchbook Wall (Different from Zones & Exhibitors) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredGuests.map((guest, idx) => {
            const rotation = polaroidRotations[idx % polaroidRotations.length];
            const stamp = stampColors[idx % stampColors.length];

            return (
              <motion.article
                key={guest.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`${rotation} hover:rotate-0 transition-transform duration-300 bg-white border-4 border-zink shadow-ink-lg p-4 pb-6 flex flex-col justify-between relative`}
              >
                {/* Masking Tape Strips on Upper Corners */}
                <div
                  aria-hidden="true"
                  className="masking-tape absolute -top-3.5 left-6 w-20 h-6 -rotate-12 z-20"
                />
                <div
                  aria-hidden="true"
                  className="masking-tape absolute -top-3.5 right-6 w-20 h-6 rotate-12 z-20"
                />

                <div>
                  {/* Polaroid Photo Frame */}
                  <div className="relative aspect-[4/3.9] overflow-hidden bg-zink border-3 border-zink">
                    <Image
                      src={guest.image}
                      alt={guest.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top filter contrast-125"
                    />

                    {/* Slapped Discipline Rubber Stamp */}
                    <span
                      className={`absolute top-3 left-3 px-3 py-1 border-2 border-zink font-comic text-lg tracking-wider uppercase shadow-ink-sm -rotate-3 ${stamp}`}
                    >
                      {guest.category}
                    </span>

                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 bg-zpaper text-zink border-2 border-zink font-mono text-[10px] font-bold">
                      {guest.zone}
                    </span>
                  </div>

                  {/* Polaroid Handwritten Margin & Sketch Notes */}
                  <div className="pt-4 space-y-2">
                    <div className="font-mono text-[10px] font-bold text-zink/70 uppercase bg-zpaper px-2 py-0.5 border border-zink inline-block">
                      {guest.demoNotice}
                    </div>

                    <h3 className="font-display text-3xl text-zink uppercase tracking-wide">
                      {guest.name}
                    </h3>

                    <div className="font-marker text-sm text-zred">
                      ★ {guest.specialty}
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-zink/85 leading-relaxed pt-1">
                      {guest.bio}
                    </p>

                    {/* Attendance Days asStamped Tickets */}
                    <div className="pt-3 border-t-2 border-dashed border-zink/25">
                      <div className="font-mono text-[10px] font-bold text-zink uppercase mb-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-zblue" aria-hidden="true" />
                        <span>DÍAS DE FIRMAS Y ENCUENTROS:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {guest.attendanceDays.map((day) => (
                          <span
                            key={day}
                            className="px-2.5 py-0.5 bg-zyellow border-2 border-zink font-mono text-xs text-zink font-extrabold"
                          >
                            {day}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sketchbook Modal Trigger */}
                <div className="pt-4 mt-4 border-t-2 border-zink">
                  <button
                    type="button"
                    onClick={() => setSelectedGuest(guest)}
                    className="zine-btn w-full min-h-[44px] px-4 py-2 bg-zpaper hover:bg-zpink text-zink font-mono text-xs font-extrabold uppercase tracking-wider flex items-center justify-between cursor-pointer"
                  >
                    <span>VER ACTIVIDADES Y FIRMAS</span>
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Guest Detail Fanzine Note Modal */}
      {selectedGuest && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="guest-modal-title"
          className="fixed inset-0 z-50 bg-zink/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedGuest(null)}
        >
          <div
            className="bg-zpaper text-zink border-4 border-zink shadow-ink-lg max-w-xl w-full p-6 sm:p-8 relative rotate-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b-3 border-zink">
              <span className="px-3 py-1 bg-zpink text-zink border-2 border-zink font-mono text-xs font-extrabold uppercase">
                {selectedGuest.category} // {selectedGuest.demoNotice}
              </span>
              <button
                type="button"
                onClick={() => setSelectedGuest(null)}
                aria-label="Cerrar detalles del invitado"
                className="min-w-[44px] min-h-[44px] bg-zyellow border-2 border-zink text-zink flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 items-center mb-6">
              <div className="relative w-28 h-28 border-3 border-zink shadow-ink-sm shrink-0 overflow-hidden bg-white">
                <Image
                  src={selectedGuest.image}
                  alt={selectedGuest.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 id="guest-modal-title" className="font-display text-3xl text-zink uppercase">
                  {selectedGuest.name}
                </h3>
                <div className="font-marker text-sm text-zred mt-0.5">
                  {selectedGuest.specialty}
                </div>
                <div className="font-mono text-xs font-bold text-zblue mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{selectedGuest.zone}</span>
                </div>
              </div>
            </div>

            <p className="font-sans text-sm text-zink/90 leading-relaxed mb-5">
              {selectedGuest.bio}
            </p>

            <div className="bg-white border-3 border-zink p-4 space-y-2 mb-6 shadow-ink-sm">
              <div className="font-mono text-xs font-extrabold text-zink uppercase flex items-center gap-2">
                <Mic2 className="w-4 h-4 text-zred" aria-hidden="true" />
                <span>ENCUENTROS Y ACTIVIDADES PROGRAMADAS:</span>
              </div>
              <ul className="space-y-1.5 font-sans text-xs sm:text-sm font-semibold text-zink">
                {selectedGuest.activities.map((act) => (
                  <li key={act} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-zred border border-zink" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="font-mono text-xs font-bold text-zink">
                Días: <strong className="bg-zyellow px-2 py-0.5 border border-zink">{selectedGuest.attendanceDays.join(', ')}</strong>
              </div>
              <a
                href="#programa"
                onClick={() => setSelectedGuest(null)}
                className="zine-btn min-h-[44px] px-5 py-2.5 bg-zyellow text-zink font-display text-base tracking-wider uppercase"
              >
                VER EN EL PROGRAMA
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
