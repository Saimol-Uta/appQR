import { NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface TableRowContext<TRow> {
    $implicit: TRow;
    row: TRow;
}

export interface TableAction<TRow> {
    id: string;
    label: string;
    icon?: 'view' | 'edit';
    className?: string;
    routerLink?: (row: TRow) => string | readonly unknown[];
    ariaLabel?: (row: TRow) => string;
    onClick?: (row: TRow) => void;
}

export interface TableColumn<TRow extends object> {
    id: string;
    header: string;
    field?: keyof TRow;
    value?: (row: TRow) => unknown;
    headerClass?: string;
    cellClass?: string;
    template?: TemplateRef<TableCellContext<TRow>> | null;
}

export interface TableCellContext<TRow extends object> {
    $implicit: TRow;
    row: TRow;
    value: unknown;
    column: TableColumn<TRow>;
}

@Component({
    selector: 'app-table',
    imports: [NgTemplateOutlet, RouterLink],
    templateUrl: './table.html',
    styleUrl: './table.css',
})
export class TableComponent<TRow extends object = object> {
    readonly ariaLabel = input('Tabla de datos');
    readonly emptyMessage = input('No hay registros para mostrar.');
    readonly actionsHeader = input('Acciones');
    readonly rows = input.required<readonly TRow[]>();
    readonly columns = input.required<readonly TableColumn<TRow>[]>();
    readonly actions = input<readonly TableAction<TRow>[]>([]);
    readonly actionsTemplate = input<TemplateRef<TableRowContext<TRow>> | null>(null);
    readonly trackBy = input<(index: number, row: TRow) => unknown>((index) => index);

    hasActionsColumn(): boolean {
        return !!this.actionsTemplate() || this.actions().length > 0;
    }

    resolveTrackBy(index: number, row: TRow): unknown {
        return this.trackBy()(index, row);
    }

    resolveCellValue(column: TableColumn<TRow>, row: TRow): unknown {
        if (column.value) {
            return column.value(row);
        }

        if (column.field) {
            return row[column.field as keyof TRow] ?? '';
        }

        return '';
    }

    buildCellContext(column: TableColumn<TRow>, row: TRow): TableCellContext<TRow> {
        return {
            $implicit: row,
            row,
            value: this.resolveCellValue(column, row),
            column,
        };
    }

    buildRowContext(row: TRow): TableRowContext<TRow> {
        return {
            $implicit: row,
            row,
        };
    }

    resolveActionClass(action: TableAction<TRow>): string {
        const baseClass =
            'inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-accent/20 px-3 py-1.5 text-xs font-semibold text-accent no-underline transition-all duration-150 hover:bg-accent/5 hover:text-accent-hover';

        return action.className ? `${baseClass} ${action.className}` : baseClass;
    }

    resolveActionAriaLabel(action: TableAction<TRow>, row: TRow): string {
        return action.ariaLabel ? action.ariaLabel(row) : action.label;
    }

    resolveActionLink(action: TableAction<TRow>, row: TRow): string | readonly unknown[] | null {
        return action.routerLink ? action.routerLink(row) : null;
    }

    runAction(action: TableAction<TRow>, row: TRow): void {
        if (action.onClick) {
            action.onClick(row);
        }
    }

    resolveHeaderClass(column: TableColumn<TRow>): string {
        const baseClass = 'px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-text-muted';
        return column.headerClass ? `${baseClass} ${column.headerClass}` : baseClass;
    }

    resolveCellClass(column: TableColumn<TRow>): string {
        const baseClass = 'px-5 py-3.5';
        return column.cellClass ? `${baseClass} ${column.cellClass}` : `${baseClass} text-sm text-text-primary`;
    }
}
