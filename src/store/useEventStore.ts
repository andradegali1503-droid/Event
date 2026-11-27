import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AudienceRole = 'ALL' | 'VISITANTE' | 'FAN' | 'EXPOSITOR';

interface EventState {
  savedScheduleIds: string[];
  toggleSavedActivity: (id: string) => void;
  clearSavedActivities: () => void;
  isAgendaDrawerOpen: boolean;
  setAgendaDrawerOpen: (open: boolean) => void;
  activeAudienceRole: AudienceRole;
  setActiveAudienceRole: (role: AudienceRole) => void;
  activeModal:
    | null
    | { type: 'cosplay' }
    | { type: 'exhibitor' }
    | { type: 'ticket'; tierName: string };
  openModal: (
    modal:
      | { type: 'cosplay' }
      | { type: 'exhibitor' }
      | { type: 'ticket'; tierName: string }
  ) => void;
  closeModal: () => void;
}

export const useEventStore = create<EventState>()(
  persist(
    (set) => ({
      savedScheduleIds: ['act-fri-01', 'act-sat-02'],
      toggleSavedActivity: (id) =>
        set((state) => ({
          savedScheduleIds: state.savedScheduleIds.includes(id)
            ? state.savedScheduleIds.filter((item) => item !== id)
            : [...state.savedScheduleIds, id],
        })),
      clearSavedActivities: () => set({ savedScheduleIds: [] }),
      isAgendaDrawerOpen: false,
      setAgendaDrawerOpen: (open) => set({ isAgendaDrawerOpen: open }),
      activeAudienceRole: 'ALL',
      setActiveAudienceRole: (role) => set({ activeAudienceRole: role }),
      activeModal: null,
      openModal: (modal) => set({ activeModal: modal }),
      closeModal: () => set({ activeModal: null }),
    }),
    {
      name: 'comicverse-agenda-storage',
      partialize: (state) => ({ savedScheduleIds: state.savedScheduleIds }),
    }
  )
);

