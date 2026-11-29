import { useQuery } from "@tanstack/react-query";
import { getConfig } from "../../entities/api";
import { FormConfigSchema, TableFormConfigSchema } from "../../features/monaco";
import type { FormConfig, TableFormConfig } from "../../features/monaco";

type LinkedForms = {
    [Key in keyof NonNullable<TableFormConfig["links"]>]?: FormConfig;
};

export type TableFormQueryResult = {
    table: Omit<TableFormConfig, "links">;
    forms?: LinkedForms;
};

export const useTableFormConfig = (instanceId: string) => {
    return useQuery({
        queryKey: ["table-form-config", instanceId],
        enabled: instanceId.trim().length > 0,
        queryFn: async ({ signal }): Promise<TableFormQueryResult> => {
            const config = await getConfig(instanceId, signal);
            const { links, ...table } = TableFormConfigSchema.parse(config);

            if (!links) return { table };

            const getLinkedForm = async (reference?: string) => {
                if (!reference) return undefined;
                const config = await getConfig(reference, signal);
                return FormConfigSchema.parse(config);
            };

            const [newForm, editForm] = await Promise.all([
                getLinkedForm(links.new_form),
                getLinkedForm(links.form_edit),
            ]);

            return { table, forms: { new_form: newForm, form_edit: editForm } };
        },
    });
};
