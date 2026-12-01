import { ExtractorConfig } from './base.config';

export const identificationConfig: ExtractorConfig = {
  type: 'identification',
  remove: [
    'publicityRestrictions'
  ],
  removeNewLine: [
    'identificationNotes',
  ],
  elasticMapping: {
    properties: {
      accepted: { type: 'boolean' },
    },
  },
  hardCodedFields: {
    taxonAndInfra: {
      label: 'Taxon and infra',
      level: 'identification',
      hasAutocomplete: true
    },
    accepted: {
      label: 'Preferred',
      level: 'identification',
      hasAutocomplete: true
    },
    identificationNotes: {
      label: 'Identification notes',
      level: 'identification',
      hasAutocomplete: true
    },
    taxonTree: {
      label: 'Taxon tree',
      level: 'identification',
      hasAutocomplete: true
    },
    acceptedTaxon: {
      label: 'Accepted taxon',
      level: 'identification',
      hasAutocomplete: true
    },
    endangeredStatus: {
      label: 'Endangered status',
      level: 'identification',
      openRange: 'MX.iucnStatus',
      hasAutocomplete: true
    },
    synonyms: {
      label: 'Synonyms',
      level: 'identification',
      hasAutocomplete: true
    },
    family: {
      label: 'Family',
      level: 'identification',
      hasAutocomplete: true
    },
    initialLetterOfGenus: {
      label: 'Initial letter of genus',
      level: 'identification',
    },
  }
};
