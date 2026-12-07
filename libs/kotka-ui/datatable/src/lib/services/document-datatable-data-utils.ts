import {
  BasicFilterModel,
  DatatableColumn,
  DatatableFilter,
  DatatableSort,
  FilterModel,
  isBasicFilterModel,
  isDateFilterModel,
} from '../models/models';
import {
  joinQueryStringToObject,
  joinQueryStrings,
  SearchParams,
} from '@kotka/ui/core';
import {
  builderQueryToQueryString,
  SearchCriteria,
  SearchGroup,
} from '@kotka/ui/search';
import { ElasticsearchQuery } from '@kotka/shared/models';
import { getColId } from './datatable-column-utils';

type ColIdFieldMap = Record<string, { sortField: string; filterField: string }>;

export function getSearchParams(
  columns: DatatableColumn[],
  startRow: number,
  endRow: number,
  sortModel: DatatableSort,
  filterModel: DatatableFilter,
  searchQuery: string | ElasticsearchQuery = '',
): SearchParams {
  const pageSize = endRow - startRow;
  const page = startRow / pageSize + 1;
  const colIdFieldMap = getColIdFieldMap(columns);
  const sort = sortModelToSortString(sortModel, colIdFieldMap);
  const filterSearchQuery = filterModelToSearchQuery(filterModel, colIdFieldMap);

  return {
    searchQuery: joinQueries(searchQuery, filterSearchQuery),
    page,
    pageSize,
    sort,
  };
}

export function getSortString(columns: DatatableColumn[], sortModel: DatatableSort): string {
  const colIdFieldMap = getColIdFieldMap(columns);
  return sortModelToSortString(sortModel, colIdFieldMap);
}

export function getSearchQueryForMultiColumnTextSearch(
  fields: string[],
  filterText: string,
): string {
  if (!filterText) {
    return '';
  }

  const criteria: SearchCriteria[] = fields.map((field) => ({
    field,
    operator: 'contains',
    value: filterText,
  }));

  return builderQueryToQueryString({
    groups: [{ criteria, joinOperator: 'OR' }],
    joinOperator: 'OR',
  });
}

function getColIdFieldMap(columns: DatatableColumn[]): ColIdFieldMap {
  const result: ColIdFieldMap = {};

  columns.forEach((column) => {
    if (column.field) {
      result[getColId(column)] = {
        sortField: column.sortField || column.field,
        filterField: column.field,
      };
    }
  });

  return result;
}

function sortModelToSortString(
  sortModel: DatatableSort,
  colIdFieldMap: ColIdFieldMap,
): string {
  return sortModel
    .map(
      (sort) =>
        (colIdFieldMap[sort.colId]?.sortField || sort.colId) +
        ' ' +
        sort.sort,
    )
    .join(',');
}

function filterModelToSearchQuery(
  filterModel: DatatableFilter,
  colIdFieldMap: ColIdFieldMap,
): string {
  const groups: SearchGroup[] = Object.keys(filterModel).map((key) =>
    filterModelEntryToSearchGroup(
      colIdFieldMap[key]?.filterField || key,
      filterModel[key],
    ),
  );

  return builderQueryToQueryString({ groups, joinOperator: 'AND' });
}

function filterModelEntryToSearchGroup(
  field: string,
  filterModel: FilterModel,
): SearchGroup {
  if (isBasicFilterModel(filterModel)) {
    return {
      criteria: [basicFilterModelToSearchCriteria(field, filterModel)],
      joinOperator: 'AND',
    };
  }

  if (!filterModel.conditions) {
    throw new Error('Filter model has errors!');
  }

  return {
    criteria: filterModel.conditions.map((condition) =>
      basicFilterModelToSearchCriteria(field, condition),
    ),
    joinOperator: filterModel.operator,
  };
}

function basicFilterModelToSearchCriteria(
  field: string,
  filterModel: BasicFilterModel,
): SearchCriteria {
  if (
    !(
      filterModel.filterType &&
      ['text', 'date', 'boolean'].includes(filterModel.filterType)
    )
  ) {
    throw new Error(
      'Filter model type ' + filterModel.filterType + ' is not supported!',
    );
  }

  if (!filterModel.type) {
    throw new Error('Filter type is required!');
  }

  if (filterModel.type === 'empty') {
    throw new Error('Filter type ' + filterModel.type + ' is not supported!');
  }

  let value: string;
  let value2: string | undefined;

  if (isDateFilterModel(filterModel)) {
    value = getDateFilter(filterModel.dateFrom);
    value2 = getDateFilter(filterModel.dateTo);
  } else {
    value = filterModel.filter != null ? String(filterModel.filter) : '';
  }

  return { field, operator: filterModel.type, value, value2 };
}

function getDateFilter(searchQuery?: string | null): string {
  return searchQuery ? searchQuery.split(' ')[0] : '';
}

function joinQueries(searchQuery: string | ElasticsearchQuery, filterSearchQuery: string): string | ElasticsearchQuery {
  if (!filterSearchQuery) {
    return searchQuery;
  }

  if (typeof searchQuery === 'string') {
    return joinQueryStrings('AND', searchQuery, filterSearchQuery);
  } else {
    return joinQueryStringToObject(searchQuery, filterSearchQuery);
  }
}
