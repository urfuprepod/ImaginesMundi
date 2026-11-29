import { create } from "zustand";

interface AdminFilesStore {
    activeFilesId: string[];
    makeFilesActive: (ids: string | string[]) => void;
    removeFilesFromActive: (ids: string[]) => void;
}

export const useAdminFiles = create<AdminFilesStore>()((set) => ({
    activeFilesId: [],
    removeFilesFromActive: (removedIds) => {
        set(({ activeFilesId }) => ({
            activeFilesId: activeFilesId.filter(
                (el) => !removedIds.includes(el),
            ),
        }));
    },
    makeFilesActive: (ids) => {
        const activeFilesId = Array.isArray(ids) ? ids : [ids];
        set({ activeFilesId });
    },
}));
