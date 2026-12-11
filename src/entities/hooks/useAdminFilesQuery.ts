import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@shared";
import { StoredFileSchema } from "@features";
import { mockAdminImages } from "../api/mockAdminImages";

export type AdminFile = ReturnType<typeof StoredFileSchema.parse>;

export const useAdminFilesQuery = (categoryId: string) =>
    useQuery({
        queryKey: ["admin-files", categoryId],
        queryFn: async ({ signal }) => {
            if (import.meta.env.DEV && categoryId === "images") {
                return mockAdminImages;
            }

            const { data } = await apiClient.get<unknown>("/api/files", {
                params: { categoryId },
                signal,
            });

            return StoredFileSchema.array().parse(data);
        },
    });
