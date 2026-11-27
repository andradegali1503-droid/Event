'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TICKET_TIERS } from '@/data/comicverseData';
import { useEventStore } from '@/store/useEventStore';
import { Ticket, CheckCircle2, Info, Sparkles, QrCode } from 'lucide-react';

export const TicketsSection: React.FC = () => {
  const openModal = useEventStore((s) => s.openModal);

  const ticketBgColors = [
    'bg-zpaper text-zink',
    'bg-zyellow text-zink',
    'bg-zpink text-zink',
    'bg-zlime text-zink',
  ];

  return (
    <section
      id="entradas"
      aria-labelledby="tickets-heading"
      className="cv-section-perf py-20 lg:py-32 bg-zink text-zpaper bg-ink-dots border-b-4 border-zink relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Top Chapter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-12 border-b-2 border-dashed border-zpaper/30 font-mono text-xs font-bold">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-zyellow text-zink border-2 border-zpaper uppercase -rotate-1">
              TAQUILLA CALLEJERA // RISOGRAPH PASSES
            </span>
            <span className="text-zpaper uppercase tracking-wider">
              ENTRADAS Y ABONOS DEL FESTIVAL
            </span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zpaper text-zink border-2 border-zink">
            <Info className="w-3.5 h-3.5 text-zred" aria-hidden="true" />
            <span>TARIFAS Y CUPOS CONECTADOS AL PROVEEDOR OFICIAL</span>
          </div>
        </div>

        {/* Exact Required Headline: "YOUR PASS TO ANOTHER UNIVERSE." */}
        <div className="max-w-3xl mb-14 space-y-4">
          <span className="font-marker text-xl text-zpink block">
            ★ ¡Consigue tu pase y ven a vivirlo en directo!
          </span>
          <h2
            id="tickets-heading"
            className="font-display text-5xl sm:text-6xl xl:text-7xl uppercase tracking-tight text-zpaper leading-[0.9]"
          >
            YOUR PASS TO{' '}
            <span className="inline-block bg-zred text-zpaper px-4 py-0.5 border-4 border-zpaper -rotate-1 mt-1">
              ANOTHER UNIVERSE.
            </span>
          </h2>
          <p className="font-sans text-base text-zpaper/85 leading-relaxed">
            Pases impresos al estilo de las entradas de conciertos independientes: elige tu entrada
            de día, abono completo de fin de semana, pase VIP o pack para tu grupo.
          </p>
        </div>

        {/* 4 Screen-Printed Perforated Festival Passes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 items-stretch">
          {TICKET_TIERS.map((tier, idx) => {
            const cardColor = ticketBgColors[idx % ticketBgColors.length];
            return (
              <motion.article
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`relative flex flex-col justify-between border-4 border-zpaper shadow-paper transition-transform ${cardColor} ${
                  tier.isRecommended ? 'lg:-translate-y-3 rotate-1' : '-rotate-1 hover:rotate-0'
                }`}
              >
                <div>
                  {/* Top Lanyard Slot & Stamp */}
                  <div className="pt-3 pb-2.5 px-5 bg-zink text-zpaper border-b-3 border-zink flex flex-col items-center">
                    <div
                      aria-hidden="true"
                      className="w-16 h-3 rounded-full bg-zpaper/20 border-2 border-zpaper/60 mb-2"
                    />
                    <div className="w-full flex items-center justify-between font-mono text-[10px] font-bold">
                      <span className="text-zyellow uppercase">{tier.badge}</span>
                      <span>PASS #0{idx + 1}</span>
                    </div>
                  </div>

                  {tier.isRecommended && (
                    <div className="bg-zred text-zpaper px-4 py-1.5 font-comic text-xl tracking-wider uppercase flex items-center justify-center gap-1.5 border-b-3 border-zink">
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                      <span>¡EL MÁS BUSCADO!</span>
                    </div>
                  )}

                  <div className="p-6">
                    <h3 className="font-display text-3xl text-zink uppercase tracking-wide leading-none">
                      {tier.name}
                    </h3>

                    {/* Uninvented Official Tariff Box */}
                    <div className="mt-4 p-3.5 bg-white border-3 border-zink shadow-ink-sm">
                      <div className="font-mono text-[10px] font-bold text-zink/70 uppercase">
                        TARIFA OFICIAL:
                      </div>
                      <div className="font-display text-2xl text-zred uppercase mt-0.5">
                        {tier.priceDisplay}
                      </div>
                      <div className="font-mono text-[10px] font-bold text-zblue mt-1">
                        ● {tier.availabilityStatus}
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 font-sans text-xs text-zink font-medium">
                      <div>
                        <strong className="font-mono uppercase bg-zink text-zpaper px-1.5 py-0.5 mr-1">
                          Validez:
                        </strong>
                        <span>{tier.validityDate}</span>
                      </div>
                      <div>
                        <strong className="font-mono uppercase">Condiciones: </strong>
                        <span>{tier.conditions}</span>
                      </div>
                    </div>

                    <ul className="mt-5 pt-4 border-t-2 border-dashed border-zink/35 space-y-2">
                      {tier.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 font-sans text-xs sm:text-sm font-semibold text-zink"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-zred shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Perforated Tear-Off Stub Footer */}
                <div className="relative bg-white pt-5 pb-6 px-6 border-t-3 border-dashed border-zink">
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold text-zink/70 mb-3">
                    <span className="flex items-center gap-1">
                      <QrCode className="w-3.5 h-3.5 text-zred" aria-hidden="true" />
                      TALÓN // ZINE-0{idx + 1}
                    </span>
                    <span>TAQUILLA OFICIAL</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal({ type: 'ticket', tierName: tier.name })}
                    className="zine-btn w-full min-h-[50px] px-5 py-3 bg-zred hover:bg-zyellow text-zpaper hover:text-zink font-display text-xl tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Ticket className="w-5 h-5" aria-hidden="true" />
                    <span>¡QUIERO ESTE PASE!</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
