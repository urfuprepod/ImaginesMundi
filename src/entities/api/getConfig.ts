import type { FormConfig, TableFormConfig } from "../../features/monaco";

export const mockIssuesTableConfig = {
    title: "Выпуски",
    type: "table_form",
    columns: [
        { label: "Название", id: "title" },
        { label: "Описание", id: "description" },
        { label: "Авторы", id: "authors", settings: { type: "array", template: "" } },
    ],
    actions: { data: "/api/issues" },
    links: { new_form: "issue-create", form_edit: "issue-edit" },
} satisfies TableFormConfig;

const mockConfigs = new Map<string, TableFormConfig | FormConfig>([
    ["issues", mockIssuesTableConfig],
    ["issue-create", {
        title: "Добавить выпуск",
        type: "form",
        fields: [{ required: true, label: "Название", type: "text", name: "title" }],
        actions: [{ text: "Создать", type: "submit", method: "PUT", link: "/api/issues" }],
    }],
    ["issue-edit", {
        title: "Редактировать выпуск",
        type: "form",
        fields: [{ required: true, label: "Название", type: "text", name: "title" }],
        actions: [{ text: "Сохранить", type: "submit", method: "PATCH", link: "/api/issues/{id}" }],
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
