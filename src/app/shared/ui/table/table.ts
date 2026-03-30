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

export interface TableIdentificationConfig<TRow extends object> {
    typeField: keyof TRow;
    valueField: keyof TRow;
    wrapperClass?: string;
    typeClass?: string;
    valueClass?: string;
}

export interface TableBadgeConfig<TRow> {
    text: (row: TRow) => string;
    className?: (row: TRow) => string;
    baseClass?: string;
}

export interface TableDotBadgeConfig<TRow> {
    text: (row: TRow) => string;
    className?: (row: TRow) => string;
    dotClassName?: (row: TRow) => string;
    baseClass?: string;
    dotBaseClass?: string;
}

export interface TableTitleSubtitleConfig<TRow> {
    title: (row: TRow) => string;
    subtitle?: (row: TRow) => string;
    titleClass?: string;
    subtitleClass?: string;
    wrapperClass?: string;
}

export interface TableColumn<TRow extends object> {
    id: string;
    header: string;
    field?: keyof TRow;
    value?: (row: TRow) => unknown;
    headerClass?: string;
    cellClass?: string;
    template?: TemplateRef<TableCellContext<TRow>> | null;
    identification?: TableIdentificationConfig<TRow>;
    badge?: TableBadgeConfig<TRow>;
    dotBadge?: TableDotBadgeConfig<TRow>;
    titleSubtitle?: TableTitleSubtitleConfig<TRow>;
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

    private readonly defaultIdentificationWrapperClass = 'flex items-center gap-2';
    private readonly defaultIdentificationTypeClass =
        'inline-flex items-center rounded-full bg-surface-alt px-2 py-0.5 text-[11px] font-semibold uppercase text-text-muted';
    private readonly defaultIdentificationValueClass = 'font-mono text-sm font-semibold tracking-wide text-text-primary';
    private readonly defaultBadgeBaseClass = 'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold';
    private readonly defaultDotBadgeBaseClass = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold';
    private readonly defaultDotBaseClass = 'h-1.5 w-1.5 shrink-0 rounded-full';
    private readonly defaultTitleClass = 'text-sm font-semibold text-text-primary';
    private readonly defaultSubtitleClass = 'text-xs text-text-muted';
    private readonly defaultTitleSubtitleWrapperClass = 'space-y-0.5';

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

    hasIdentificationRenderer(column: TableColumn<TRow>): boolean {
        return !!column.identification;
    }

    hasBadgeRenderer(column: TableColumn<TRow>): boolean {
        return !!column.badge;
    }

    hasDotBadgeRenderer(column: TableColumn<TRow>): boolean {
        return !!column.dotBadge;
    }

    hasTitleSubtitleRenderer(column: TableColumn<TRow>): boolean {
        return !!column.titleSubtitle;
    }

    resolveIdentificationWrapperClass(column: TableColumn<TRow>): string {
        return column.identification?.wrapperClass ?? this.defaultIdentificationWrapperClass;
    }

    resolveIdentificationTypeClass(column: TableColumn<TRow>): string {
        return column.identification?.typeClass ?? this.defaultIdentificationTypeClass;
    }

    resolveIdentificationValueClass(column: TableColumn<TRow>): string {
        return column.identification?.valueClass ?? this.defaultIdentificationValueClass;
    }

    resolveIdentificationType(column: TableColumn<TRow>, row: TRow): string {
        const field = column.identification?.typeField;
        if (!field) {
            return '';
        }

        return String(row[field] ?? '');
    }

    resolveIdentificationValue(column: TableColumn<TRow>, row: TRow): string {
        const field = column.identification?.valueField;
        if (!field) {
            return '';
        }

        return String(row[field] ?? '');
    }

    resolveBadgeText(column: TableColumn<TRow>, row: TRow): string {
        return column.badge ? column.badge.text(row) : '';
    }

    resolveBadgeClass(column: TableColumn<TRow>, row: TRow): string {
        const baseClass = column.badge?.baseClass ?? this.defaultBadgeBaseClass;
        const extraClass = column.badge?.className ? column.badge.className(row) : '';
        return extraClass ? `${baseClass} ${extraClass}` : baseClass;
    }

    resolveDotBadgeText(column: TableColumn<TRow>, row: TRow): string {
        return column.dotBadge ? column.dotBadge.text(row) : '';
    }

    resolveDotBadgeClass(column: TableColumn<TRow>, row: TRow): string {
        const baseClass = column.dotBadge?.baseClass ?? this.defaultDotBadgeBaseClass;
        const extraClass = column.dotBadge?.className ? column.dotBadge.className(row) : '';
        return extraClass ? `${baseClass} ${extraClass}` : baseClass;
    }

    resolveDotClass(column: TableColumn<TRow>, row: TRow): string {
        const baseClass = column.dotBadge?.dotBaseClass ?? this.defaultDotBaseClass;
        const extraClass = column.dotBadge?.dotClassName ? column.dotBadge.dotClassName(row) : '';
        return extraClass ? `${baseClass} ${extraClass}` : baseClass;
    }

    resolveTitleText(column: TableColumn<TRow>, row: TRow): string {
        return column.titleSubtitle ? column.titleSubtitle.title(row) : '';
    }

    resolveSubtitleText(column: TableColumn<TRow>, row: TRow): string {
        return column.titleSubtitle?.subtitle ? column.titleSubtitle.subtitle(row) : '';
    }

    resolveTitleClass(column: TableColumn<TRow>): string {
        return column.titleSubtitle?.titleClass ?? this.defaultTitleClass;
    }

    resolveSubtitleClass(column: TableColumn<TRow>): string {
        return column.titleSubtitle?.subtitleClass ?? this.defaultSubtitleClass;
    }

    resolveTitleSubtitleWrapperClass(column: TableColumn<TRow>): string {
        return column.titleSubtitle?.wrapperClass ?? this.defaultTitleSubtitleWrapperClass;
    }
}
