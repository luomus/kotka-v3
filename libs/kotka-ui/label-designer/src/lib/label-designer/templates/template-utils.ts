import { ILabelCondition, ILabelRule } from '@luomus/label-designer';

export const hasValue = (field: string): ILabelRule => ({
  field,
  operator: 'hasValue',
});

export const equalsAny = (field: string, values: string[]): ILabelRule => ({
  field,
  operator: 'equalsAny',
  values,
});

export const notEqualsAny = (field: string, values: string[]): ILabelRule => ({
  field,
  operator: 'notEqualsAny',
  values,
});

export const whenAll = (...rules: ILabelRule[]): ILabelCondition => ({
  operator: 'and',
  rules,
});

export const whenAny = (...rules: ILabelRule[]): ILabelCondition => ({
  operator: 'or',
  rules,
});

export const whenFinnishCountry = whenAll(
  equalsAny('country', ['Finland', 'FI']),
);

export const whenNonFinnishCountry = whenAll(
  hasValue('country'),
  notEqualsAny('country', ['Finland', 'FI']),
);
