import { create } from 'zustand';
import {getRequest} from "utils/api";

export const useAgendaStore = create((set) => ({
    isLoading: false,
    setLoading: (status) => set({ isLoading: status }),

    agendaTemplates: [],
    fetchAgendaTemplates: async () => {
        set({ isLoading: true });
        try {
            const result = await getRequest("/agenda/");
            set({ agendaTemplates: result });
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            set({ isLoading: false });
        }
    },

    showMeeting: false,
    toggleShowMeeting: () => set((state) => ({ showMeeting: !state.showMeeting })),
}));
