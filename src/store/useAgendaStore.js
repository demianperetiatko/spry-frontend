import { create } from 'zustand';

export const useAgendaStore = create((set) => ({
    isLoading: false,

    showMeeting: false,
    needsUpdate: true,

    setLoading: (status) => set({ isLoading: status }),

    toggleShowMeeting: () => set((state) => ({ showMeeting: !state.showMeeting })),
    setNeedsUpdate: (status) => set({ needsUpdate: status }),
}));
