import type { AdminFile } from "../hooks/useAdminFilesQuery";

export const mockAdminImages = [
    {
        name: "Морская карта.png",
        path: `${import.meta.env.BASE_URL}admin-demo/maritime-map.png`,
        extension: "png",
        size: 3849522,
        categoryId: "images",
    },
    {
        name: "Архивные книги.png",
        path: `${import.meta.env.BASE_URL}admin-demo/archive-books.png`,
        extension: "png",
        size: 2770840,
        categoryId: "images",
    },
] satisfies AdminFile[];
