import { Component, inject, output, input, effect, Signal, computed, signal, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DatatableSource,
  GetRowsParams,
  DatatableColumn,
  DatatableFilter,
  DatatableSort,
  ColumnSettings
} from '../models/models';
import { DatatableComponent } from '../datatable/datatable.component';
import { DatatableRow, DocumentDatatableDataService } from '../services/document-datatable-data.service';
import { getSearchParams } from '../services/document-datatable-data-utils';
import {
  ElasticsearchQuery,
  IndexType,
  KotkaDocumentType,
} from '@kotka/shared/models';
import {
  AggregateBy,
  DataTypeNamePipePipe,
  SearchParams,
  UserService,
} from '@kotka/ui/core';
import { Subscription } from 'rxjs';


export interface DatatableLoadedData<
  T extends KotkaDocumentType = KotkaDocumentType,
  S extends IndexType | undefined = IndexType | undefined,
> {
  searchParams: SearchParams;
  result: DatatableRow<T, S>;
}

@Component({
  selector: 'kui-document-datatable',
  templateUrl: './document-datatable.component.html',
  styleUrls: ['./document-datatable.component.scss'],
  imports: [CommonModule, DatatableComponent, DataTypeNamePipePipe],
})
export class DocumentDatatableComponent<
  T extends KotkaDocumentType = KotkaDocumentType,
  S extends T extends KotkaDocumentType.specimen ? IndexType : never = never,
> {
  private dataService = inject(DocumentDatatableDataService);
  private userService = inject(UserService);

  dataType = input.required<T>();
  index = input<S>();

  columns = input<DatatableColumn[] | undefined>(undefined);
  columnsLoading = input<boolean>(false);
  columnSettings = model<ColumnSettings | undefined>(undefined);
  filterModel = model<DatatableFilter | undefined>(undefined);
  sortModel = model<DatatableSort | undefined>(undefined);

  enableFileExport = input<boolean>();
  enableColumnSelection = input<boolean>();
  disableFilter = input<boolean>();

  defaultFilterModel = input<DatatableFilter>({});
  defaultSortModel = input<DatatableSort>([]);

  extraSortModel = input<DatatableSort>([]);
  searchQuery = input<string | ElasticsearchQuery>();
  aggregateBy = input<S extends IndexType ? AggregateBy[] : never>();

  datasource = signal<DatatableSource | undefined>(undefined);
  settingsKey: Signal<string | undefined>;

  loadData = output<DatatableLoadedData<T, S>>();
  invalidQueryError = output<any>();

  private userId: Signal<string | undefined>;

  constructor() {
    this.userId = computed(() => this.userService.user()?.id);

    this.settingsKey = computed(
      () =>
        `${this.dataType()}${this.index() ? '-' + this.index() : ''}-table-${this.userId()}`,
    );

    effect(() => {
      this.datasource.set(
        this.getDataSource(
          this.dataType(),
          this.index(),
          this.columns(),
          this.extraSortModel(),
          this.searchQuery(),
          this.aggregateBy(),
        ),
      );
    });
  }

  private getDataSource(
    dataType: T,
    index: S | undefined,
    columns?: DatatableColumn[],
    extraSortModel?: DatatableSort,
    searchQuery?: string | ElasticsearchQuery,
    aggregateBy?: AggregateBy[],
  ): DatatableSource | undefined {
    if (!columns) {
      return undefined;
    }

    let destroyed = false;
    const requests = new Subscription();

    return {
      getRows: (params: GetRowsParams) => {
        if (destroyed) {
          params.failCallback();
          return;
        }

        const searchParams = getSearchParams(
          columns,
          params.startRow,
          params.endRow,
          params.sortModel.concat(extraSortModel || []),
          params.filterModel,
          searchQuery,
        );

        requests.add(
          this.dataService
            .getRows<T, S>(dataType, index, searchParams, aggregateBy)
            .subscribe({
              next: (result) => {
                if (destroyed) {
                  return;
                }
                params.successCallback(result.member, result.totalItems);
                this.loadData.emit({ searchParams, result });
              },
              error: (err) => {
                if (destroyed) {
                  return;
                }
                if (err.status === 400) {
                  this.invalidQueryError.emit(err);
                  params.successCallback([], 0);
                  return;
                }
                params.failCallback();
              },
            }),
        );
      },
      destroy: () => {
        destroyed = true;
        requests.unsubscribe();
      },
    };
  }
}
