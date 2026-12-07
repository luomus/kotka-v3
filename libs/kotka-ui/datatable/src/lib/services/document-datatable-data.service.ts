import { inject, Injectable } from '@angular/core';
import { AggregateBy, ApiClient, SearchParams } from '@kotka/ui/core';
import {
  IndexType,
  KotkaDocument,
  KotkaDocumentType,
  SearchResponse,
} from '@kotka/shared/models';
import { ListResponse } from '@luomus/laji-schema';
import { Observable } from 'rxjs';

export type DatatableRow<
  T extends KotkaDocumentType = KotkaDocumentType,
  S extends IndexType | undefined = IndexType | undefined
> = S extends IndexType ? SearchResponse : ListResponse<KotkaDocument<T>>

@Injectable({
  providedIn: 'root',
})
export class DocumentDatatableDataService {
  private apiClient = inject(ApiClient);

  getRows<T extends KotkaDocumentType, S extends IndexType | undefined>(
    type: T,
    index: S | undefined,
    searchParams: SearchParams,
    aggregateBy?: AggregateBy[],
  ): Observable<DatatableRow<T, S>>;
  getRows(
    type: KotkaDocumentType,
    index: IndexType | undefined,
    searchParams: SearchParams,
    aggregateBy?: AggregateBy[],
  ): Observable<DatatableRow> {
    if (index) {
      if (type !== KotkaDocumentType.specimen) {
        throw new Error(
          'Index can only be specified for specimen document type!',
        );
      }

      return this.apiClient.searchDocuments(
        type,
        index,
        searchParams.searchQuery,
        searchParams.page,
        searchParams.pageSize,
        searchParams.sort,
        undefined,
        aggregateBy,
      );
    }

    return this.apiClient.getDocumentList(
      type,
      searchParams.searchQuery,
      searchParams.page,
      searchParams.pageSize,
      searchParams.sort,
    );
  }
}
