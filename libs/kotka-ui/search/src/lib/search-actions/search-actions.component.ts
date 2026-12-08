import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'kui-search-actions',
  template: `
    <div class="d-flex gap-2">
      <button
        type="button"
        class="btn btn-primary flex-grow-1 flex-md-grow-0"
        [disabled]="disabled()"
        (click)="search.emit()"
      >
        Search
      </button>
      <button
        type="button"
        class="btn btn-outline-secondary flex-grow-1 flex-md-grow-0"
        [disabled]="disabled()"
        (click)="clear.emit()"
      >
        Clear all
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchActionsComponent {
  disabled = input(false);

  search = output<void>();
  clear = output<void>();
}
