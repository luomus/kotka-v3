import { ExtractorConfig } from './base.config';

export const specimenConfig: ExtractorConfig = {
  mapOpenedIdsTo: {
    'owner': 'ownerID',
    'acquiredFromOrganization': 'acquiredFromOrganizationID'
  },
  mapOpenedValuesTo: {
    'datasetID': 'dataset',
    'collectionID': 'collection',
  },
  remove: [
    'gatherings',
    'gatheringEvent',
    'units',
    'identifications',
    'typeSpecimens',
    'samples',
    'notes',
  ],
  removeNewLine: [
    'localityVerbatim',
    'localityDescription',
    'labelsVerbatim',
    'editNotes',
    'documentNotes',
    'gatheringNotes',
    'unitNotes',
    'identificationNotes',
    'sampleHistory',
  ],
  keyValueFields: {
    'relationship': ':'
  },
  hardCodedFields: {
      documentURI: {
        label: 'Document URI',
        level: 'document',
      },
      documentID: {
        label: 'Identifier',
        level: 'document',
      },
      documentQName: {
        label: 'Document QName',
        level: 'document',
      },
      domain: {
        label: 'Document domain',
        level: 'document',
      },
      namespace: {
        label: 'Document namespace',
        level: 'document',
      },
      objectID: {
        label: 'Document ID numerical part',
        level: 'document',
      },
      id: {
        label: 'ID',
        level: 'document',
      },
      gatheringCount: {
        label: 'Gathering count',
        level: 'document',
      },
      unitCount: {
        label: 'Unit count',
        level: 'gathering',
      },
      documentNotes: {
        label: 'Document notes',
        level: 'document',
        hasAutocomplete: true,
      },
      collectionTree: {
        label: 'Collection tree',
        level: 'document',
      },
      relationship: {
        label: 'Relationship',
        level: 'document',
      },
      boldID: {
        label: 'BOLD ID',
        level: 'document',
        hasAutocomplete: true
      },
      boldDescription: {
        label: 'BOLD description',
        level: 'document',
        hasAutocomplete: true
      },
      genbankID: {
        label: 'GenBank ID',
        level: 'document',
        hasAutocomplete: true
      },
      genbankDescription: {
        label: 'GenBank description',
        level: 'document',
        hasAutocomplete: true
      },
      hasPicture: {
        label: 'Has picture',
        level: 'document',
      },
      pictureCount: {
        label: 'Picture count',
        level: 'document',
      },
      collection: {
        label: 'Collection',
        level: 'document',
        hasAutocomplete: true
      },
      datasetID: {
        label: 'Tag IDs',
        level: 'document',
      },
      collectionID: {
        label: 'Collection ID',
        level: 'document',
      },
      ownerID: {
        label: 'ID of owner of record',
        level: 'document',
      },
      acquiredFromOrganizationID: {
        label: 'ID of organization acquired from',
        level: 'document',
      },
      gatheringNotes: {
        label: 'Gathering notes',
        level: 'gathering',
        hasAutocomplete: true
      },
      wgs84Location: {
        label: 'WGS84 location',
        level: 'gathering',
      },
      sampleExists: {
        label: 'Sample exists',
        level: 'unit',
      },
      sampleCount: {
        label: 'Sample count',
        level: 'unit',
      },
      unitNotes: {
        label: 'Unit notes',
        level: 'unit',
        hasAutocomplete: true
      },
      identificationCount: {
        label: 'Identification count',
        level: 'unit',
      },
      typeCount: {
        label: 'Type count',
        level: 'unit',
      },
      firstInDocument: {
        label: 'First unit in document',
        level: 'unit',
      },
  }
};
