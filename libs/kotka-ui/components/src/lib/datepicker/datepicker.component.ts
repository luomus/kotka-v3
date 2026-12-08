import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  HostListener,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  NgbDatepicker,
  NgbDateStruct,
  NgbPopover,
  NgbTimeStruct,
} from '@ng-bootstrap/ng-bootstrap';
import {
  formatIsoDateTime,
  formatDisplayDateTime,
  parseIsoDateTime,
  parseDisplayDateTime,
} from '@kotka/ui/core';
import { DatetimepickerComponent } from './datetimepicker.component';

@Component({
  selector: 'kui-datepicker',
  template: `
    <div class="input-group">
      <input
        [class.is-invalid]="isInvalid()"
        class="form-control"
        [placeholder]="placeholderText()"
        [attr.aria-label]="ariaLabel()"
        [ngModel]="displayValue()"
        (ngModelChange)="onInputChange($event)"
        (blur)="onInputCommit()"
        (keydown.enter)="onInputCommit()"
      />
      <button
        #popoverElement
        type="button"
        class="btn btn-outline-secondary"
        aria-label="Toggle datepicker"
        [attr.aria-expanded]="dateTimePicker.isOpen()"
        [ngbPopover]="popoverContent"
        #dateTimePicker="ngbPopover"
        triggers="manual"
        autoClose="outside"
        container="body"
        [placement]="['bottom', 'bottom-end', 'top', 'top-end', 'auto']"
        (click)="toggleDatePicker()"
      >
        <i class="fa fa-calendar-days"></i>
      </button>
    </div>
    <ng-template #popoverContent>
      @if (includeTime()) {
        <kui-datetimepicker
          [value]="datetimePickerValue()"
          (valueChange)="onDatetimeChange($event)"
          (apply)="popover().close()"
        >
          <button type="button" class="btn btn-outline-secondary" (click)="onClear()">Clear</button>
        </kui-datetimepicker>
      } @else {
        <ngb-datepicker
          [startDate]="datePickerValue()!"
          [ngModel]="datePickerValue()"
          (ngModelChange)="onDateSelect($event)"
        />
      }
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, NgbDatepicker, NgbPopover, DatetimepickerComponent]
})
export class DatepickerComponent {
  value = model<string>('');
  placeholder = input<string>();
  ariaLabel = input<string>();
  includeTime = input<boolean>();

  displayValue = signal('');
  isInvalid = signal(false);

  datePickerValue = signal<NgbDateStruct | null>(null);
  timePickerValue = signal<NgbTimeStruct | null>(null);

  datetimePickerValue = computed(() => formatIsoDateTime(this.datePickerValue(), this.timePickerValue()));

  placeholderText = computed(
    () =>
      this.placeholder() ??
      (this.includeTime() ? 'dd.mm.yyyy hh:mm:ss' : 'dd.mm.yyyy'),
  );

  popoverElement = viewChild.required<ElementRef>('popoverElement');
  popover = viewChild.required<NgbPopover>('dateTimePicker');

  private activeDisplayValue = '';
  private activeValue = '';

  constructor() {
    effect(() => {
      const value = this.value();
      const includeTime = this.includeTime();

      if (value !== this.activeValue) {
        const parsed = parseIsoDateTime(value);
        const isValid = parsed.isValid && (includeTime || !parsed.time);
        this.activeDisplayValue = isValid ? formatDisplayDateTime(parsed.date, parsed.time) : value;
      }

      this.applyDisplayValue(this.activeDisplayValue, includeTime);
    });
  }

  @HostListener('window:resize')
  onResize() {
    this.popover().close();
  }

  onInputChange(value: string) {
    this.displayValue.set(value);
  }

  onInputCommit() {
    this.applyDisplayValue(this.displayValue(), this.includeTime());
  }

  toggleDatePicker() {
    this.popover().toggle();
  }

  onDateSelect(date: NgbDateStruct | null) {
    this.value.set(formatIsoDateTime(date, null));
    this.popover().close();
  }

  onDatetimeChange(value: string) {
    this.value.set(value);
  }

  onClear() {
    this.value.set('');
    this.popover().close();
  }

  private applyDisplayValue(displayValue: string, includeTime?: boolean) {
    const parsed = parseDisplayDateTime(displayValue);
    const isValid = parsed.isValid && (includeTime || !parsed.time);

    this.activeDisplayValue = isValid ? formatDisplayDateTime(parsed.date, parsed.time) : displayValue;
    this.activeValue = isValid ? formatIsoDateTime(parsed.date, parsed.time) : '';

    this.datePickerValue.set(parsed.date);
    this.timePickerValue.set(includeTime ? parsed.time : null);
    this.displayValue.set(this.activeDisplayValue);
    this.isInvalid.set(!!this.activeDisplayValue.trim() && !isValid);
    this.value.set(this.activeValue);
  }
}
