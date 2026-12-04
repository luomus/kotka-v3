import { BuilderQuery, MultiSearchField } from '../models';
import { SearchField, BOOLEAN_TYPES, DATE_TYPES } from '@kotka/shared/models';
import { getOperatorsForType } from '../pipes/operators-for-field.pipe';
import { parseIsoDateTime } from '@kotka/ui/core';

export function validateBuilderQueryValues(
  query: BuilderQuery,
  fieldMap: Record<string, SearchField>,
  multiFieldMap: Record<string, MultiSearchField>,
): BuilderQuery {
  query.groups.forEach((group) => {
    group.criteria.forEach((criteria) => {
      const field = fieldMap[criteria.field] || multiFieldMap[criteria.field];
      if (criteria.field && !field) {
        throw new Error(`Unknown field "${criteria.field}"`);
      }

      const operators = getOperatorsForType(field?.type);
      if (!operators.some((operator) => operator.id === criteria.operator)) {
        throw new Error(
          `Operator "${criteria.operator}" is not supported for field "${criteria.field}"`,
        );
      }

      const type = field?.type;
      if (
        BOOLEAN_TYPES.includes(type) &&
        (!isValidBooleanValue(criteria.value) ||
          !isValidBooleanValue(criteria.value2))
      ) {
        throw new Error(
          `Unsupported value for boolean field "${criteria.field}"`,
        );
      }
      if (
        DATE_TYPES.includes(type) &&
        (!isValidDateValue(criteria.value, field.hasTime) ||
          !isValidDateValue(criteria.value2, field.hasTime))
      ) {
        throw new Error(`Unsupported value for date field "${criteria.field}"`);
      }
    });
  });

  return query;
}

function isValidBooleanValue(value?: string): boolean {
  return !value || ['true', 'false'].includes(value);
}

function isValidDateValue(value?: string, hasTime?: boolean): boolean {
  if (!value) {
    return true;
  }

  const result = parseIsoDateTime(value);
  return result.isValid && (hasTime || !result.time);
}
