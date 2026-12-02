import {
  ColDef as AgGridColDef,
  DateFilterModel,
  ICombinedSimpleModel,
  IDatasource,
  IGetRowsParams,
  TextFilterModel,
} from '@ag-grid-community/core';
import { PartialBy } from '@kotka/shared/models';

export interface SortModel {
  colId: string;
  sort: 'asc' | 'desc';
}

export type DatatableSort = SortModel[];

export interface BooleanFilterModel {
  filterType: 'boolean';
  type: 'equals';
  filter: boolean;
}

export type BasicFilterModel =
  | TextFilterModel
  | DateFilterModel
  | BooleanFilterModel;
export type CombinedFilterModel = ICombinedSimpleModel<BasicFilterModel>;
export type FilterModel = BasicFilterModel | CombinedFilterModel;

export type DatatableFilter = Record<string, FilterModel>;

// props related to hiding are not supported because they don't work with the custom column selection
export interface ColDef extends Omit<AgGridColDef, 'hide'|'lockVisible'> {
  colId: string;
}

export interface ExtraColDef {
  hideDefaultHeaderTooltip?: boolean;
  hideDefaultTooltip?: boolean;
  defaultSelected?: boolean;
  rememberFilters?: boolean;
  sortField?: string;
}

export type ColDefWithExtra = ColDef & ExtraColDef;

export type DatatableColumn = PartialBy<ColDefWithExtra, 'colId'>;

export interface GetRowsParams extends IGetRowsParams {
  sortModel: SortModel[];
}

export interface DatatableSource extends IDatasource {
  getRows: (params: GetRowsParams) => void;
}

export interface ColumnSettings {
  selected: string[];
  order: string[];
}

export function isBasicFilterModel(
  filterModel: FilterModel,
): filterModel is BasicFilterModel {
  return 'type' in filterModel;
}

export function isTextFilterModel(
  basicFilterModel: BasicFilterModel,
): basicFilterModel is TextFilterModel {
  return basicFilterModel.filterType === 'text';
}

export function isDateFilterModel(
  basicFilterModel: BasicFilterModel,
): basicFilterModel is DateFilterModel {
  return basicFilterModel.filterType === 'date';
}
