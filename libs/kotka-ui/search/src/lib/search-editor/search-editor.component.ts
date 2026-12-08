import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  effect,
  inject,
  input,
  output,
  signal,
  TemplateRef,
  untracked,
  viewChild,
} from '@angular/core';
import { SearchBuilderComponent, createBuilderQuery } from '../search-builder/search-builder.component';
import { TextSearchComponent } from '../text-search/text-search.component';
import { queryStringToBuilderQuery } from '../services/query-parse';
import { builderQueryToQueryString } from '../services/query-stringify';
import { DialogService, toMap } from '@kotka/ui/core';
import { SearchField } from '@kotka/shared/models';
import { BuilderQuery, MultiSearchField, SearchGroup } from '../models';
import { QUERY_STRING_SUPPORTED_TYPES } from '../constants';
import { validateBuilderQueryValues } from '../services/query-validate';
import { MobileOverlayComponent, SpinnerComponent } from '@kotka/ui/components';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap';
import { NgTemplateOutlet } from '@angular/common';

type SearchMode = 'builder' | 'text';

interface BuilderQuerySnapshot {
  queryString: string;
  builderQuery: BuilderQuery;
}

@Component({
  selector: 'kui-search-editor',
  imports: [
    SearchBuilderComponent,
    TextSearchComponent,
    SpinnerComponent,
    MobileOverlayComponent,
    NgbCollapse,
    NgTemplateOutlet,
  ],
  templateUrl: './search-editor.component.html',
  styleUrls: ['./search-editor.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchEditorComponent {
  private dialogService = inject(DialogService);

  searchQuery = input<string>('');
  fields = input<SearchField[] | undefined>(undefined);
  builderMultiFields = input<MultiSearchField[]>([]);
  builderDefaultQuery = input<BuilderQuery | null>(null);

  panelId = input.required<string>();
  mobileBadge = input<string>();

  mode = signal<SearchMode>('builder');
  text = signal('');
  builderQuery = signal<BuilderQuery | null>(null);
  collapsed = signal(false);
  contentHidden = signal(false);

  enterSubmit = output<void>();

  validFields = computed(() =>
    (this.fields() || []).filter((field) =>
      QUERY_STRING_SUPPORTED_TYPES.includes(field.type),
    ),
  );
  validFieldMap = computed(() => toMap(this.validFields(), 'field'));
  builderMultiFieldMap = computed(() =>
    toMap(this.builderMultiFields(), 'field'),
  );
  validDefaultBuilderQuery = computed(() =>
    this.getValidBuilderQuery(this.builderDefaultQuery()),
  );

  searchActionsTpl = contentChild<TemplateRef<unknown>>('searchActionsTpl');

  private lastBuilderSnapshot: BuilderQuerySnapshot | null = null;
  private mobileOverlay = viewChild.required(MobileOverlayComponent);

  constructor() {
    effect(() => {
      if (!this.fields()) {
        return;
      }

      const searchQuery = this.searchQuery();
      untracked(() => this.onSearchQueryChange(searchQuery));
    });
  }

  setSearchQuery(searchQuery: string) {
    this.onSearchQueryChange(searchQuery);
  }

  closeMobileOverlay() {
    if (this.mobileOverlay().expanded()) {
      this.mobileOverlay().close();
    }
  }

  onToggleCollapse() {
    this.collapsed.update((collapsed) => !collapsed);

    if (!this.collapsed()) {
      this.contentHidden.set(false);
    }
  }

  setMode(mode: SearchMode) {
    if (mode === this.mode()) {
      return;
    }

    if (mode === 'builder') {
      const builderQuery = this.toBuilderQuery(this.text());

      if (!builderQuery) {
        this.dialogService.alert(
          'Query contains features that are not supported by the builder. Please use the advanced search or modify the query.',
        );
        return;
      }

      this.builderQuery.set(builderQuery);
    } else {
      this.text.set(this.toQueryString(this.builderQuery()));
    }

    this.mode.set(mode);
  }

  getActiveSearchQuery(): string {
    return this.mode() === 'builder'
      ? this.toQueryString(this.builderQuery())
      : this.text();
  }

  clear() {
    this.lastBuilderSnapshot = null;
    this.onSearchQueryChange('');
  }

  private onSearchQueryChange(searchQuery: string) {
    const builderQuery = this.toBuilderQuery(searchQuery);

    this.text.set(searchQuery);
    this.builderQuery.set(builderQuery);

    if (!builderQuery) {
      this.mode.set('text');
    }
  }

  private toQueryString(builderQuery: BuilderQuery | null): string {
    const queryString = builderQueryToQueryString(
      builderQuery,
      this.builderMultiFieldMap(),
    );

    this.lastBuilderSnapshot = builderQuery
      ? { queryString, builderQuery }
      : null;

    return queryString;
  }

  private toBuilderQuery(queryString: string): BuilderQuery | null {
    if (queryString === this.lastBuilderSnapshot?.queryString) {
      return this.lastBuilderSnapshot.builderQuery;
    }

    if (!queryString) {
      return this.validDefaultBuilderQuery();
    }

    try {
      const builderQuery = queryStringToBuilderQuery(
        queryString,
        this.builderMultiFields(),
      );
      validateBuilderQueryValues(
        builderQuery,
        this.validFieldMap(),
        this.builderMultiFieldMap(),
      );

      return builderQuery;
    } catch (e) {
      console.warn('Failed to parse query string', e);
      return null;
    }
  }

  private getValidBuilderQuery(
    builderQuery: BuilderQuery | null,
  ): BuilderQuery {
    if (!builderQuery) {
      return createBuilderQuery();
    }

    const groups: SearchGroup[] = builderQuery.groups
      .map((group) => ({
        ...group,
        criteria: group.criteria.filter(
          (criteria) =>
            this.validFieldMap()[criteria.field] ||
            this.builderMultiFieldMap()[criteria.field],
        ),
      }))
      .filter((group) => group.criteria.length > 0);

    return groups.length > 0
      ? { ...builderQuery, groups }
      : createBuilderQuery();
  }
}
