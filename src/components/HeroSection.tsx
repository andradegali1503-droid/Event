'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Ticket,
  Compass,
  Calendar,
  MapPin,
  Clock,
  Building2,
} from 'lucide-react';
import {
  HeroFanzineCoverIllustration,
  HandDrawnArrowSvg,
  HandDrawnStarSvg,
} from './FanzineIllustrations';

export const HeroSection: React.FC = () => {
  const [countdown, setCountdown] = useState({
    days: 42,
    hours: 14,
    minutes: 28,
    seconds: 45,
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { ...prev, days: Math.max(0, prev.days - 1), hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="inicio"
      aria-labelledby="hero-zine-heading"
      className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 bg-zpaper bg-paper-dots overflow-hidden border-b-4 border-zink flex flex-col justify-between"
    >
      {/* Top Cut-Out Street Art Collage Banner */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-zyellow text-zink border-3 border-zink shadow-ink-sm -rotate-1">
            <HandDrawnStarSvg className="w-5 h-5 text-zred" />
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider">
              COMICVERSE FREESTYLE FEST // EDICIÓN INDEPENDIENTE &amp; CALLEJERA
            </span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-3 px-4 py-1.5 bg-zblue text-zpaper border-3 border-zink shadow-ink-sm rotate-1 font-comic text-lg tracking-wider">
            <span>&quot;WELCOME TO THE CRAZY SIDE OF ART!&quot;</span>
          </div>
        </div>
      </div>

      {/* Giant Fanzine Cover Spread */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left 7 Columns: Giant Tilted Fanzine Typography, Event Stickers & CTA */}
          <div className="lg:col-span-7 space-y-7">
            {/* Hand-Lettered Street Tag */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="px-3.5 py-1 bg-zred text-zpaper border-2 border-zink shadow-ink-sm font-comic text-xl tracking-wider uppercase -rotate-2">
                ¡COMICS WITHOUT RULES!
              </span>
              <span className="px-3.5 py-1 bg-zpink text-zink border-2 border-zink shadow-ink-sm font-marker text-sm rotate-2">
                ARTISTS · FREAKS · COLLECTORS
              </span>
            </motion.div>

            {/* Primary Giant Fanzine Headline (+ Original Required Hero Headline Badge) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="relative"
            >
              <h1
                id="hero-zine-heading"
                className="font-display uppercase text-6xl sm:text-7xl xl:text-[6.2rem] tracking-tight leading-[0.88] text-zink"
              >
                <span className="block -rotate-1">¡EL CÓMIC</span>
                <span className="inline-block bg-zyellow text-zink px-4 py-1 border-4 border-zink shadow-ink mt-2 rotate-1">
                  SALE A LA CALLE!
                </span>
              </h1>
              <div className="mt-4 inline-block bg-zink text-zpaper px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest -rotate-1">
                UN UNIVERSO · MIL HISTORIAS · UN SOLO LUGAR
              </div>
            </motion.div>

            {/* Exact Required Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="font-sans text-lg sm:text-2xl text-zink font-bold max-w-2xl leading-snug bg-white p-4 border-3 border-zink shadow-ink-sm -rotate-1"
            >
              Dos días de ilustración, manga, cosplay, videojuegos y cultura pop sin límites.
              <span className="block font-normal text-sm sm:text-base text-zink/80 mt-1">
                El gran encuentro de cómic, fanzines independientes, autores, skate art y cultura
                urbana.
              </span>
            </motion.p>

            {/* Event Information Slap-Stickers (Fecha, Ubicación, Horarios, Ciudad) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-1"
            >
              <div className="sticker-card bg-zyellow p-3.5 -rotate-1">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-zink uppercase font-extrabold">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>FECHA</span>
                </div>
                <div className="font-display text-xl text-zink mt-1">
                  FIN DE SEMANA
                </div>
                <div className="font-mono text-[10px] font-bold text-zink/80">
                  Edición Oficial Configurable
                </div>
              </div>

              <div className="sticker-card bg-zpink p-3.5 rotate-1">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-zink uppercase font-extrabold">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>UBICACIÓN</span>
                </div>
                <div className="font-display text-xl text-zink mt-1">
                  NAVES &amp; FERIA
                </div>
                <div className="font-mono text-[10px] font-bold text-zink/80">
                  Pabellones A, B &amp; Patio
                </div>
              </div>

              <div className="sticker-card bg-zlime p-3.5 -rotate-2">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-zink uppercase font-extrabold">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>HORARIOS</span>
                </div>
                <div className="font-display text-xl text-zink mt-1">
                  10:00 — 21:00H
                </div>
                <div className="font-mono text-[10px] font-bold text-zink/80">
                  Non-Stop Arte &amp; Música
                </div>
              </div>

              <div className="sticker-card bg-white p-3.5 rotate-2">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-zred uppercase font-extrabold">
                  <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>CIUDAD</span>
                </div>
                <div className="font-display text-xl text-zink mt-1">
                  SEDE OFICIAL
                </div>
                <div className="font-mono text-[10px] font-bold text-zink/80">
                  [Ciudad Configurable]
                </div>
              </div>
            </motion.div>

            {/* Primary & Secondary CTAs: "QUIERO ESTAR AHÍ" / "CONSIGUE TUS ENTRADAS" & "DESCUBRE EL EVENTO" */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="flex flex-wrap items-center gap-5 pt-3"
            >
              <a
                href="#entradas"
                className="zine-btn min-h-[60px] px-8 py-4 bg-zred hover:bg-zyellow text-zpaper hover:text-zink font-display text-xl sm:text-2xl tracking-wider uppercase inline-flex items-center gap-3 cursor-pointer"
              >
                <Ticket className="w-6 h-6" aria-hidden="true" />
                <span>¡QUIERO ESTAR AHÍ! (ENTRADAS)</span>
              </a>

              <a
                href="#el-evento"
                className="zine-btn min-h-[60px] px-7 py-4 bg-white hover:bg-zlime text-zink font-display text-xl sm:text-2xl tracking-wider uppercase inline-flex items-center gap-3 cursor-pointer"
              >
                <Compass className="w-6 h-6 text-zblue" aria-hidden="true" />
                <span>DESCUBRE EL EVENTO</span>
              </a>

              <HandDrawnArrowSvg className="w-14 h-12 text-zink hidden sm:block -rotate-12" />
            </motion.div>
          </div>

          {/* Right 5 Columns: Protagonist Hand-Drawn Original Fanzine Illustration + Street Countdown */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* 100% Original Hand-Inked Comic Illustration Component */}
            <HeroFanzineCoverIllustration />

            {/* Stamp-Style Countdown Module */}
            <div
              aria-label="Contador regresivo para el festival"
              className="bg-white border-4 border-zink p-4 shadow-ink rotate-1"
            >
              <div className="flex items-center justify-between pb-2 mb-3 border-b-2 border-dashed border-zink font-mono text-xs font-bold">
                <span className="text-zred uppercase">
                  ★ CUENTA ATRÁS PARA TOMAR LA CALLE:
                </span>
                <span className="px-2 py-0.5 bg-zyellow text-zink border border-zink text-[10px]">
                  TICK-TOCK!
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2.5 text-center">
                {[
                  { label: 'DÍAS', value: countdown.days, bg: 'bg-zyellow' },
                  { label: 'HORAS', value: countdown.hours, bg: 'bg-zpink' },
                  { label: 'MIN', value: countdown.minutes, bg: 'bg-zlime' },
                  { label: 'SEG', value: countdown.seconds, bg: 'bg-zpaper' },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className={`${unit.bg} border-2 border-zink py-2 px-1 shadow-ink-sm`}
                  >
                    <div className="font-display text-3xl text-zink leading-none">
                      {String(unit.value).padStart(2, '0')}
                    </div>
                    <div className="font-mono text-[10px] font-bold text-zink tracking-widest mt-1">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
