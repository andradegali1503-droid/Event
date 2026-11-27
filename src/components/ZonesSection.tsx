'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { THEMATIC_ZONES, ThematicZone } from '@/data/comicverseData';
import { ArrowUpRight, X, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { HandDrawnStarSvg } from './FanzineIllustrations';

export const ZonesSection: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<ThematicZone | null>(null);

  // Varied collage card backgrounds & rotations so it never looks like a monotonous grid
  const collageStyles = [
    { bg: 'bg-zpaper', tagBg: 'bg-zred text-zpaper', tilt: '-rotate-1', sfx: '¡TINTA FRESCA!' },
    { bg: 'bg-white', tagBg: 'bg-zpink text-zink', tilt: 'rotate-1', sfx: 'マンガ / MANGA!' },
    { bg: 'bg-zpaper', tagBg: 'bg-zblue text-zpaper', tilt: 'rotate-2', sfx: '¡HAZLO TÚ MISMO!' },
    { bg: 'bg-white', tagBg: 'bg-zlime text-zink', tilt: '-rotate-2', sfx: '¡ARCADE & INDIE!' },
    { bg: 'bg-white', tagBg: 'bg-zred text-zpaper', tilt: 'rotate-1', sfx: '¡100% AUTOR!' },
    { bg: 'bg-zpaper', tagBg: 'bg-zblue text-zpaper', tilt: '-rotate-1', sfx: '¡EDICIÓN RARA!' },
    { bg: 'bg-white', tagBg: 'bg-zpink text-zink', tilt: 'rotate-2', sfx: '¡BAILA EN LA CALLE!' },
    { bg: 'bg-zpaper', tagBg: 'bg-zlime text-zink', tilt: '-rotate-1', sfx: '¡TIRA EL D20!' },
  ];

  return (
    <section
      id="actividades"
      aria-labelledby="zones-heading"
      className="cv-section-perf py-20 lg:py-32 bg-zyellow text-zink bg-paper-dots border-b-4 border-zink"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Fanzine Spread Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-12 border-b-4 border-zink font-mono text-xs font-bold">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-zink text-zpaper uppercase">
              PÁGINA CENTRAL // 08 BARRIOS DEL FESTIVAL
            </span>
            <span className="uppercase tracking-wider">
              CADA ZONA ES UN MUNDO PROPIO
            </span>
          </div>
          <span className="font-marker text-base text-zred">
            ★ ¡Haz clic en cualquier recorte para abrir el fanzine!
          </span>
        </div>

        {/* Exact Required Title: "EXPLORA CADA UNIVERSO." */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zpaper border-2 border-zink font-comic text-xl uppercase -rotate-1 mb-3 shadow-ink-sm">
              <HandDrawnStarSvg className="w-5 h-5 text-zred" />
              <span>MAPA DE EXPERIENCIAS Y CULTURA URBANA</span>
            </div>
            <h2
              id="zones-heading"
              className="font-display text-5xl sm:text-6xl xl:text-7xl uppercase tracking-tight text-zink leading-[0.9]"
            >
              EXPLORA CADA{' '}
              <span className="inline-block bg-zred text-zpaper px-4 py-0.5 border-4 border-zink shadow-ink rotate-1">
                UNIVERSO.
              </span>
            </h2>
          </div>
          <p className="font-sans text-sm sm:text-base text-zink font-semibold max-w-md bg-zpaper p-4 border-3 border-zink shadow-ink-sm rotate-1">
            Ocho territorios creados por colectivos de ilustradores, clubes de rol, cosmakers y
            desarrolladores indie.
          </p>
        </div>

        {/* Asymmetric Collage Spread of 8 Zones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7">
          {THEMATIC_ZONES.map((zone, idx) => {
            const style = collageStyles[idx % collageStyles.length];
            // Irregular editorial widths: 4 + 4 + 4, then 6 + 6, then 4 + 4 + 4
            const colSpan =
              idx === 3 || idx === 4 ? 'lg:col-span-6' : 'lg:col-span-4';

            return (
              <motion.article
                key={zone.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className={`${colSpan} ${style.bg} ${style.tilt} sticker-card p-4 sm:p-5 flex flex-col justify-between relative`}
              >
                {/* Masking Tape on top */}
                <div
                  aria-hidden="true"
                  className="masking-tape absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-6 z-20"
                />

                <div>
                  {/* Top Cutout Header */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`px-3 py-1 font-mono text-xs font-extrabold border-2 border-zink ${style.tagBg}`}
                    >
                      ZONA #{zone.number}
                    </span>
                    <span className="font-comic text-xl text-zink tracking-wide">
                      {style.sfx}
                    </span>
                  </div>

                  {/* Framed Image Cutout */}
                  <div className="relative h-52 overflow-hidden border-3 border-zink bg-zink">
                    <Image
                      src={zone.image}
                      alt={`${zone.number} — ${zone.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 450px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-125"
                    />
                    <span className="absolute bottom-2 left-2 px-2.5 py-0.5 bg-zpaper text-zink border-2 border-zink font-mono text-[10px] font-bold">
                      {zone.hallLocation}
                    </span>
                  </div>

                  {/* Zone Title & Required Description */}
                  <div className="pt-4 pb-2">
                    <h3 className="font-display text-3xl text-zink uppercase tracking-wide">
                      {zone.number} — {zone.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-sm text-zink/85 font-medium leading-relaxed">
                      {zone.description}
                    </p>
                  </div>
                </div>

                {/* Open Zine Cutout Button */}
                <div className="pt-3 mt-3 border-t-2 border-dashed border-zink/30">
                  <button
                    type="button"
                    onClick={() => setSelectedZone(zone)}
                    aria-label={`Ver información ampliada de ${zone.title}`}
                    className="zine-btn w-full min-h-[44px] px-4 py-2 bg-zlime hover:bg-zpink text-zink font-mono text-xs font-extrabold uppercase tracking-wider flex items-center justify-between cursor-pointer"
                  >
                    <span>VER QUÉ SE CUECE AQUÍ</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Zone Extended Info Fanzine Modal */}
      {selectedZone && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="zone-modal-title"
          className="fixed inset-0 z-50 bg-zink/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedZone(null)}
        >
          <div
            className="bg-zpaper text-zink border-4 border-zink shadow-ink-lg max-w-2xl w-full p-6 sm:p-8 relative -rotate-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-6 border-b-3 border-zink">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-zred text-zpaper border-2 border-zink font-mono text-xs font-extrabold">
                  ZONA {selectedZone.number}
                </span>
                <span className="font-mono text-xs font-bold text-zink flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-zred" aria-hidden="true" />
                  {selectedZone.hallLocation}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedZone(null)}
                aria-label="Cerrar ficha de zona temática"
                className="min-w-[44px] min-h-[44px] bg-zyellow border-2 border-zink text-zink flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center mb-6">
              <div className="sm:col-span-5 relative h-48 overflow-hidden border-3 border-zink shadow-ink-sm">
                <Image
                  src={selectedZone.image}
                  alt={selectedZone.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 260px"
                  className="object-cover"
                />
              </div>
              <div className="sm:col-span-7 space-y-2">
                <h3
                  id="zone-modal-title"
                  className="font-display text-3xl sm:text-4xl text-zink uppercase"
                >
                  {selectedZone.number} — {selectedZone.title}
                </h3>
                <p className="font-sans text-sm text-zred font-bold">
                  {selectedZone.description}
                </p>
                <p className="font-sans text-xs sm:text-sm text-zink/85 leading-relaxed">
                  {selectedZone.extendedInfo}
                </p>
              </div>
            </div>

            <div className="bg-white border-3 border-zink p-5 space-y-3 shadow-ink-sm">
              <div className="font-mono text-xs font-extrabold text-zblue uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>IMPRESCINDIBLES EN ESTA ZONA:</span>
              </div>
              <ul className="space-y-2">
                {selectedZone.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 font-sans text-xs sm:text-sm font-semibold text-zink"
                  >
                    <CheckCircle2 className="w-4 h-4 text-zred shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <a
                href="#programa"
                onClick={() => setSelectedZone(null)}
                className="zine-btn min-h-[46px] px-6 py-3 bg-zblue text-zpaper font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
              >
                <span>VER HORARIOS EN EL CARTEL</span>
              </a>
              <a
                href="#entradas"
                onClick={() => setSelectedZone(null)}
                className="zine-btn min-h-[46px] px-6 py-3 bg-zyellow text-zink font-display text-lg tracking-wider uppercase inline-flex items-center gap-2"
              >
                <span>¡QUIERO ESTAR AHÍ!</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
