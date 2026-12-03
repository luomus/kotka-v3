import { ExtractorConfig } from './base.config';

export const typeSpecimenConfig: ExtractorConfig = {
  type: 'typespecimen',
  remove: [
    'publicityRestrictions'
  ],
  hardCodedFields: {
    isType: {
      label: 'Is a type specimen',
      level: 'typespecimen',
    },
  }
};
