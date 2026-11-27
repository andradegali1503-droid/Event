'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Camera, Shield, Wrench, FileText } from 'lucide-react';
import { useEventStore } from '@/store/useEventStore';
import { HandDrawnStarSvg } from './FanzineIllustrations';

export const CosplaySection: React.FC = () => {
  const openModal = useEventStore((s) => s.openModal);

  const features = [
    {
      icon: Trophy,
      title: 'Concursos Cosplay & Pasarela',
      desc: 'Categorías Individual, Grupal, Armaduras DIY y Pasarela Libre sin presión.',
      bg: 'bg-zyellow',
    },
    {
      icon: Camera,
      title: 'Fanzine Street Photocalls',
      desc: 'Fondos ilustrados a mano por artistas urbanos y sets fotográficos gratuitos.',
      bg: 'bg-zpaper',
    },
    {
      icon: Wrench,
      title: 'Taller de Reparación & Costura',
      desc: 'Mesa abierta con silicona caliente, pintura, grapadoras, EVA foam y camerinos.',
      bg: 'bg-zlime',
    },
    {
      icon: FileText,
      title: 'Bases Claras & Inscripción',
      desc: 'Revisión ágil de props en la entrada y registro online para subir al escenario.',
      bg: 'bg-zpink',
    },
  ];

  return (
    <section
      id="cosplay"
      aria-labelledby="cosplay-heading"
      className="cv-section-perf py-20 lg:py-32 bg-zred text-zpaper bg-ink-dots border-b-4 border-zink relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-10">
        {/* Top Street Poster Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-12 border-b-4 border-zink font-mono text-xs font-extrabold">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-zyellow text-zink border-2 border-zink uppercase rotate-1">
              CULTURA DIY // COSPLAY STREET STAGE
            </span>
            <span className="text-zpaper uppercase tracking-wider">
              COSTURA · CARTÓN · ESPUMA · ACTITUD
            </span>
          </div>
          <span className="px-3 py-1 bg-zink text-zyellow uppercase">
            ¡INSCRIPCIONES ABIERTAS!
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 7 Columns: Headline, Cutout Stickers & CTA */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-zpaper text-zink border-2 border-zink font-comic text-xl uppercase -rotate-1 shadow-ink-sm">
              <HandDrawnStarSvg className="w-5 h-5 text-zred" />
              <span>ESCENARIO COSPLAY &amp; PERFORMANCE</span>
            </div>

            {/* Exact Required Headline: "BE WHOEVER YOU WANT TO BE." */}
            <h2
              id="cosplay-heading"
              className="font-display text-5xl sm:text-6xl xl:text-7xl uppercase tracking-tight text-zpaper leading-[0.9]"
            >
              BE WHOEVER{' '}
              <span className="inline-block bg-zyellow text-zink px-4 py-0.5 border-4 border-zink shadow-ink rotate-1 mt-1">
                YOU WANT TO BE.
              </span>
            </h2>

            <p className="font-sans text-base sm:text-xl text-zpaper font-semibold leading-relaxed max-w-2xl">
              Aquí celebramos la creatividad hecha a mano: desde armaduras imposibles hasta
              personajes de tu fanzine o manga favorito. Sube al escenario o pásate por los
              photocalls callejeros.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f, i) => {
                const IconComp = f.icon;
                return (
                  <div
                    key={f.title}
                    className={`${f.bg} ${
                      i % 2 === 0 ? '-rotate-1' : 'rotate-1'
                    } text-zink border-3 border-zink p-5 shadow-ink transition-transform hover:rotate-0`}
                  >
                    <IconComp className="w-6 h-6 text-zink mb-2" aria-hidden="true" />
                    <h3 className="font-display text-2xl text-zink uppercase tracking-wide">
                      {f.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-zink/85 font-medium mt-1 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Exact Required CTA: PARTICIPA EN EL COSPLAY CONTEST */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openModal({ type: 'cosplay' })}
                className="zine-btn min-h-[58px] px-8 py-4 bg-zyellow hover:bg-zlime text-zink font-display text-xl sm:text-2xl tracking-wider uppercase inline-flex items-center gap-3 cursor-pointer"
              >
                <Trophy className="w-6 h-6" aria-hidden="true" />
                <span>PARTICIPA EN EL COSPLAY CONTEST</span>
              </button>

              <span className="font-mono text-xs font-bold text-zpaper bg-zink px-3 py-1.5 border border-zpaper flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-zyellow" aria-hidden="true" />
                Camerinos y punto de reparación gratuitos
              </span>
            </div>
          </div>

          {/* Right 5 Columns: Taped Fanzine Cosplay Poster Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="bg-zpaper text-zink border-4 border-zink shadow-ink-lg p-4 rotate-2 relative">
              <div
                aria-hidden="true"
                className="masking-tape absolute -top-4 left-12 w-28 h-8 -rotate-6 z-20"
              />
              <div className="relative aspect-[4/4.6] overflow-hidden border-3 border-zink">
                <img
                  src="https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=1000&q=85"
                  alt="Cosplay Contest en el escenario de COMICVERSE"
                  loading="lazy"
                  className="w-full h-full object-cover filter contrast-125"
                />
                <div className="absolute top-3 right-3 bg-zyellow text-zink border-2 border-zink px-3 py-1 font-comic text-xl uppercase rotate-6 shadow-ink-sm">
                  ¡100% HANDMADE!
                </div>
              </div>
              <div className="pt-4 text-center">
                <div className="font-display text-3xl text-zink uppercase">
                  CONCURSOS · DESFILES · PHOTOCALLS
                </div>
                <div className="font-marker text-sm text-zred mt-0.5">
                  ★ ¡Apúntate solo o con tu crew!
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
