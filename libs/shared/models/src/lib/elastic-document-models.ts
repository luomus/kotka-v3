import {
  Document,
  Gathering,
  Identification,
  Sample,
  TypeSpecimen,
  Unit,
  Measurement,
  Preparation,
  ListResponse,
} from '@luomus/laji-schema/models';
import { AsArray, KeysOfUnion } from './util-models';

type StoreKeys = 'isPartOf' | '@type' | '@context';
type EsIdFields = {
  documentURI: string;
  documentID: string;
  documentQName: string;
  domain: string;
  namespace: string;
  objectID: number;
  id: string;
};

export type EsMeasurement = Omit<Measurement, StoreKeys | 'id'>;

export type MeasurementsStrings = {
  [k in keyof EsMeasurement]?: string[];
};
export type PreparationArrayed = ArrayedObjects<Preparation>;

export type ArrayedObjects<T> = {
  [k in Exclude<keyof T, StoreKeys | keyof EsIdFields> as k]?: AsArray<T[k]>;
};

export type ElasticDocument = Omit<Document, StoreKeys> & {
  gatheringCount: number;
  unitCount: number;
  documentNotes?: string;
  collectionTree?: string[]; //TODO CHECK
  relationship?: string[];
  boldID?: string[];
  boldDescription?: string[];
  genbankID?: string[];
  genbankDescription?: string[];
  hasPicture?: boolean;
  pictureCount?: number;
  dataset?: string;
  collection?: string;
  ownerID?: string;
  acquiredFromOrganizationID?: string;
} & EsIdFields;

export interface ElasticGathering
  extends Omit<Gathering, StoreKeys | 'publicityRestrictions'> {
  gatheringNotes?: string;
  wgs84Location?: { lat: number; lon: number };
}

export type ElasticUnit = Omit<Unit, StoreKeys | 'publicityRestrictions'> & {
  sampleExists: boolean;
  sampleCount: number;
  unitNotes?: string;
  identificationCount: number;
  typeCount: number;
  firstInDocument?: boolean;
  measurement?: MeasurementsStrings;
};

export interface ElasticIdentification
  extends Omit<Identification, StoreKeys | 'publicityRestrictions'> {
  taxonAndInfra: string;
  accepted: boolean;
  identificationNotes?: string;
  taxonTree?: string[];
  acceptedTaxon?: string;
  endangeredStatus?: string;
  synonyms?: string[];
  family?: string;
  initialLetterOfGenus?: string;
}

export interface ElasticType
  extends Omit<TypeSpecimen, StoreKeys | 'publicityRestrictions'> {
  isType: boolean;
}

export interface ElasticBranch {
  branchLocationTree?: string[];
  branchLocationID?: string[];
  branchLocation?: string[];
  branchExistsInLocationID?: string[];
  branchExistsInLocation?: string[];
  branchID?: string[];
  branchSubLocation?: string[];
  branchNotes?: string[];
  branchExists?: boolean;
}

export type ElasticSample = Pick<
  NonPrefixedElasticSample,
  keyof NonPrefixedElasticSample & `sample${string}`
> & {
  [k in keyof Omit<
    NonPrefixedElasticSample,
    `sample${string}`
  > as `sample${Capitalize<string & k>}`]?: NonPrefixedElasticSample[k];
};

export type NonPrefixedElasticSample = Omit<Sample, StoreKeys> &
  ArrayedObjects<Preparation> &
  EsIdFields & {
    measurement?: MeasurementsStrings;
  };

export type ElasticRowBases =
  | ElasticBaseUnit
  | ElasticIdentification
  | ElasticType
  | ElasticSample;
export type ElasticDocumentRow =
  | ElasticUnitRow
  | ElasticIdentificationRow
  | ElasticTypeRow
  | ElasticSampleRow;

export type ElasticBaseUnit = Omit<ElasticDocument, 'gatherings'> &
  Omit<ElasticGathering, 'units'> &
  Omit<ElasticUnit, 'identifications' | 'typeSpecimens' | 'samples'>;
export type ElasticUnitRow = ElasticBaseUnit &
  ElasticIdentification &
  Omit<ArrayedObjects<ElasticType & ElasticSample>, 'id'>;
export type ElasticIdentificationRow = ElasticBaseUnit & ElasticIdentification;
export type ElasticTypeRow = ElasticBaseUnit & ElasticType;
export type ElasticSampleRow = ElasticBaseUnit & ElasticSample;
export type IndexType = 'unit' | 'identification' | 'typeSpecimen' | 'sample';

export type ElasticIndex =
  | `specimen_${Lowercase<IndexType>}`
  | 'autocomplete'
  | 'taxon';
export type ElasticAlias =
  | `specimen_${Lowercase<IndexType>}_${number}`
  | `autocomplete_${number}`
  | `taxon_${number}`;

export const specimenIndices: ElasticIndex[] = [
  'specimen_unit',
  'specimen_identification',
  'specimen_typespecimen',
  'specimen_sample',
];
export const indices: ElasticIndex[] = [
  'specimen_unit',
  'specimen_identification',
  'specimen_typespecimen',
  'specimen_sample',
  'autocomplete',
  'taxon',
];

interface SearchResultMap {
  unit: ElasticUnitRow;
  identification: ElasticIdentificationRow;
  typeSpecimen: ElasticTypeRow;
  sample: ElasticSampleRow;
}

export type SearchResult<T extends IndexType = IndexType> = SearchResultMap[T] & { _sort?: any[] };
export type SearchResultKey = KeysOfUnion<SearchResult>;

export type AggregationBucketKey = string | number | boolean;

export type Aggregations = {
  [key: string]: {
    buckets?: { key: AggregationBucketKey; doc_count: number }[];
    value?: number;
  };
};

export interface AggregateValue {
  value: AggregationBucketKey;
  docCount: number;
}

export interface FieldAggregate {
  field: string;
  count: number;
  countUnprecise: boolean;
  values: AggregateValue[];
}

export interface RawSearchResponse<
  T extends SearchResult | Partial<SearchResult> = SearchResult,
> extends ListResponse<T> {
  aggregations?: Aggregations;
}

export interface SearchResponse<
  T extends SearchResult | Partial<SearchResult> = SearchResult,
> extends ListResponse<T> {
  aggregates: FieldAggregate[];
}

export interface SearchField {
  field: string;
  label?: string;
  type: string;
  hasRaw?: boolean;
  hasAutocomplete?: boolean;
  hasTime?: boolean;
}

export const TEXT_TYPES: string[] = ['keyword', 'wildcard', 'text'];
export const BOOLEAN_TYPES: string[] = ['boolean'];
export const DATE_TYPES: string[] = ['date', 'date_nanos'];
export const NUMERIC_TYPES: string[] = [
  'long',
  'integer',
  'short',
  'byte',
  'double',
  'float',
  'half_float',
  'scaled_float',
  'unsigned_long',
];
export const GEO_POINT_TYPES: string[] = ['geo_point'];
