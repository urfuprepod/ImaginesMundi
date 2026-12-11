import { apiClient } from "@shared";
import z from "zod";

const tableDataSchema = z.array(z.looseObject({ id: z.string().min(1) }));

export const getTableData = async (url: string, signal?: AbortSignal) => {
    const response = await apiClient.get<unknown>(url, { signal });
    return tableDataSchema.parse(response.data);
};
