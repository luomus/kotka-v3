import { Injectable } from '@nestjs/common';
import { BaseExtractorService } from './base-extractor.service';
import { ElasticSample, NonPrefixedElasticSample, ElasticBaseUnit } from '@kotka/shared/models';
import { BulkRequest } from '@elastic/elasticsearch/lib/api/types';
import { Preparation, Sample } from '@kotka/shared/models';
import { AutocompleteExtractorService, ExtractorInterface } from '@kotka/api/elasticsearch';
import { sampleConfig } from './config/sample.config';
import { ExtractorFieldMappingService } from '../mapper/extractor-field-mapping.service';

@Injectable()
export class SampleExtractorService extends BaseExtractorService {
  constructor(
    protected readonly autocompleteExtractorService: AutocompleteExtractorService,
    protected readonly valueMappingService: ExtractorFieldMappingService
  ) {
    super(valueMappingService, autocompleteExtractorService, sampleConfig);
  }

  getIndex() {
    return super.getIndex();
  }

  async addToBulk(document: ElasticBaseUnit & { samples?: Sample[] }, bulk: BulkRequest): Promise<undefined | ElasticSample[]> {
    const { samples, ...row } = document;

    if (!samples?.length) {
      return;
    }

    const sampleRows: ElasticSample[] = [];

    for (const sample of samples) {
      const sampleRow = await this.createSampleRow(row, sample, bulk);

      await this.extractAutocompleteSuggestions(sampleRow, bulk);

      sampleRows.push(sampleRow);
    }

    return sampleRows;
  }

  async createSampleRow(parent: ElasticBaseUnit, sample: Sample, bulk: BulkRequest) {
    if (!bulk.body || !Array.isArray(bulk.body)) {
      bulk.body = [];
    }

    bulk.body.push({
      index: {
        _index: this.getIndex(),
        _id: sample.id!,
      }
    });

    const { preparations, ...rest} = sample;

    let row: NonPrefixedElasticSample = {...rest} as NonPrefixedElasticSample;

    this.extractIDs(row);

    row = {...row, ...this.flattenObjectArray<Preparation>(preparations || [])} as NonPrefixedElasticSample;

    const prefixedRow = this.prefixFields(row);

    await this.extract<ElasticSample>(prefixedRow);

    bulk.body.push({ ...parent, ...prefixedRow });

    return prefixedRow;
  }

  prefixFields(row: Omit<Sample, 'preparations'>): ElasticSample {
    const newRow: ElasticSample = {};

    for (const key in row) {
      let newKey;

      if (key === 'id') newKey = 'id';
      else newKey = ((key.startsWith('sample') || this.config.remove.includes(key)) ? key : `sample${key.charAt(0).toUpperCase()}${key.slice(1)}`) as keyof ElasticSample;

      (newRow[newKey] as any) = row[key as keyof Omit<Sample, 'preparations'>];
    }

    return newRow as ElasticSample;
  }

  getRelatedExtracts(): ExtractorInterface[] {
    return [
      this.autocompleteExtractorService,
    ];
  }
}
