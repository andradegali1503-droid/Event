'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEventStore } from '@/store/useEventStore';
import { SCHEDULE_ACTIVITIES } from '@/data/comicverseData';
import {
  X,
  Bookmark,
  Trash2,
  Ticket,
  Trophy,
  Store,
  CheckCircle2,
  AlertTriangle,
  Clock,
  MapPin,
} from 'lucide-react';

const cosplaySchema = z.object({
  participantName: z.string().min(2, 'Introduce tu nombre o alias cosplayer.'),
  email: z.string().email('Introduce un correo electrónico válido.'),
  characterAndSeries: z.string().min(2, 'Indica el personaje y universo que representas.'),
  category: z.string().min(1, 'Selecciona una categoría.'),
  acceptRules: z.boolean().refine((v) => v === true, {
    message: 'Debes aceptar las bases oficiales de participación.',
  }),
});

type CosplayFormValues = z.infer<typeof cosplaySchema>;

const exhibitorSchema = z.object({
  brandOrArtistName: z.string().min(2, 'Introduce el nombre de tu fanzine, editorial o estudio.'),
  contactEmail: z.string().email('Introduce un email de contacto válido.'),
  spaceType: z.string().min(1, 'Selecciona el tipo de espacio.'),
  portfolioOrWeb: z.string().min(3, 'Indica tu web, Instagram o enlace a portafolio.'),
  acceptTerms: z.boolean().refine((v) => v === true, {
    message: 'Debes aceptar la política de privacidad para solicitar mesa o stand.',
  }),
});

type ExhibitorFormValues = z.infer<typeof exhibitorSchema>;

export const InteractiveModals: React.FC = () => {
  const isAgendaDrawerOpen = useEventStore((s) => s.isAgendaDrawerOpen);
  const setAgendaDrawerOpen = useEventStore((s) => s.setAgendaDrawerOpen);
  const savedScheduleIds = useEventStore((s) => s.savedScheduleIds);
  const toggleSavedActivity = useEventStore((s) => s.toggleSavedActivity);
  const clearSavedActivities = useEventStore((s) => s.clearSavedActivities);

  const activeModal = useEventStore((s) => s.activeModal);
  const closeModal = useEventStore((s) => s.closeModal);

  const [cosplaySuccess, setCosplaySuccess] = useState(false);
  const [exhibitorSuccess, setExhibitorSuccess] = useState(false);
  const [ticketRedirectNotice, setTicketRedirectNotice] = useState(false);

  const cosplayForm = useForm<CosplayFormValues>({
    resolver: zodResolver(cosplaySchema),
    defaultValues: {
      participantName: '',
      email: '',
      characterAndSeries: '',
      category: 'Individual · Armadura & Props DIY',
      acceptRules: false,
    },
  });

  const exhibitorForm = useForm<ExhibitorFormValues>({
    resolver: zodResolver(exhibitorSchema),
    defaultValues: {
      brandOrArtistName: '',
      contactEmail: '',
      spaceType: 'Mesa Artist Alley / Fanzine Independiente',
      portfolioOrWeb: '',
      acceptTerms: false,
    },
  });

  const savedActivities = SCHEDULE_ACTIVITIES.filter((act) =>
    savedScheduleIds.includes(act.id)
  );

  return (
    <>
      {/* 1. MY SAVED AGENDA / RUTA FANZINERA DRAWER (JOURNEY 2) */}
      {isAgendaDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="agenda-drawer-title"
          className="fixed inset-0 z-50 bg-zink/75 backdrop-blur-sm flex justify-end"
          onClick={() => setAgendaDrawerOpen(false)}
        >
          <div
            className="bg-zpaper text-zink border-l-4 border-zink max-w-lg w-full h-full p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-paper-dots"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 mb-6 border-b-4 border-zink">
                <div className="flex items-center gap-2.5">
                  <Bookmark className="w-6 h-6 text-zred fill-zred" aria-hidden="true" />
                  <h2 id="agenda-drawer-title" className="font-display text-3xl text-zink uppercase">
                    MI RUTA DEL FESTIVAL ({savedActivities.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setAgendaDrawerOpen(false)}
                  aria-label="Cerrar Mi Ruta"
                  className="min-w-[44px] min-h-[44px] bg-zyellow border-3 border-zink text-zink flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {savedActivities.length === 0 ? (
                <div className="bg-white border-4 border-zink p-8 text-center space-y-4 shadow-ink">
                  <p className="font-display text-2xl text-zink uppercase">
                    AÚN NO HAS APUNTADO NINGUNA ACTIVIDAD
                  </p>
                  <p className="font-sans text-xs sm:text-sm font-medium text-zink/80">
                    Pásate por el Cartel de Horarios y pulsa en &quot;Apuntar en mi ruta&quot; para
                    montarte tu propio itinerario del fin de semana.
                  </p>
                  <a
                    href="#programa"
                    onClick={() => setAgendaDrawerOpen(false)}
                    className="zine-btn inline-block px-6 py-3 bg-zyellow text-zink font-mono text-xs font-extrabold uppercase"
                  >
                    IR AL CARTEL DE HORARIOS
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedActivities.map((act) => (
                    <div
                      key={act.id}
                      className="bg-white border-3 border-zink p-4 space-y-2 shadow-ink-sm -rotate-[0.5deg]"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                        <span className="px-2 py-0.5 bg-zyellow text-zink border border-zink">
                          {act.day}
                        </span>
                        <span className="px-2 py-0.5 bg-zred text-zpaper">{act.category}</span>
                      </div>
                      <h3 className="font-display text-2xl text-zink uppercase">
                        {act.title}
                      </h3>
                      <div className="font-mono text-xs font-bold text-zink/80 flex flex-wrap items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-zred" aria-hidden="true" />
                          {act.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-zblue" aria-hidden="true" />
                          {act.stage}
                        </span>
                      </div>
                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => toggleSavedActivity(act.id)}
                          className="font-mono text-xs font-extrabold text-zred hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Quitar de mi ruta</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {savedActivities.length > 0 && (
              <div className="pt-6 border-t-3 border-zink flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={clearSavedActivities}
                  className="font-mono text-xs font-bold text-zink/70 hover:text-zred underline cursor-pointer"
                >
                  Vaciar ruta
                </button>
                <a
                  href="#entradas"
                  onClick={() => setAgendaDrawerOpen(false)}
                  className="zine-btn px-6 py-3 bg-zred text-zpaper font-display text-lg tracking-wider uppercase"
                >
                  ¡QUIERO MI ENTRADA!
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. COSPLAY CONTEST REGISTRATION MODAL */}
      {activeModal?.type === 'cosplay' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cosplay-modal-title"
          className="fixed inset-0 z-50 bg-zink/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => {
            setCosplaySuccess(false);
            closeModal();
          }}
        >
          <div
            className="bg-zpaper text-zink border-4 border-zink shadow-ink-lg max-w-lg w-full p-6 sm:p-8 -rotate-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b-3 border-zink">
              <div className="flex items-center gap-2 px-2.5 py-1 bg-zred text-zpaper border-2 border-zink font-mono text-xs font-extrabold uppercase">
                <Trophy className="w-4 h-4" aria-hidden="true" />
                <span>FICHA DE INSCRIPCIÓN // COSPLAY CONTEST</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCosplaySuccess(false);
                  closeModal();
                }}
                aria-label="Cerrar inscripción Cosplay"
                className="w-10 h-10 bg-zyellow border-2 border-zink text-zink flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cosplaySuccess ? (
              <div className="p-6 bg-zlime border-3 border-zink text-center space-y-4 shadow-ink-sm">
                <CheckCircle2 className="w-12 h-12 text-zink mx-auto" aria-hidden="true" />
                <h3 className="font-display text-3xl text-zink uppercase">
                  ¡INSCRIPCIÓN APUNTADA!
                </h3>
                <p className="font-sans text-sm font-medium text-zink">
                  Hemos recibido tu ficha para el Cosplay Contest. Te enviaremos por correo el enlace
                  para subir tu pista de audio e imágenes de referencia del traje.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCosplaySuccess(false);
                    closeModal();
                  }}
                  className="zine-btn px-6 py-2.5 bg-zpaper text-zink font-mono text-xs font-extrabold uppercase cursor-pointer"
                >
                  CERRAR
                </button>
              </div>
            ) : (
              <form
                onSubmit={cosplayForm.handleSubmit(() => {
                  setCosplaySuccess(true);
                  cosplayForm.reset();
                })}
                noValidate
                className="space-y-4"
              >
                <h3 id="cosplay-modal-title" className="font-display text-3xl text-zink uppercase">
                  SUBE AL ESCENARIO COSPLAY
                </h3>

                <div>
                  <label
                    htmlFor="cosplay-name"
                    className="block font-mono text-xs font-extrabold text-zink uppercase mb-1"
                  >
                    Nombre o Alias Cosplayer *
                  </label>
                  <input
                    id="cosplay-name"
                    type="text"
                    {...cosplayForm.register('participantName')}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border-3 border-zink text-zink font-sans text-sm font-semibold"
                  />
                  {cosplayForm.formState.errors.participantName && (
                    <p role="alert" className="mt-1 font-mono text-xs font-bold text-zred flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{cosplayForm.formState.errors.participantName.message}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cosplay-email"
                    className="block font-mono text-xs font-extrabold text-zink uppercase mb-1"
                  >
                    Email de contacto *
                  </label>
                  <input
                    id="cosplay-email"
                    type="email"
                    {...cosplayForm.register('email')}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border-3 border-zink text-zink font-sans text-sm font-semibold"
                  />
                  {cosplayForm.formState.errors.email && (
                    <p role="alert" className="mt-1 font-mono text-xs font-bold text-zred flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{cosplayForm.formState.errors.email.message}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cosplay-char"
                    className="block font-mono text-xs font-extrabold text-zink uppercase mb-1"
                  >
                    Personaje y Cómic / Manga / Juego *
                  </label>
                  <input
                    id="cosplay-char"
                    type="text"
                    {...cosplayForm.register('characterAndSeries')}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border-3 border-zink text-zink font-sans text-sm font-semibold"
                  />
                  {cosplayForm.formState.errors.characterAndSeries && (
                    <p role="alert" className="mt-1 font-mono text-xs font-bold text-zred flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{cosplayForm.formState.errors.characterAndSeries.message}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cosplay-cat"
                    className="block font-mono text-xs font-extrabold text-zink uppercase mb-1"
                  >
                    Categoría *
                  </label>
                  <select
                    id="cosplay-cat"
                    {...cosplayForm.register('category')}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border-3 border-zink text-zink font-sans text-sm font-semibold"
                  >
                    <option value="Individual · Armadura & Props DIY">Individual · Armadura &amp; Props DIY</option>
                    <option value="Individual · Confección Textil">Individual · Confección Textil</option>
                    <option value="Performance Grupal">Performance Grupal</option>
                    <option value="Pasarela Libre (Sin competición)">Pasarela Libre</option>
                  </select>
                </div>

                <div>
                  <label className="flex items-start gap-2.5 font-sans text-xs font-semibold text-zink cursor-pointer">
                    <input
                      type="checkbox"
                      {...cosplayForm.register('acceptRules')}
                      className="mt-0.5 w-4 h-4 accent-zred"
                    />
                    <span>
                      He leído y acepto las bases de seguridad de props y participación en el
                      Cosplay Contest. *
                    </span>
                  </label>
                  {cosplayForm.formState.errors.acceptRules && (
                    <p role="alert" className="mt-1 font-mono text-xs font-bold text-zred">
                      {cosplayForm.formState.errors.acceptRules.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="zine-btn w-full min-h-[50px] bg-zyellow hover:bg-zlime text-zink font-display text-2xl tracking-wider uppercase cursor-pointer"
                >
                  ¡APUNTARME AL CONCURSO!
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 3. EXHIBITOR & ARTIST ALLEY STAND APPLICATION MODAL (JOURNEY 3) */}
      {activeModal?.type === 'exhibitor' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exhibitor-modal-title"
          className="fixed inset-0 z-50 bg-zink/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => {
            setExhibitorSuccess(false);
            closeModal();
          }}
        >
          <div
            className="bg-zpaper text-zink border-4 border-zink shadow-ink-lg max-w-lg w-full p-6 sm:p-8 rotate-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b-3 border-zink">
              <div className="flex items-center gap-2 px-2.5 py-1 bg-zblue text-zpaper border-2 border-zink font-mono text-xs font-extrabold uppercase">
                <Store className="w-4 h-4" aria-hidden="true" />
                <span>RESERVA DE MESA // ARTIST ALLEY &amp; EXPOSITORES</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setExhibitorSuccess(false);
                  closeModal();
                }}
                aria-label="Cerrar solicitud de expositor"
                className="w-10 h-10 bg-zyellow border-2 border-zink text-zink flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {exhibitorSuccess ? (
              <div className="p-6 bg-zlime border-3 border-zink text-center space-y-4 shadow-ink-sm">
                <CheckCircle2 className="w-12 h-12 text-zink mx-auto" aria-hidden="true" />
                <h3 className="font-display text-3xl text-zink uppercase">
                  ¡SOLICITUD ENVIADA AL EQUIPO DEL FESTIVAL!
                </h3>
                <p className="font-sans text-sm font-medium text-zink">
                  Hemos recibido tus datos. Te enviaremos el dossier con las medidas de las mesas de
                  fanzine, stands modulares y condiciones oficiales.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setExhibitorSuccess(false);
                    closeModal();
                  }}
                  className="zine-btn px-6 py-2.5 bg-zpaper text-zink font-mono text-xs font-extrabold uppercase cursor-pointer"
                >
                  CERRAR
                </button>
              </div>
            ) : (
              <form
                onSubmit={exhibitorForm.handleSubmit(() => {
                  setExhibitorSuccess(true);
                  exhibitorForm.reset();
                })}
                noValidate
                className="space-y-4"
              >
                <h3 id="exhibitor-modal-title" className="font-display text-3xl text-zink uppercase">
                  TRAE TU ARTE, FANZINE O TIENDA
                </h3>

                <div>
                  <label
                    htmlFor="ex-brand"
                    className="block font-mono text-xs font-extrabold text-zink uppercase mb-1"
                  >
                    Nombre de Fanzine, Artista, Editorial o Tienda *
                  </label>
                  <input
                    id="ex-brand"
                    type="text"
                    {...exhibitorForm.register('brandOrArtistName')}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border-3 border-zink text-zink font-sans text-sm font-semibold"
                  />
                  {exhibitorForm.formState.errors.brandOrArtistName && (
                    <p role="alert" className="mt-1 font-mono text-xs font-bold text-zred">
                      {exhibitorForm.formState.errors.brandOrArtistName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="ex-email"
                    className="block font-mono text-xs font-extrabold text-zink uppercase mb-1"
                  >
                    Email de Contacto *
                  </label>
                  <input
                    id="ex-email"
                    type="email"
                    {...exhibitorForm.register('contactEmail')}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border-3 border-zink text-zink font-sans text-sm font-semibold"
                  />
                  {exhibitorForm.formState.errors.contactEmail && (
                    <p role="alert" className="mt-1 font-mono text-xs font-bold text-zred">
                      {exhibitorForm.formState.errors.contactEmail.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="ex-space"
                    className="block font-mono text-xs font-extrabold text-zink uppercase mb-1"
                  >
                    Tipo de Espacio *
                  </label>
                  <select
                    id="ex-space"
                    {...exhibitorForm.register('spaceType')}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border-3 border-zink text-zink font-sans text-sm font-semibold"
                  >
                    <option value="Mesa Artist Alley / Fanzine Independiente">
                      Mesa Artist Alley / Fanzine Independiente
                    </option>
                    <option value="Stand Comercial (Editorial / Tienda)">
                      Stand Comercial (Editorial / Tienda)
                    </option>
                    <option value="Espacio Indie Gaming / Colectivo Cultural">
                      Espacio Indie Gaming / Colectivo Cultural
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ex-web"
                    className="block font-mono text-xs font-extrabold text-zink uppercase mb-1"
                  >
                    Instagram, Portafolio o Web *
                  </label>
                  <input
                    id="ex-web"
                    type="text"
                    placeholder="@tu_arte o https://..."
                    {...exhibitorForm.register('portfolioOrWeb')}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border-3 border-zink text-zink font-sans text-sm font-semibold"
                  />
                  {exhibitorForm.formState.errors.portfolioOrWeb && (
                    <p role="alert" className="mt-1 font-mono text-xs font-bold text-zred">
                      {exhibitorForm.formState.errors.portfolioOrWeb.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-2.5 font-sans text-xs font-semibold text-zink cursor-pointer">
                    <input
                      type="checkbox"
                      {...exhibitorForm.register('acceptTerms')}
                      className="mt-0.5 w-4 h-4 accent-zred"
                    />
                    <span>
                      Acepto la Política de Privacidad para recibir el dossier de participación. *
                    </span>
                  </label>
                  {exhibitorForm.formState.errors.acceptTerms && (
                    <p role="alert" className="mt-1 font-mono text-xs font-bold text-zred">
                      {exhibitorForm.formState.errors.acceptTerms.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="zine-btn w-full min-h-[50px] bg-zyellow hover:bg-zpink text-zink font-display text-2xl tracking-wider uppercase cursor-pointer"
                >
                  SOLICITAR MESA / DOSSIER
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 4. TICKET PROVIDER CONNECTION MODAL (JOURNEY 1) */}
      {activeModal?.type === 'ticket' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ticket-modal-title"
          className="fixed inset-0 z-50 bg-zink/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => {
            setTicketRedirectNotice(false);
            closeModal();
          }}
        >
          <div
            className="bg-zpaper text-zink border-4 border-zink shadow-ink-lg max-w-lg w-full p-6 sm:p-8 -rotate-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b-3 border-zink">
              <div className="flex items-center gap-2 px-2.5 py-1 bg-zyellow text-zink border-2 border-zink font-mono text-xs font-extrabold uppercase">
                <Ticket className="w-4 h-4" aria-hidden="true" />
                <span>TAQUILLA OFICIAL DEL FESTIVAL</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTicketRedirectNotice(false);
                  closeModal();
                }}
                aria-label="Cerrar taquilla"
                className="w-10 h-10 bg-white border-2 border-zink text-zink flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <span className="px-3 py-1 bg-zred text-zpaper font-mono text-xs font-bold uppercase inline-block">
                PASE SELECCIONADO
              </span>
              <h3 id="ticket-modal-title" className="font-display text-3xl text-zink uppercase">
                {activeModal.tierName}
              </h3>
              <p className="font-sans text-sm font-medium text-zink/85 leading-relaxed">
                Siguiendo la política de transparencia del evento, los precios finales, cupos y
                emisión de entradas se conectan directamente con la plataforma oficial de ticketing
                del organizador.
              </p>

              {ticketRedirectNotice ? (
                <div className="p-4 bg-zyellow border-3 border-zink space-y-2 shadow-ink-sm">
                  <div className="font-mono text-xs text-zink font-extrabold uppercase">
                    ● CONECTOR DE TICKETING LISTO
                  </div>
                  <p className="font-sans text-xs font-semibold text-zink">
                    Configura la variable `NEXT_PUBLIC_TICKETING_PROVIDER_URL` con la URL oficial de
                    la ticketera del festival para redirigir al asistente al pago seguro.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setTicketRedirectNotice(true)}
                  className="zine-btn w-full min-h-[54px] bg-zred hover:bg-zyellow text-zpaper hover:text-zink font-display text-2xl tracking-wider uppercase cursor-pointer"
                >
                  CONTINUAR A LA TAQUILLA OFICIAL
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
