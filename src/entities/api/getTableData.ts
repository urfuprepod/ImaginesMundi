import axios from "axios";
import z from "zod";

const tableDataSchema = z.array(z.record(z.string(), z.unknown()));

const mockIssues = [
    {
        id: "issue-1",
        title: "Морские пути раннего Нового времени",
        description: "Торговля, навигация и морские карты XVI–XVIII веков.",
        authors: ["Анна Воронцова", "Михаил Зорин"],
    },
    {
        id: "issue-2",
        title: "Город в архивных источниках",
        description: "Повседневная жизнь города по письмам, дневникам и планам.",
        authors: ["Елена Романова", "Павел Белов", "Ирина Соколова", "Алексей Орлов"],
    },
];

export const getTableData = async (url: string, signal?: AbortSignal) => {
    if (import.meta.env.DEV && url === "/api/issues") {
        return mockIssues;
    }

    const response = await axios.get<unknown>(url, { signal });
    return tableDataSchema.parse(response.data);
};
