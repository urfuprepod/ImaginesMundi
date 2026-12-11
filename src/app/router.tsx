import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import { Admin, AdminLogin, Main, TableFormPage, mockHomeSectionConfig } from "@pages";
import RequireAdmin from "./RequireAdmin";
import type { RouterConfig } from "@features";

const routeElements = {
    Main: <Main sectionConfig={mockHomeSectionConfig} />,
    Admin: <RequireAdmin><Admin /></RequireAdmin>,
    Article: <p>Страница статьи пока недоступна.</p>,
    TableForm: <TableFormPage />,
};

export const createAppRouter = (config: RouterConfig) => createBrowserRouter(
    [
        {
            element: <App routeConfig={config} />,
            children: [
                { path: "/backend", element: <AdminLogin /> },
                ...config.map(({ path, type }) => ({
                    path,
                    element: routeElements[type],
                })),
            ],
        },
    ],
    // { basename: "/imagines/" },
);
