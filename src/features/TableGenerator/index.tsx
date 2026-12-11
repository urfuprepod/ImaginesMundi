import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
    flexRender,
    getCoreRowModel,
    useReactTable,
    type ColumnDef,
} from "@tanstack/react-table";
import type { TableFormConfig } from "../monaco";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@shared";
import { cn } from "@utils";
import TableCellContent from "./TableCell";

export type RowData = Record<string, unknown>;

const rowActionsColumnId = "__row_actions";

type TableGeneratorProps = {
    columns: TableFormConfig["columns"];
    data: RowData[];
    renderRowActions?: (row: RowData) => ReactNode;
};

const TableGenerator = ({ columns, data, renderRowActions }: TableGeneratorProps) => {
    const columnDefs = useMemo(() => {
        const definitions: ColumnDef<RowData>[] = columns.map(({ id, label, settings }) => ({
            id,
            header: label,
            accessorFn: row => row[id],
            cell: ({ getValue }) => <TableCellContent value={getValue()} settings={settings} />,
        }));

        if (renderRowActions) {
            definitions.push({
                id: rowActionsColumnId,
                header: "Действия",
                cell: ({ row }) => renderRowActions(row.original),
            });
        }

        return definitions;
    }, [columns, renderRowActions]);
    const tableRef = useRef<HTMLTableElement>(null);
    const [measuredLayout, setMeasuredLayout] = useState<{
        columns: ColumnDef<RowData>[];
        widths: number[];
    }>();
    const columnWidths = measuredLayout?.columns === columnDefs ? measuredLayout.widths : undefined;
    const hasRows = data.length > 0;

    useLayoutEffect(() => {
        if (!hasRows || columnWidths) return;

        const headerCells = tableRef.current?.tHead?.rows[0]?.cells;
        if (!headerCells?.length) return;

        const widths = Array.from(headerCells, (cell) => cell.getBoundingClientRect().width);
        const totalWidth = widths.reduce((sum, width) => sum + width, 0);
        if (totalWidth === 0) return;

        setMeasuredLayout({
            columns: columnDefs,
            widths: widths.map((width) => width / totalWidth * 100),
        });
    }, [columnDefs, columnWidths, hasRows]);

    const table = useReactTable({
        columns: columnDefs,
        data,
        getCoreRowModel: getCoreRowModel(),
    });
    const { rows } = table.getRowModel();

    if (columns.length === 0) return <p className="text-paragraph">Колонки таблицы не настроены.</p>;

    return (
        <div className="overflow-hidden rounded-lg border-2 border-border/70 bg-white">
            <Table
                ref={tableRef}
                className={`${columnWidths ? "table-fixed" : "table-auto"} border-collapse text-[length:var(--text-paragraph)] leading-normal font-medium wrap-anywhere text-text-primary`}
            >
                {columnWidths && (
                    <colgroup>
                        {table.getAllLeafColumns().map((column, index) => (
                            <col key={column.id} style={{ width: `${columnWidths[index]}%` }} />
                        ))}
                    </colgroup>
                )}
                <TableHeader className="border-b-2 border-border/70 bg-gg">
                    {table.getHeaderGroups().map(group => (
                        <TableRow key={group.id} className="hover:bg-gg">
                            {group.headers.map(header => (
                                <TableHead
                                    key={header.id}
                                    scope="col"
                                    className={cn(
                                        "border-x border-border/40 px-5 py-3 text-left font-semibold whitespace-normal first:border-l-0 last:border-r-0",
                                        header.column.id === rowActionsColumnId && "w-[9rem] px-3 text-center",
                                    )}
                                >
                                    {flexRender(header.column.columnDef.header, header.getContext())}
                                </TableHead>
                            ))}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {rows.map(row => (
                        <TableRow key={row.id} className="border-border/30 hover:bg-gg/70">
                            {row.getVisibleCells().map(cell => (
                                <TableCell
                                    key={cell.id}
                                    className={cn(
                                        "border-x border-border/30 px-5 py-3 whitespace-normal first:border-l-0 last:border-r-0",
                                        cell.column.id === rowActionsColumnId && "px-3 py-1 text-center",
                                    )}
                                >
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                    {rows.length === 0 && (
                        <TableRow className="hover:bg-white">
                            <TableCell colSpan={columnDefs.length} className="p-6 text-center">Нет данных.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
};

export default TableGenerator;
