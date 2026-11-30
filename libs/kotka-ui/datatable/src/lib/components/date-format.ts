import { Injectable } from '@angular/core';
import {
  NgbDateAdapter,
  NgbDateParserFormatter,
  NgbDateStruct,
} from '@ng-bootstrap/ng-bootstrap';
import {
  dateStructToDate,
  dateStructToVisibleDate,
  dateToDateStruct,
  visibleDateToDateStruct,
} from '@kotka/ui/core';

/**
 * Handles how the date is rendered and parsed in the input field.
 */
@Injectable()
export class KotkaDateParserFormatter extends NgbDateParserFormatter {
  parse(value: string): NgbDateStruct | null {
    return visibleDateToDateStruct(value);
  }

  format(date: NgbDateStruct | null): string {
    return dateStructToVisibleDate(date) ?? '';
  }
}

/**
 * Handles how the date is represented in the model when the model value is a Date.
 */
@Injectable()
export class KotkaDateAdapter extends NgbDateAdapter<Date> {
  fromModel(value: Date | string | null): NgbDateStruct | null {
    return typeof value === 'string' ? null : dateToDateStruct(value);
  }

  toModel(date: NgbDateStruct | null): Date | null {
    return dateStructToDate(date);
  }
}
