import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  viewChild,
} from '@angular/core';
import { SearchField } from '@kotka/shared/models';
import { BuilderQuery, MultiSearchField } from '../models';
import { SearchEditorComponent } from '../search-editor/search-editor.component';
import { SearchActionsComponent } from '../search-actions/search-actions.component';

@Component({
  selector: 'kui-search',
  imports: [SearchEditorComponent, SearchActionsComponent],
  templateUrl: './search.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchComponent {
  searchQuery = input<string>('');
  fields = input<SearchField[] | undefined>(undefined);
  builderMultiFields = input<MultiSearchField[]>([]);
  builderDefaultQuery = input<BuilderQuery | null>(null);
  panelId = input('search-query');

  search = output<string>();

  private editor = viewChild.required(SearchEditorComponent);

  onSearchClick() {
    const searchQuery = this.editor().getActiveSearchQuery();
    this.search.emit(searchQuery);
    this.editor().closeMobileOverlay();
  }

  onClearClick() {
    this.editor().clear();
  }
}
