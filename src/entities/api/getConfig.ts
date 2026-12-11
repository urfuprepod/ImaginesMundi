import type { FormConfig, TableFormConfig } from "@features";

const tableEndpoint = (resource: string) => `/api/${resource}`;
const issuesEndpoint = tableEndpoint("issues");

export const mockIssuesTableConfig = {
    title: "Выпуски",
    type: "table_form",
    columns: [
        { label: "Название", id: "title" },
        { label: "Описание", id: "description" },
        { label: "Авторы", id: "authors", settings: { type: "array", template: "" } },
    ],
    actions: { data: issuesEndpoint },
    links: { new_form: "issue-create", form_edit: "issue-edit" },
} satisfies TableFormConfig;

const mockConfigs = new Map<string, TableFormConfig | FormConfig>([
    ["issues", mockIssuesTableConfig],
    ["authors", {
        title: "Авторы",
        type: "table_form",
        columns: [{ label: "Имя", id: "name" }],
        actions: { data: tableEndpoint("authors") },
    }],
    ["issue-create", {
        title: "Добавить выпуск",
        type: "form",
        fields: [{ required: true, label: "Название", type: "text", name: "title" }],
        actions: [{ text: "Создать", type: "submit", method: "PUT", link: issuesEndpoint }],
    }],
    ["issue-edit", {
        title: "Редактировать выпуск",
        type: "form",
        fields: [{ required: true, label: "Название", type: "text", name: "title" }],
        actions: [{ text: "Сохранить", type: "submit", method: "PATCH", link: `${issuesEndpoint}/{id}` }],
    }],
]);

export const getConfig = async (name: string, signal?: AbortSignal): Promise<unknown> => {
    signal?.throwIfAborted();

    const config = mockConfigs.get(name);
    if (!config) {
        throw new Error(`Конфигурация «${name}» не найдена.`);
    }

    return structuredClone(config);
};
