import { create } from 'zustand';

export const useAgendaStore = create((set) => ({
    isOpen: false,
    isOpenDelete: false,
    agendaTemplateId: null,
    showMeeting: false,
    needsUpdate: true,
    toggleOpen: () => set((state) => ({ isOpen: !state.isOpen })),
    toggleOpenDelete: () => set((state) => ({ isOpenDelete: !state.isOpenDelete })),
    setAgendaTemplateId: (id) => set({ agendaTemplateId: id }),
    toggleShowMeeting: () => set((state) => ({ showMeeting: !state.showMeeting })),
    setNeedsUpdate: (status) => set({ needsUpdate: status }),
}));
