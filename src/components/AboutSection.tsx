'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Users, Gamepad2, Palette } from 'lucide-react';
import { HandDrawnStarSvg } from './FanzineIllustrations';

export const AboutSection: React.FC = () => {
  const highlights = [
    {
      icon: Layers,
      code: '08 ZONAS',
      title: 'Fanzines, Cómic & Manga',
      desc: 'Desde autoedición underground y serigrafía hasta manga, rol y coleccionismo.',
      bg: 'bg-zyellow',
      rotate: '-rotate-1',
    },
    {
      icon: Palette,
      code: 'ARTIST ALLEY',
      title: 'Tinta Fresca en Directo',
      desc: 'Mesas de ilustradores dibujando en vivo, murales de street art y fanzines.',
      bg: 'bg-zpink',
      rotate: 'rotate-1',
    },
    {
      icon: Users,
      code: 'COMUNIDAD',
      title: 'Escenarios, Cosplay & Charlas',
      desc: 'Encuentros sin filtros con autores, pasarelas DIY y batallas de dibujantes.',
      bg: 'bg-zlime',
      rotate: 'rotate-1',
    },
    {
      icon: Gamepad2,
      code: 'ARCADE & INDIE',
      title: 'Videojuegos Indie & Retro',
      desc: 'Estudios independientes mostrando sus juegos, máquinas arcade y torneos.',
      bg: 'bg-zpaper',
      rotate: '-rotate-1',
    },
  ];

  return (
    <section
      id="el-evento"
      aria-labelledby="about-event-heading"
      className="py-20 lg:py-32 bg-zink text-zpaper bg-ink-dots border-b-4 border-zink relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Top Zine Cutout Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-14 border-b-2 border-dashed border-zpaper/30 font-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-zred text-zpaper border-2 border-zpaper font-extrabold -rotate-2">
              MANIFIESTO FANZINE #01
            </span>
            <span className="text-zyellow uppercase tracking-[0.18em] font-bold">
              COMICS WITHOUT RULES! // CULTURA INDEPENDIENTE
            </span>
          </div>
          <span className="font-marker text-base text-zpink">
            &quot;ARTISTS. FREAKS. COLLECTORS.&quot;
          </span>
        </div>

        {/* Asymmetric Analog Zine Collage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 6 Columns: Paper Cutout Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-7"
          >
            {/* Giant Expressive Display Typography */}
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 bg-zlime text-zink font-comic text-xl tracking-wider uppercase rotate-1">
                ¡OLVIDA LAS FERIAS ABURRIDAS!
              </span>
              <h2
                id="about-event-heading"
                className="font-display text-5xl sm:text-6xl xl:text-7xl uppercase tracking-tight text-zpaper leading-[0.9]"
              >
                MUCHO MÁS QUE{' '}
                <span className="inline-block bg-zyellow text-zink px-3 py-0.5 border-3 border-zpaper -rotate-1 mt-1">
                  UNA FERIA.
                </span>
              </h2>
            </div>

            {/* Taped Paper Note with Required Text */}
            <div className="relative bg-zpaper text-zink p-6 sm:p-8 border-4 border-zink shadow-paper rotate-1">
              <div
                aria-hidden="true"
                className="masking-tape absolute -top-4 left-1/3 w-28 h-7 -rotate-3"
              />
              <p className="font-sans text-lg sm:text-xl font-bold leading-snug">
                Un espacio donde los universos imaginarios cobran vida. Un punto de encuentro para
                fans, artistas, coleccionistas, creadores y amantes de la cultura pop.
              </p>
              <p className="mt-4 font-sans text-sm sm:text-base text-zink/80 leading-relaxed">
                Nacido del espíritu de los fanzines grapados a mano, las tiendas de cómics de barrio
                y la cultura skate y callejera. Aquí vienes a mancharte los dedos de tinta, descubrir
                autores cara a cara y celebrar el arte sin etiquetas.
              </p>
            </div>

            {/* 4 Colored Paper Cutout Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((h) => {
                const IconComp = h.icon;
                return (
                  <div
                    key={h.title}
                    className={`${h.bg} ${h.rotate} text-zink border-3 border-zink p-4 shadow-paper transition-transform hover:rotate-0`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-extrabold bg-zink text-zpaper px-2 py-0.5">
                        {h.code}
                      </span>
                      <IconComp className="w-5 h-5 text-zink" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl text-zink tracking-wide uppercase">
                      {h.title}
                    </h3>
                    <p className="font-sans text-xs text-zink/85 font-medium mt-1 leading-relaxed">
                      {h.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right 6 Columns: Hand-Cut Zine & Polaroid Collage Wall */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-5 items-center">
            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="col-span-12 sm:col-span-7 bg-zpaper text-zink p-3 pb-10 border-4 border-zink shadow-yellow -rotate-2 relative"
            >
              <div
                aria-hidden="true"
                className="masking-tape absolute -top-3.5 left-8 w-24 h-7 rotate-6 z-10"
              />
              <div className="aspect-[4/4.2] overflow-hidden border-2 border-zink">
                <img
                  src="https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=900&q=85"
                  alt="Cómics, fanzines y novelas gráficas en el festival"
                  loading="lazy"
                  className="w-full h-full object-cover filter contrast-125"
                />
              </div>
              <figcaption className="mt-3 font-marker text-base text-zink text-center">
                ★ Viñetas, Fanzines &amp; Tinta Libre
              </figcaption>
            </motion.figure>

            <div className="col-span-12 sm:col-span-5 flex flex-col gap-6">
              <motion.figure
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="bg-zpink text-zink p-3 pb-8 border-4 border-zink shadow-paper rotate-3 relative"
              >
                <div className="h-40 overflow-hidden border-2 border-zink">
                  <img
                    src="https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=800&q=85"
                    alt="Cultura Cosplay DIY en el escenario"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 font-comic text-xl text-zink text-center uppercase">
                  COSPLAY DIY &amp; STREET
                </figcaption>
              </motion.figure>

              {/* Hand-Lettered Street Poster Stamp */}
              <div className="bg-zred text-zpaper p-5 border-4 border-zpaper -rotate-2 text-center space-y-1">
                <div className="flex justify-center">
                  <HandDrawnStarSvg className="w-7 h-7 text-zyellow" />
                </div>
                <div className="font-display text-3xl uppercase leading-none">
                  COMICS WITHOUT RULES!
                </div>
                <p className="font-mono text-[11px] text-zyellow uppercase">
                  ARTE HECHO POR HUMANOS
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
