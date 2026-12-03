import {
  Component,
  computed,
  effect,
  inject,
  Injector,
  input,
  model,
  OnDestroy,
  signal,
  Signal,
  untracked,
} from '@angular/core';
import {
  ColDef as AgGridColDef,
  DragStoppedEvent,
  GridApi,
  GridOptions,
  IDatasource,
  Module,
  ModuleRegistry
} from '@ag-grid-community/core';
import { InfiniteRowModelModule } from '@ag-grid-community/infinite-row-model';
import {
  ColDef,
  ColDefWithExtra,
  ColumnSettings,
  DatatableColumn,
  DatatableFilter,
  DatatableSort,
  DatatableSource,
  GetRowsParams
} from '../models/models';
import { forkJoin, from, Observable, Subject, takeUntil } from 'rxjs';
import { ColumnSettingsModalComponent } from '../column-settings-modal/column-settings-modal.component';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { DatatableExportService } from '../services/datatable-export.service';
import { CustomDatepickerComponent } from '../components/custom-datepicker.component';
import { CellRendererComponent } from '../renderers/cell-renderer';
import { CsvExportModule } from '@ag-grid-community/csv-export';
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model';
import { TotalCountComponent } from '../total-count/total-count.component';
import { SpinnerComponent } from '@kotka/ui/components';
import { AgGridAngular } from '@ag-grid-community/angular';
import {
  getDefaultColumnSettings,
  getOrderAfterColumnMove,
  getProcessedColumns,
  getVisibleColDefs
} from '../services/datatable-column-utils';
import { DatatableSettingsStoreService } from '../services/datatable-settings-store.service';
import { DialogService, Logger } from '@kotka/ui/core';
import { isEqual } from 'lodash';
import { getCleanedColumnSettings } from '../services/datatable-settings-utls';

ModuleRegistry.registerModules([
  CsvExportModule,
  InfiniteRowModelModule,
  ClientSideRowModelModule,
]);

interface GridReadyEvent {
  type: string;
  api: GridApi;
}

@Component({
  selector: 'kui-datatable',
  templateUrl: './datatable.component.html',
  styleUrls: ['./datatable.component.scss'],
  imports: [TotalCountComponent, SpinnerComponent, AgGridAngular],
})
export class DatatableComponent implements OnDestroy {
  private modalService = inject(NgbModal);
  private datatableExportService = inject(DatatableExportService);
  private settingsStoreService = inject(DatatableSettingsStoreService);
  private injector = inject(Injector);
  private logger = inject(Logger);
  private dialogService = inject(DialogService);

  columns = input<DatatableColumn[] | undefined>(undefined);
  columnsLoading = input<boolean>(false);
  datasource = input<DatatableSource>();

  enableFileExport = input<boolean | undefined>(false);
  enableColumnSelection = input<boolean | undefined>(false);
  disableFilter = input<boolean | undefined>(false);

  settingsKey = input.required<string>();
  columnSettings = model<ColumnSettings | undefined>(undefined);
  filterModel = model<DatatableFilter | undefined>(undefined);
  sortModel = model<DatatableSort | undefined>(undefined);

  dataTypeName = input('item');
  dataTypeNamePlural = input<string>();

  defaultFilterModel = input<DatatableFilter>({});
  defaultSortModel = input<DatatableSort>([]);

  loading: Signal<boolean>;
  colDefs: Signal<ColDef[] | undefined>;
  defaultColDef: Signal<AgGridColDef>;

  totalCount = signal<number | undefined>(undefined);
  exportLoading = signal(false);
  dataLoadError = signal(false);

  gridOptions: GridOptions = {
    rowGroupPanelShow: 'always',
    enableBrowserTooltips: true,
    enableCellTextSelection: true,
    rowBuffer: 0,
    rowModelType: 'infinite',
    cacheOverflowSize: 2,
    maxConcurrentDatasourceRequests: 1,
    infiniteInitialRowCount: 1,
    maxBlocksInCache: 10
  };
  modules: Module[] = [InfiniteRowModelModule];
  components: Record<string, any> = {
    agDateInput: CustomDatepickerComponent,
  };

  private hasColDefs: Signal<boolean>;
  private allColumns: Signal<ColDefWithExtra[] | undefined>;
  private defaultColumnSettings: Signal<ColumnSettings | undefined>;
  private lockedColIds: Signal<string[] | undefined>;
  private rowHeight: Signal<number | undefined>;

  private gridDataSource: Signal<IDatasource | undefined>;
  private dataLoading = signal(false);

  private gridApi = signal<GridApi | undefined>(undefined);
  private modalRef?: NgbModalRef;
  private unsubscribe$ = new Subject<void>();

  constructor() {
    this.loading = computed(() => this.dataLoading() || this.columnsLoading());

    this.colDefs = computed(() =>
      getVisibleColDefs(this.allColumns(), this.columnSettings()),
    );

    this.defaultColDef = computed(() => ({
      flex: 1,
      resizable: true,
      minWidth: 120,
      sortable: true,
      filter: !this.disableFilter(),
      floatingFilter: !this.disableFilter(),
      suppressHeaderMenuButton: true,
      lockVisible: !this.enableColumnSelection(),
    }));

    this.allColumns = computed(() => getProcessedColumns(this.columns(), this.disableFilter()));

    this.defaultColumnSettings = computed(() =>
      getDefaultColumnSettings(this.allColumns(), this.enableColumnSelection()),
    );

    this.hasColDefs = computed(() => this.colDefs() !== undefined);

    this.lockedColIds = computed(() =>
      this.allColumns()
        ?.filter((col) => col.lockPosition)
        .map((col) => col.colId),
    );

    this.rowHeight = computed(
      () =>
        this.colDefs()?.reduce((minHeight, col) => {
          const rowHeight = col.cellRenderer?.getMinimumRowHeight?.();
          return rowHeight !== undefined
            ? Math.max(minHeight, rowHeight)
            : minHeight;
        }, 0) || undefined,
    );

    this.gridDataSource = computed(() => {
      const datasource = this.datasource();
      return this.hasColDefs() && datasource
        ? this.createGridDataSource(datasource)
        : undefined;
    });

    this.initEffects();
  }

  ngOnDestroy() {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
    this.modalRef?.close();
  }

  onGridReady(params: GridReadyEvent) {
    this.gridApi.set(params.api);
  }

  onFilterChanged() {
    const newFilterModel = this.gridApi()?.getFilterModel();
    if (!isEqual(newFilterModel, this.filterModel())) {
      this.filterModel.set(newFilterModel);
    }
  }

  onSortChanged() {
    const newSort = this.gridApi()
      ?.getColumnState()
      .filter((col) => !!col.sort)
      .map((col) => ({ colId: col.colId, sort: col.sort! }));

    if (!isEqual(newSort, this.sortModel())) {
      this.sortModel.set(newSort);
    }
  }

  onDragStopped(e: DragStoppedEvent) {
    const colId = e.target.attributes.getNamedItem('col-id')?.value;
    if (!colId) {
      return;
    }

    const currentVisible = this.getVisibleCols();

    this.columnSettings.update((columnSettings) =>
      columnSettings
        ? {
            selected: currentVisible,
            order: getOrderAfterColumnMove(
              columnSettings.order,
              columnSettings.selected,
              currentVisible,
              colId,
            ),
          }
        : undefined,
    );
  }

  openColumnSettingsModal() {
    const allColumns = this.allColumns();
    const columnSettings = this.columnSettings();
    const defaultColumnSettings = this.defaultColumnSettings();

    if (!allColumns || !columnSettings || !defaultColumnSettings) {
      return;
    }

    this.modalRef = this.modalService.open(ColumnSettingsModalComponent, {
      backdrop: 'static',
      size: 'md',
      modalDialogClass: 'scrollable-modal column-settings-modal',
    });

    this.modalRef.componentInstance.columns.set(allColumns);
    this.modalRef.componentInstance.settings.set(columnSettings);
    this.modalRef.componentInstance.defaultSettings.set(defaultColumnSettings);

    from(this.modalRef.result).subscribe({
      next: (settings) => {
        this.columnSettings.set(settings);
      },
      error: () => undefined,
    });
  }

  exportData() {
    const colDefs = this.colDefs();
    const datasource = this.datasource();
    const totalCount = this.totalCount();
    const sortModel = this.sortModel();
    const filterModel = this.filterModel();

    if (
      !colDefs ||
      !datasource ||
      totalCount === undefined ||
      !sortModel ||
      !filterModel
    ) {
      return;
    }

    this.exportLoading.set(true);
    this.datatableExportService
      .exportData(colDefs, datasource, totalCount, sortModel, filterModel)
      .subscribe({
        next: () => {
          this.exportLoading.set(false);
        },
        error: (e) => {
          this.logger.error('Datatable export failed', e);
          this.dialogService.alert('An unexpected error occurred.');
          this.exportLoading.set(false);
        },
      });
  }

  retryDataLoad() {
    this.dataLoadError.set(false);
    this.gridApi()?.refreshInfiniteCache();
  }

  private initEffects() {
    effect(() => {
      this.cleanSettings();
    });

    effect(() => {
      this.gridApi()?.setGridOption('defaultColDef', this.defaultColDef());
    });

    effect(() => {
      this.gridApi()?.setGridOption('columnDefs', this.colDefs());

      untracked(() => {
        this.gridApi()?.applyColumnState({
          state: this.sortModel(),
          defaultState: { sort: null },
        });

        this.gridApi()?.setFilterModel(this.filterModel() || null);
      });
    });

    effect(() => {
      this.gridApi()?.applyColumnState({
        state: this.sortModel(),
        defaultState: { sort: null },
      });
    });

    effect(() => {
      this.gridApi()?.setFilterModel(this.filterModel() || null);
    });

    effect(() => {
      try {
        this.gridApi()?.setGridOption('rowHeight', this.rowHeight());
      } catch (e) {
        // ignore the error as it doesn't seem to affect the grid
      }
    });

    effect(() => {
      this.gridApi()?.setGridOption('loading', this.loading());
    });

    effect(() => {
      this.gridApi()?.setGridOption('datasource', this.gridDataSource());
    });

    effect(() => {
      const columnSettings = this.columnSettings();

      if (!columnSettings) {
        let storedSettings: ColumnSettings | undefined;
        if (this.enableColumnSelection()) {
          storedSettings = this.settingsStoreService.getStoredColumnSettings(
            this.settingsKey(),
            this.defaultColumnSettings(),
            this.lockedColIds(),
          );
        }

        this.columnSettings.set(storedSettings || this.defaultColumnSettings());
      }
    });

    effect(() => {
      if (this.filterModel()) {
        return;
      }

      const filterModel = {
        ...this.defaultFilterModel(),
        ...this.settingsStoreService.getStoredFilters(this.settingsKey()),
      };
      this.filterModel.set(filterModel);
    });

    effect(() => {
      if (this.sortModel()) {
        return;
      }

      this.sortModel.set(this.defaultSortModel());
    });

    effect(() => {
      if (this.enableColumnSelection()) {
        this.settingsStoreService.storeColumnSettings(
          this.settingsKey(),
          this.columnSettings(),
        );
      }
    });

    effect(() => {
      this.settingsStoreService.storeFilters(
        this.settingsKey(),
        this.filterModel(),
        this.allColumns(),
      );
    });
  }

  private createGridDataSource(datasource: DatatableSource): IDatasource {
    let destroyed = false;
    let onDestroy: (() => void) | undefined;
    const isCurrent = () => !destroyed && datasource === this.datasource();

    return {
      ...datasource,
      getRows: (params: GetRowsParams) => {
        if (!isCurrent()) {
          params.failCallback();
          return;
        }

        onDestroy = params.failCallback;
        this.totalCount.set(undefined);
        this.dataLoading.set(true);
        this.dataLoadError.set(false);

        datasource.getRows({
          ...params,
          successCallback: (results: unknown[], totalItems: number) => {
            if (!isCurrent()) {
              return;
            }
            onDestroy = undefined;

            this.loadCellRendererDataToCache(results);
            this.totalCount.set(totalItems);
            this.dataLoading.set(false);
            params.successCallback(results, totalItems);
          },
          failCallback: () => {
            if (!isCurrent()) {
              return;
            }
            onDestroy = undefined;

            this.dataLoading.set(false);
            this.dataLoadError.set(true);
            params.failCallback();
          }
        });
      },
      destroy: () => {
        if (destroyed) {
          return;
        }

        destroyed = true;
        onDestroy?.();
        datasource.destroy?.();

        this.totalCount.set(undefined);
        this.dataLoading.set(false);
        this.dataLoadError.set(false);
      },
    };
  }

  private loadCellRendererDataToCache(rowData: unknown[]) {
    const observables: Observable<unknown>[] = [];

    this.colDefs()?.forEach((col) => {
      if (col.cellRenderer) {
        observables.push(
          (col.cellRenderer as typeof CellRendererComponent).fetchDataToCache(
            col,
            rowData,
            this.injector,
          ),
        );
      }
    });

    if (observables.length > 0) {
      forkJoin(observables).pipe(takeUntil(this.unsubscribe$)).subscribe();
    }
  }

  private getVisibleCols(): string[] {
    const gridApi = this.gridApi();
    if (!gridApi) {
      return [];
    }
    return gridApi.getAllDisplayedColumns().map((c) => c.getColId());
  }

  private cleanSettings() {
    const columnSettings = this.columnSettings();
    const sortModel = this.sortModel();
    const filterModel = this.filterModel();

    if (!columnSettings) {
      return;
    }

    const cleanedSettings = getCleanedColumnSettings(
      columnSettings,
      this.defaultColumnSettings(),
      this.lockedColIds(),
    );

    if (!isEqual(cleanedSettings, columnSettings)) {
      this.columnSettings.set(cleanedSettings);
    }

    if (sortModel) {
      const newSortModel = sortModel.filter((sort) =>
        cleanedSettings.selected.includes(sort.colId),
      );
      if (newSortModel.length !== sortModel.length) {
        this.sortModel.set(newSortModel);
      }
    }

    if (filterModel) {
      const newFilterModel = Object.keys(filterModel).reduce((acc, colId) => {
        if (cleanedSettings.selected.includes(colId)) {
          acc[colId] = filterModel[colId];
        }
        return acc;
      }, <DatatableFilter>{});

      if (!isEqual(newFilterModel, filterModel)) {
        this.filterModel.set(newFilterModel);
      }
    }
  }
}
