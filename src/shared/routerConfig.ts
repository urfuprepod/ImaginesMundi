import type { RouterConfig } from "../features/monaco";

export const mockRouterConfig = [
    { label: "Главная", path: "/", type: "Main" },
    { label: "Выпуски", path: "/issues", type: "TableForm" },
    { label: "Администратор", path: "/admin", type: "Admin" },
] satisfies RouterConfig;
