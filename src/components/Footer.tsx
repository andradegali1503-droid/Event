'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEventStore } from '@/store/useEventStore';
import { Send, CheckCircle2, AlertTriangle, ArrowUp, Sparkles } from 'lucide-react';

const newsletterSchema = z.object({
  email: z.string().email('Por favor, introduce un correo electrónico válido.'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Debes aceptar la política de privacidad para suscribirte.',
  }),
});

type NewsletterFormValues = z.infer<typeof newsletterSchema>;

export const Footer: React.FC = () => {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const openModal = useEventStore((s) => s.openModal);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: '',
      consent: false,
    },
  });

  const onSubmit = (data: NewsletterFormValues) => {
    setSubmittedEmail(data.email);
    reset();
  };

  return (
    <footer className="bg-zink text-zpaper pt-16 pb-12 border-t-4 border-zink">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b-2 border-dashed border-zpaper/25">
          {/* Col 1 (4 cols): Stamp Logo, Manifesto & Social Stickers */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-zred text-zpaper border-3 border-zpaper font-comic text-3xl flex items-center justify-center -rotate-6">
                CV!
              </div>
              <div>
                <span className="font-display text-3xl tracking-wider text-zpaper block leading-none">
                  COMIC<span className="text-zyellow">VERSE</span>
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-zpink uppercase font-bold">
                  FREESTYLE COMIC &amp; ZINE FESTIVAL
                </span>
              </div>
            </div>

            <p className="font-sans text-sm text-zpaper/80 leading-relaxed max-w-sm">
              Un festival de cómic creado por artistas para personas que aman el cómic, el manga, la
              autoedición y la cultura urbana.
            </p>

            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs font-bold">
              {['INSTAGRAM', 'TIKTOK', 'YOUTUBE', 'DISCORD', 'X / TWITTER'].map((net) => (
                <a
                  key={net}
                  href="#inicio"
                  className="px-3 py-1.5 bg-zpaper text-zink border-2 border-zink hover:bg-zyellow transition-colors"
                >
                  {net}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 (2 cols): Navegación */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-2xl text-zyellow uppercase tracking-wider">
              EL FESTIVAL
            </h3>
            <ul className="space-y-2 font-mono text-xs text-zpaper/85">
              <li>
                <a href="#inicio" className="hover:text-zyellow">
                  01. Portada
                </a>
              </li>
              <li>
                <a href="#el-evento" className="hover:text-zyellow">
                  02. Manifiesto
                </a>
              </li>
              <li>
                <a href="#actividades" className="hover:text-zyellow">
                  03. Zonas &amp; Barrios
                </a>
              </li>
              <li>
                <a href="#invitados" className="hover:text-zyellow">
                  04. Invitados
                </a>
              </li>
              <li>
                <a href="#programa" className="hover:text-zyellow">
                  05. Cartel / Horarios
                </a>
              </li>
              <li>
                <a href="#entradas" className="hover:text-zyellow">
                  06. Entradas
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 (2 cols): Expositores, Prensa y Contacto */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-2xl text-zpink uppercase tracking-wider">
              PARTICIPA
            </h3>
            <ul className="space-y-2 font-mono text-xs text-zpaper/85">
              <li>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'exhibitor' })}
                  className="hover:text-zyellow text-left cursor-pointer"
                >
                  Stands &amp; Editoriales
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'exhibitor' })}
                  className="hover:text-zyellow text-left cursor-pointer"
                >
                  Mesas Artist Alley / Fanzines
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'cosplay' })}
                  className="hover:text-zyellow text-left cursor-pointer"
                >
                  Cosplay Contest
                </button>
              </li>
              <li>
                <a href="#faq" className="hover:text-zyellow">
                  Prensa &amp; Medios
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-zyellow">
                  Preguntas Frecuentes (FAQ)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4 (4 cols): Fanzine Cutout Newsletter with React Hook Form + Zod */}
          <div className="lg:col-span-4 bg-zpaper text-zink border-4 border-zpaper p-6 space-y-4 rotate-1">
            <div className="flex items-center gap-2 font-mono text-xs text-zred uppercase font-extrabold">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>BOLETÍN FANZINERO // NEWSLETTER</span>
            </div>
            <p className="font-sans text-xs font-semibold text-zink/85 leading-relaxed">
              Apúntate para recibir el fanzine digital, confirmaciones de autores y apertura de
              mesas de Artist Alley.
            </p>

            {submittedEmail ? (
              <div
                role="status"
                className="p-4 bg-zlime border-3 border-zink text-zink space-y-2"
              >
                <div className="flex items-center gap-2 font-mono text-xs font-extrabold">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>¡TE HAS UNIDO AL CLUB!</span>
                </div>
                <p className="font-sans text-xs font-medium">
                  Hemos apuntado <strong>{submittedEmail}</strong> en nuestra lista de correo.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedEmail(null)}
                  className="font-mono text-[11px] font-bold text-zred underline cursor-pointer"
                >
                  Apuntar otro email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
                <div>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Tu correo electrónico
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="newsletter-email"
                      type="email"
                      placeholder="tu@correo.com"
                      {...register('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'newsletter-email-error' : undefined}
                      className="flex-1 min-h-[44px] px-3.5 py-2 bg-white border-3 border-zink font-sans text-xs font-bold text-zink"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="min-h-[44px] px-4 py-2 bg-zred hover:bg-zyellow text-zpaper hover:text-zink border-3 border-zink font-mono text-xs font-extrabold uppercase flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>FICHA</span>
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  {errors.email && (
                    <p
                      id="newsletter-email-error"
                      role="alert"
                      className="mt-1 font-mono text-[11px] font-bold text-zred flex items-center gap-1"
                    >
                      <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{errors.email.message}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-2.5 font-sans text-[11px] font-medium text-zink/85 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register('consent')}
                      className="mt-0.5 w-4 h-4 accent-zred"
                    />
                    <span>
                      Acepto la Política de Privacidad y recibir noticias del festival. *
                    </span>
                  </label>
                  {errors.consent && (
                    <p
                      role="alert"
                      className="mt-1 font-mono text-[11px] font-bold text-zred flex items-center gap-1"
                    >
                      <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{errors.consent.message}</span>
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-zpaper/70">
          <div>
            © {new Date().getFullYear()} COMICVERSE FREESTYLE FEST · HECHO CON TINTA Y AMOR AL CÓMIC.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#faq" className="hover:text-zyellow">
              Aviso Legal
            </a>
            <a href="#faq" className="hover:text-zyellow">
              Privacidad
            </a>
            <a href="#faq" className="hover:text-zyellow">
              Cookies
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Volver arriba"
              className="w-10 h-10 bg-zyellow text-zink border-2 border-zpaper flex items-center justify-center cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
