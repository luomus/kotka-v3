import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed, DOCUMENT, effect,
  ElementRef,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  WINDOW,
  HighlightMatchPipe,
  dateStructToIsoDate,
} from '@kotka/ui/core';
import {
  NgbDate,
  NgbDatepicker,
} from '@ng-bootstrap/ng-bootstrap';
import { DatetimepickerComponent } from '../datepicker/datetimepicker.component';

export interface AutocompleteSuggestion {
  value: string;
  suffix?: string;
}

export interface SpecialAutocomplete {
  type: 'datepicker'|'datetimepicker';
  suffix?: string;
}

export type AutocompleteSuggestions = AutocompleteSuggestion[] | SpecialAutocomplete;

export const isSpecialAutocomplete = (suggestions: AutocompleteSuggestion[] | SpecialAutocomplete): suggestions is SpecialAutocomplete => {
  return 'type' in suggestions;
};

function getDropdownPosition(
  mirror: HTMLDivElement | undefined,
  textarea: HTMLTextAreaElement | undefined,
  position: number,
  window: Window
) {
  if (!mirror || !textarea) {
    return { top: 0, left: 0 };
  }

  const coordinates = getCursorCoordinates(mirror, textarea, position, window);

  return {
    top: coordinates.top + coordinates.lineHeight - textarea.scrollTop,
    left: coordinates.left - textarea.scrollLeft,
  };
}

function getCursorCoordinates(
  mirror: HTMLElement,
  textarea: HTMLTextAreaElement,
  position: number,
  window: Window
): { top: number; left: number; lineHeight: number } {
  const textChild = mirror.children.item(0);
  const markerChild = mirror.children.item(1);

  if (
    !(textChild instanceof HTMLElement) ||
    !(markerChild instanceof HTMLElement)
  ) {
    throw new Error('Textarea mirror element children are missing.');
  }

  textChild.textContent = textarea.value.slice(0, position);

  const top = markerChild.offsetTop;
  const left = markerChild.offsetLeft;
  const lineHeight = parseFloat(
    window.getComputedStyle(mirror).getPropertyValue('line-height'),
  );

  return { top, left, lineHeight };
}

@Component({
  selector: 'kui-autocomplete-textarea',
  imports: [FormsModule, HighlightMatchPipe, NgbDatepicker, DatetimepickerComponent],
  templateUrl: './autocomplete-textarea.component.html',
  styleUrl: './autocomplete-textarea.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteTextareaComponent {
  private window = inject(WINDOW);
  private document = inject(DOCUMENT);

  text = model<string>('');

  ariaLabel = input<string>();
  suggestions = input<AutocompleteSuggestions>([]);
  token = input<string>('');
  loading = input<boolean>(false);

  contextChange = output<string>();
  enterSubmit = output<void>();

  showSuggestions = signal(false);
  activeSuggestionIndex = signal(0);
  dropdownPosition = signal<{ top: number; left: number }>({
    top: 0,
    left: 0,
  });

  isSpecialAutocomplete = isSpecialAutocomplete;

  private textareaRef = viewChild<ElementRef<HTMLTextAreaElement>>('textarea');
  private mirrorRef = viewChild<ElementRef<HTMLDivElement>>('mirror');
  private datepickerRef = viewChild<NgbDatepicker, ElementRef<HTMLElement>>(
    'datepicker',
    { read: ElementRef },
  );
  private datetimepickerRef = viewChild<ElementRef<HTMLDivElement>>('datetimepicker');
  private dropdownRef = viewChild<ElementRef<HTMLDivElement>>('dropdown');

  private cursorPosition = signal(0);

  private textBeforeCursor = computed(() => this.text().slice(0, this.cursorPosition()));
  private textAfterCursor = computed(() => this.text().slice(this.cursorPosition()));

  constructor() {
    afterRenderEffect(() => {
      if (this.showSuggestions()) {
        this.updateDropdownPosition();
      }
    });

    effect(() => {
      this.suggestions();
      this.activeSuggestionIndex.set(0);
    });

    effect(() => {
      this.contextChange.emit(this.textBeforeCursor());
    });
  }

  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.hideSuggestions();
      return;
    }

    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      this.submit(event);
      return;
    }

    const suggestions = this.suggestions();
    const hasVisibleSuggestions =
      this.showSuggestions() &&
      !this.isSpecialAutocomplete(suggestions) &&
      suggestions.length > 0;

    if (!hasVisibleSuggestions) {
      if (event.key === 'Enter' && !event.shiftKey) {
        this.submit(event);
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.moveActive(suggestions, 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.moveActive(suggestions, -1);
        break;
      case 'Enter':
      case 'Tab': {
        if (event.shiftKey) {
          break;
        }
        const suggestion = suggestions[this.activeSuggestionIndex()];
        if (suggestion) {
          event.preventDefault();
          this.applySuggestion(suggestion);
        }
        break;
      }
    }
  }

  onKeyup(event: KeyboardEvent) {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      this.updateSuggestions();
    }
  }

  onBlur(event: FocusEvent) {
    if (this.isInsideDatepicker(event.relatedTarget)) {
      return;
    }

    this.hideSuggestions();
  }

  updateSuggestions() {
    const textarea = this.textareaRef()?.nativeElement;
    if (!textarea) {
      return;
    }

    this.cursorPosition.set(textarea.selectionStart);
    this.showSuggestions.set(true);
  }

  hideSuggestions() {
    this.showSuggestions.set(false);
  }

  applyDateSuggestion(date: NgbDate, suffix?: string) {
    const formattedDate = dateStructToIsoDate(date);
    if (formattedDate) {
      this.applySuggestion({ value: formattedDate, suffix });
    }
  }

  applyDatetimeSuggestion(value: string, suffix?: string) {
    this.applySuggestion({ value, suffix });
  }

  applySuggestion(suggestion: AutocompleteSuggestion) {
    const textarea = this.textareaRef()?.nativeElement;
    if (!textarea) {
      return;
    }

    const tokenStart = this.cursorPosition() - this.token().length;
    const insert = suggestion.value + (suggestion.suffix || '');
    const newText = this.textBeforeCursor().slice(0, tokenStart) + insert + this.textAfterCursor();
    const newCursor = tokenStart + insert.length;

    textarea.value = newText;
    textarea.focus();
    textarea.setSelectionRange(newCursor, newCursor);

    this.text.set(newText);
    this.cursorPosition.set(newCursor);
    this.showSuggestions.set(true);
  }

  onDatepickerPointerdown(event: PointerEvent) {
    const target = event.target;
    const isInteractiveElem =
      target instanceof Element && !!target.closest('select, button, input');

    if (!isInteractiveElem) {
      event.preventDefault();
    }
  }

  onDatepickerFocusout(event: FocusEvent) {
    const related = event.relatedTarget;
    if (related === this.textareaRef()?.nativeElement || this.isInsideDatepicker(related)) {
      return;
    }

    this.hideSuggestions();
  }

  onDatepickerKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.hideSuggestions();
      this.textareaRef()?.nativeElement.focus();
    }
  }

  private submit(event: KeyboardEvent) {
    event.preventDefault();
    this.hideSuggestions();
    this.enterSubmit.emit();
  }

  private moveActive(suggestions: AutocompleteSuggestion[], delta: number) {
    const count = suggestions.length;
    const newIndex = Math.min(
      Math.max(this.activeSuggestionIndex() + delta, 0),
      count - 1,
    );
    this.activeSuggestionIndex.set(newIndex);
  }

  private updateDropdownPosition() {
    let dropdownPosition = getDropdownPosition(
      this.mirrorRef()?.nativeElement,
      this.textareaRef()?.nativeElement,
      this.cursorPosition() - this.token().length,
      this.window,
    );

    const dropdownElem =
      this.datepickerRef()?.nativeElement ||
      this.datetimepickerRef()?.nativeElement ||
      this.dropdownRef()?.nativeElement;
    const textareaLeft =
      this.textareaRef()?.nativeElement.getBoundingClientRect().left;

    if (dropdownElem && textareaLeft !== undefined) {
      const width = dropdownElem.getBoundingClientRect().width;

      const maxLeft =
        this.document.documentElement.clientWidth - textareaLeft - width;
      dropdownPosition = {
        ...dropdownPosition,
        left: Math.min(dropdownPosition.left, maxLeft),
      };
    }

    this.dropdownPosition.set(dropdownPosition);
  }

  private isInsideDatepicker(target: EventTarget | null): boolean {
    const datepicker =
      this.datepickerRef()?.nativeElement ||
      this.datetimepickerRef()?.nativeElement;
    return (
      !!datepicker && target instanceof Node && datepicker.contains(target)
    );
  }
}
