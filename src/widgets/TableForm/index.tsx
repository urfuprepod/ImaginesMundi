import { Pencil } from "lucide-react";
import { useCallback, useState } from "react";
import type { FormConfig, FormValues, RowData } from "@features";
import { useAuthStore } from "@shared";
import TableView, { tableDataQueryKey } from "../TableView";
import TableFormHeader from "./TableFormHeader";
import TableFormModal from "./TableFormModal";
import { closeButtonClassName } from "./constants";
import { useTableFormConfig } from "./useTableFormConfig";

type TableFormProps = {
    instanceId: string;
};

type EditSelection = {
    instanceId: string;
    id: string;
    row: RowData;
};

const getRowId = (row: RowData) => {
    const { id } = row;
    if (typeof id === "number" && Number.isFinite(id)) return String(id);
    if (typeof id === "string" && id.trim() && id !== "." && id !== "..") return id;
};

const isRecord = (value: unknown): value is RowData =>
    typeof value === "object" && value !== null && !Array.isArray(value);

const getFormDefaults = (fields: FormConfig["fields"], row: RowData): FormValues =>
    Object.fromEntries(fields.map(field => {
        const value = row[field.name];
        if (field.type === "repeater") {
            const items = Array.isArray(value) ? value.filter(isRecord) : [];
            return [field.name, items.map(item => getFormDefaults(field.props.fields, item))];
        }

        const isScalar = typeof value === "string" || typeof value === "number" || typeof value === "boolean";
        return [field.name, isScalar ? String(value) : ""];
    }));

const TableForm = ({ instanceId }: TableFormProps) => {
    const isAdmin = useAuthStore(state => state.isAdmin);
    const [openForInstance, setOpenForInstance] = useState<string | null>(null);
    const [editSelection, setEditSelection] = useState<EditSelection | null>(null);
    const { data, isPending, isError } = useTableFormConfig(instanceId);

    const renderEditButton = useCallback((row: RowData) => {
        const id = getRowId(row);
        if (id === undefined) return null;

        return (
            <button
                type="button"
                aria-label="Редактировать"
                title="Редактировать"
                className={closeButtonClassName}
                onClick={() => setEditSelection({ instanceId, id, row })}
            >
                <Pencil size={20} aria-hidden="true" />
            </button>
        );
    }, [instanceId]);

    if (!instanceId.trim() || isError)
        return <p role="alert">Не удалось загрузить конфигурацию таблицы.</p>;
    if (isPending) return <p role="status">Загрузка конфигурации таблицы…</p>;

    const createForm = isAdmin ? data.forms?.new_form : undefined;
    const editForm = isAdmin ? data.forms?.form_edit : undefined;
    const selected = editSelection?.instanceId === instanceId ? editSelection : null;
    const dataKey = tableDataQueryKey(data.table.actions.data);
    const closeForm = () => setOpenForInstance(null);

    return (
        <div className="flex flex-col gap-4">
            {createForm && (
                <TableFormHeader onAdd={() => setOpenForInstance(instanceId)} />
            )}
            <TableView config={data.table} renderRowActions={editForm ? renderEditButton : undefined} />
            {createForm && (
                <TableFormModal
                    key={instanceId}
                    config={createForm}
                    dataKey={dataKey}
                    isOpen={openForInstance === instanceId}
                    onClose={closeForm}
                />
            )}
            {editForm && selected && (
                <TableFormModal
                    key={`edit-${instanceId}-${selected.id}`}
                    config={{
                        ...editForm,
                        actions: editForm.actions.map(action => ({
                            ...action,
                            link: action.link.replaceAll("{id}", encodeURIComponent(selected.id)),
                        })),
                    }}
                    dataKey={dataKey}
                    defaultValues={getFormDefaults(editForm.fields, selected.row)}
                    isOpen
                    onClose={() => setEditSelection(null)}
                />
            )}
        </div>
    );
};

export default TableForm;
