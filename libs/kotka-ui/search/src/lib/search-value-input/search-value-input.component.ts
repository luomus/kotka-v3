import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  model,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  AutocompleteResult,
  KotkaDocumentType,
  SearchField,
  BOOLEAN_TYPES,
  DATE_TYPES,
} from '@kotka/shared/models';
import { AutocompleteComponent, DatepickerComponent } from '@kotka/ui/components';
import { ApiClient, HighlightMatchPipe } from '@kotka/ui/core';
import { catchError, map, Observable, of } from 'rxjs';
import { MultiSearchField } from '../models';

const SUGGESTION_LIMIT = 10;

type NormalSearchField = SearchField & { autocompleteField?: undefined };

type ValueInputType = 'date' | 'boolean' | 'autocomplete' | 'text';

@Component({
  selector: 'kui-search-value-input',
  templateUrl: './search-value-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    DatepickerComponent,
    AutocompleteComponent,
    HighlightMatchPipe,
  ],
})
export class SearchValueInputComponent {
  private apiClient = inject(ApiClient);

  field = input<NormalSearchField | MultiSearchField>();
  value = model<string>('');
  placeholder = input('Value');
  ariaLabel = input('Search value');

  inputType = computed<ValueInputType>(() => {
    const field = this.field();

    if (!field) {
      return 'text';
    }
    if (DATE_TYPES.includes(field.type)) {
      return 'date';
    }
    if (BOOLEAN_TYPES.includes(field.type)) {
      return 'boolean';
    }
    return field.hasAutocomplete ? 'autocomplete' : 'text';
  });

  fetchResultsFunc = this.fetchResults.bind(this);

  private fetchResults(term: string): Observable<AutocompleteResult[]> {
    const field = this.field();

    if (!field) {
      return of([]);
    }

    const autocompleteField = field.autocompleteField ? field.autocompleteField : field.field;

    return this.apiClient
      .getSearchAutocomplete(
        KotkaDocumentType.specimen,
        autocompleteField,
        term,
        SUGGESTION_LIMIT,
      )
      .pipe(
        map((values) => values.map((value) => ({ key: value, value }))),
        catchError(() => of([])),
      );
  }
}
