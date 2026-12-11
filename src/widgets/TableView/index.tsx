import { useQuery } from "@tanstack/react-query";
import { getTableData } from "@entities";
import { TableGenerator, type TableFormConfig } from "@features";
import type { ComponentProps } from "react";

type TableViewProps = {
    config: Pick<TableFormConfig, "columns" | "actions">;
    renderRowActions?: ComponentProps<typeof TableGenerator>["renderRowActions"];
};

export const tableDataQueryKey = (url: string) => ["table-data", url] as const;

const TableView = ({ config, renderRowActions }: TableViewProps) => {
    const { actions: { data: dataUrl }, columns } = config;
    const { data, isPending, isError } = useQuery({
        queryKey: tableDataQueryKey(dataUrl),
        queryFn: ({ signal }) => getTableData(dataUrl, signal),
    });

    if (isPending) return <p role="status" className="text-paragraph">Загрузка данных таблицы…</p>;
    if (isError) return <p role="alert" className="text-paragraph">Не удалось загрузить данные таблицы.</p>;

    return <TableGenerator columns={columns} data={data} renderRowActions={renderRowActions} />;
};

export default TableView;
