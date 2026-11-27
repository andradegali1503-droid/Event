'use client';

import React, { useState } from 'react';
import { FAQ_ITEMS } from '@/data/comicverseData';
import {
  MapPin,
  Train,
  Car,
  Accessibility,
  Hotel,
  ChevronDown,
  Ticket,
  Navigation,
  ShieldCheck,
} from 'lucide-react';
import { HandDrawnStarSvg } from './FanzineIllustrations';

export const LocationSponsorsFaqSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  const sponsorTiers = [
    {
      category: 'COLECTIVOS & PATROCINADORES PRINCIPALES [CONFIGURABLE]',
      code: 'SELLO 01 // MAIN CREW',
      slots: ['PATROCINADOR PRINCIPAL 01 (DEMO)', 'PATROCINADOR PRINCIPAL 02 (DEMO)'],
      bg: 'bg-zyellow',
    },
    {
      category: 'ART & INDIE GAMING PARTNERS [CONFIGURABLE]',
      code: 'SELLO 02 // ARENA & TINTA',
      slots: [
        'COLABORADOR MATERIAL BELLAS ARTES (DEMO)',
        'INDIE STAGE PARTNER (DEMO)',
        'SERIGRAFÍA & PRINT PARTNER (DEMO)',
      ],
      bg: 'bg-zpink',
    },
    {
      category: 'MEDIOS, ESCUELAS DE ARTE & CULTURA [CONFIGURABLE]',
      code: 'SELLO 03 // MEDIA & ESCUELAS',
      slots: [
        'ESCUELA DE CÓMIC & ILUSTRACIÓN (DEMO)',
        'RADIO / MEDIO CULTURAL (DEMO)',
        'COLECTIVO FANZINERO (DEMO)',
      ],
      bg: 'bg-zlime',
    },
  ];

  return (
    <>
      {/* 12. LOCATION & HOW TO GET THERE (Paper White Sketchbook Map) */}
      <section
        id="informacion"
        aria-labelledby="location-heading"
        className="cv-section-perf py-20 lg:py-32 bg-zpaper text-zink bg-sketch-grid border-b-4 border-zink"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-12 border-b-4 border-zink font-mono text-xs font-bold">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-zred text-zpaper border-2 border-zink uppercase">
                PUNTO DE ENCUENTRO // UBICACIÓN Y ACCESOS
              </span>
              <span className="uppercase">¿CÓMO LLEGAR AL FESTIVAL?</span>
            </div>
            <span className="px-3 py-1 bg-zyellow border-2 border-zink uppercase">
              DATOS DE RECINTO CONFIGURABLES
            </span>
          </div>

          {/* Exact Required Title: "FIND YOUR WAY TO THE MULTIVERSE." */}
          <div className="mb-12">
            <h2
              id="location-heading"
              className="font-display text-5xl sm:text-6xl xl:text-7xl uppercase tracking-tight text-zink leading-[0.9]"
            >
              FIND YOUR WAY TO{' '}
              <span className="inline-block bg-zyellow text-zink px-4 py-0.5 border-4 border-zink shadow-ink -rotate-1">
                THE MULTIVERSE.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-between">
              <div className="bg-white border-4 border-zink p-6 shadow-ink space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-7 h-7 text-zred shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-xs text-zblue uppercase font-extrabold">
                      RECINTO, DIRECCIÓN Y CIUDAD [CONFIGURABLE]
                    </div>
                    <h3 className="font-display text-3xl text-zink uppercase mt-0.5">
                      NAVES CULTURALES &amp; RECINTO FERIAL
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-zink/85 font-medium mt-1">
                      [Dirección oficial del recinto y ciudad configurables por la organización — no
                      se inventan direcciones falsas].
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t-2 border-dashed border-zink/30">
                  <div className="flex items-start gap-3">
                    <Train className="w-5 h-5 text-zred shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h4 className="font-display text-xl text-zink uppercase">
                        Transporte Público
                      </h4>
                      <p className="font-sans text-xs text-zink/80">
                        Líneas de Metro, Bus y Cercanías configurables según recinto oficial.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Car className="w-5 h-5 text-zblue shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h4 className="font-display text-xl text-zink uppercase">Aparcamiento</h4>
                      <p className="font-sans text-xs text-zink/80">
                        Zonas de parking para visitantes, bicicletas y patinetes.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Accessibility
                      className="w-5 h-5 text-zink shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-xl text-zink uppercase">Accesibilidad</h4>
                      <p className="font-sans text-xs text-zink/80">
                        Recinto adaptado PMR, rampas de acceso y espacios reservados.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Hotel className="w-5 h-5 text-zred shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h4 className="font-display text-xl text-zink uppercase">
                        Alojamiento Cercano
                      </h4>
                      <p className="font-sans text-xs text-zink/80">
                        Hostales, hoteles y alojamientos próximos al recinto.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Exact Required CTA: CÓMO LLEGAR */}
              <div className="bg-zyellow border-4 border-zink p-5 shadow-ink flex flex-wrap items-center justify-between gap-4 -rotate-1">
                <div className="font-mono text-xs font-bold text-zink">
                  Coordenadas GPS conectables a Google Maps oficial.
                </div>
                <a
                  href="#faq"
                  className="zine-btn min-h-[48px] px-7 py-3 bg-zred hover:bg-zpaper text-zpaper hover:text-zink font-display text-xl tracking-wider uppercase inline-flex items-center gap-2"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>CÓMO LLEGAR</span>
                </a>
              </div>
            </div>

            {/* Right 6 Columns: Hand-Drawn Style Venue Sketch Map */}
            <div className="lg:col-span-6 bg-white border-4 border-zink shadow-ink-lg p-6 flex flex-col justify-between rotate-1">
              <div className="flex items-center justify-between pb-3 mb-4 border-b-3 border-zink font-mono text-xs font-extrabold">
                <span className="text-zred uppercase">
                  ★ CROQUIS DEL RECINTO // VISTA GENERAL
                </span>
                <span className="bg-zlime px-2 py-0.5 border border-zink">ENTRADA PRINCIPAL</span>
              </div>

              <div className="relative flex-1 min-h-[280px] bg-zpaper border-3 border-zink p-5 grid grid-cols-2 gap-4 items-stretch">
                <div className="bg-zyellow border-3 border-zink p-4 flex flex-col justify-between shadow-ink-sm -rotate-1">
                  <span className="font-mono text-[10px] font-extrabold uppercase">NAVE A</span>
                  <div className="font-display text-2xl text-zink uppercase">
                    CÓMIC, FANZINES, MANGA &amp; COLLECTORS
                  </div>
                  <span className="font-mono text-[10px] font-bold">PUERTA NORTE 01</span>
                </div>

                <div className="bg-zpink border-3 border-zink p-4 flex flex-col justify-between shadow-ink-sm rotate-1">
                  <span className="font-mono text-[10px] font-extrabold uppercase">PATIO CENTRAL</span>
                  <div className="font-display text-2xl text-zink uppercase">
                    MAIN STAGE, COSPLAY &amp; ARTIST ALLEY
                  </div>
                  <span className="font-mono text-[10px] font-bold">MURALES EN VIVO</span>
                </div>

                <div className="col-span-2 bg-zlime border-3 border-zink p-4 flex flex-wrap items-center justify-between gap-2 shadow-ink-sm">
                  <div>
                    <span className="font-mono text-[10px] font-extrabold uppercase">NAVE B</span>
                    <div className="font-display text-2xl text-zink uppercase">
                      INDIE GAMING · K-POP STREET STAGE · ROL &amp; FOOD TRUCKS
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-zink text-zpaper font-mono text-xs font-bold">
                    ACCESO PMR
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. SPONSORS & PARTNERS (Slapped Street Stickers without invented brands) */}
      <section
        aria-labelledby="sponsors-heading"
        className="py-16 lg:py-24 bg-zpaper text-zink border-b-4 border-zink"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-10 border-b-3 border-zink">
            <div>
              <span className="font-mono text-xs font-extrabold text-zred uppercase tracking-widest block">
                SPONSORS &amp; PARTNERS // QUIENES APOYAN LA CULTURA LIBRE
              </span>
              <h2
                id="sponsors-heading"
                className="font-display text-4xl sm:text-5xl text-zink uppercase mt-1"
              >
                COLABORADORES &amp; <span className="text-zblue">COLECTIVOS.</span>
              </h2>
            </div>
            <span className="font-mono text-xs font-bold bg-white border-2 border-zink px-3 py-1.5 shadow-ink-sm">
              Espacios de patrocinio oficiales configurables (sin marcas inventadas)
            </span>
          </div>

          <div className="space-y-8">
            {sponsorTiers.map((tier) => (
              <div key={tier.code} className="space-y-3">
                <div className="font-mono text-xs font-extrabold text-zink uppercase">
                  {tier.code} — {tier.category}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {tier.slots.map((slot, i) => (
                    <div
                      key={slot}
                      className={`h-24 ${tier.bg} ${
                        i % 2 === 0 ? '-rotate-1' : 'rotate-1'
                      } sticker-card flex flex-col items-center justify-center p-4 text-center`}
                    >
                      <ShieldCheck className="w-5 h-5 text-zink mb-1" aria-hidden="true" />
                      <span className="font-mono text-xs font-extrabold text-zink">{slot}</span>
                      <span className="font-mono text-[10px] text-zink/75">
                        [Espacio para sello/logo oficial]
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. FAQ — INTERACTIVE FANZINE ACCORDION */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="cv-section-perf py-20 lg:py-32 bg-zpink text-zink bg-paper-dots border-b-4 border-zink"
      >
        <div className="max-w-[1100px] mx-auto px-4 sm:px-8">
          <div className="text-center space-y-4 mb-14">
            <span className="px-4 py-1 bg-zpaper text-zink border-3 border-zink shadow-ink-sm font-mono text-xs font-extrabold uppercase inline-block -rotate-1">
              CONSULTORIO FANZINERO // FAQ OFICIAL
            </span>
            <h2
              id="faq-heading"
              className="font-display text-5xl sm:text-6xl text-zink uppercase tracking-tight"
            >
              PREGUNTAS <span className="bg-zyellow px-3 border-3 border-zink">FRECUENTES.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base font-bold text-zink max-w-xl mx-auto">
              Todo lo que necesitas saber antes de venir con tu carpeta de dibujos, tu cosplay o tus
              amigos.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={`border-4 border-zink transition-all ${
                    isOpen ? 'bg-zyellow shadow-ink-lg -rotate-[0.4deg]' : 'bg-zpaper shadow-ink'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full min-h-[62px] px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="px-2.5 py-0.5 bg-zink text-zpaper font-mono text-[10px] font-bold uppercase">
                          {item.category}
                        </span>
                        <span className="font-display text-2xl text-zink uppercase tracking-wide">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-6 h-6 text-zink shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="px-6 pb-6 pt-3 border-t-3 border-dashed border-zink font-sans text-sm sm:text-base font-medium text-zink leading-relaxed bg-white"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15. FINAL CTA — GIANT STREET POSTER FINALE */}
      <section
        aria-labelledby="final-cta-heading"
        className="py-20 lg:py-28 bg-zyellow text-zink bg-paper-dots border-b-4 border-zink relative overflow-hidden"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-zred text-zpaper border-3 border-zink shadow-ink-sm font-comic text-xl tracking-wider uppercase -rotate-2">
            <HandDrawnStarSvg className="w-5 h-5 text-zyellow" />
            <span>¡NO DEJES QUE TE LO CUENTEN! · COMICS WITHOUT RULES!</span>
          </div>

          {/* Exact Required Headline: "THE MULTIVERSE IS WAITING FOR YOU." */}
          <h2
            id="final-cta-heading"
            className="font-display text-5xl sm:text-7xl xl:text-8xl uppercase tracking-tight text-zink leading-[0.88]"
          >
            THE MULTIVERSE IS{' '}
            <span className="inline-block bg-zpaper text-zred px-4 py-1 border-4 border-zink shadow-ink rotate-1 mt-2">
              WAITING FOR YOU.
            </span>
          </h2>

          {/* Exact Required Subheadline */}
          <p className="font-sans text-lg sm:text-2xl text-zink font-extrabold max-w-2xl mx-auto">
            Prepárate para vivir una experiencia que va más allá de las viñetas.
          </p>

          {/* Exact Required CTA: COMPRA TUS ENTRADAS */}
          <div className="pt-4">
            <a
              href="#entradas"
              className="zine-btn min-h-[64px] px-10 py-4 bg-zred hover:bg-zlime text-zpaper hover:text-zink font-display text-2xl sm:text-3xl tracking-wider uppercase inline-flex items-center gap-3 cursor-pointer"
            >
              <Ticket className="w-7 h-7" aria-hidden="true" />
              <span>COMPRA TUS ENTRADAS</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
