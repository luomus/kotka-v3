import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  model,
  signal,
  viewChild
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  NgbDatepicker,
  NgbDateStruct,
  NgbPopover,
  NgbTimepicker,
  NgbTimeStruct,
} from '@ng-bootstrap/ng-bootstrap';
import {
  dateToDateStruct,
  formatIsoDateTime,
  formatDisplayDateTime,
  parseIsoDateTime,
  parseDisplayDateTime,
} from '@kotka/ui/core';

@Component({
  selector: 'kui-datepicker',
  template: `
    <div class="input-group">
      <input
        [class.is-invalid]="isInvalid()"
        class="form-control"
        [placeholder]="placeholderText()"
        [ngModel]="displayValue()"
        (ngModelChange)="onInputChange($event)"
        (blur)="onInputCommit()"
        (keydown.enter)="onInputCommit()"
      />
      <button
        type="button"
        class="btn btn-outline-secondary"
        aria-label="Toggle datepicker"
        [attr.aria-expanded]="dateTimePicker.isOpen()"
        [ngbPopover]="dateTimePickerContent"
        #dateTimePicker="ngbPopover"
        triggers="manual"
        autoClose="outside"
        container="body"
        placement="bottom"
        (click)="toggleDatePicker()"
      >
        <i class="fa fa-calendar-days"></i>
      </button>
    </div>
    <ng-template #dateTimePickerContent>
      @if (includeTime()) {
        <div class="d-flex flex-wrap gap-2 mb-2">
          <ngb-datepicker
            [startDate]="datePickerValue()!"
            [ngModel]="datePickerValue()"
            (ngModelChange)="onDateChange($event)"
          />
          <div>
            <ngb-timepicker
              [disabled]="!timePickerValue()"
              [seconds]="true"
              [ngModel]="timePickerModel()"
              (ngModelChange)="onTimeChange($event)"
            />
            @if (!timePickerValue()) {
              <button class="btn btn-sm btn-outline-secondary" (click)="onAddTime()">Add time</button>
            } @else {
              <button class="btn btn-sm btn-outline-secondary" (click)="onClearTime()">Remove time</button>
            }
          </div>
        </div>
        <button class="btn btn-outline-secondary" (click)="onClear()">Clear</button>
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
  imports: [FormsModule, NgbDatepicker, NgbPopover, NgbTimepicker]
})
export class DatepickerComponent {
  value = model<string>('');
  placeholder = input<string>();
  includeTime = input<boolean>(false);

  displayValue = signal('');
  isInvalid = signal(false);

  datePickerValue = signal<NgbDateStruct | null>(null);
  timePickerValue = signal<NgbTimeStruct | null>(null);
  timePickerModel = computed(() => (this.timePickerValue() ? this.timePickerValue() : { hour: 0, minute: 0, second: 0 }));

  placeholderText = computed(
    () =>
      this.placeholder() ??
      (this.includeTime() ? 'dd.mm.yyyy hh:mm:ss' : 'dd.mm.yyyy'),
  );

  dateTimePickerPopover = viewChild.required<NgbPopover>('dateTimePicker');

  private activeDisplayValue = signal<string>('');
  private activeValue = '';

  constructor() {
    effect(() => {
      const value = this.value();
      if (value === this.activeValue) {
        return;
      }

      const parsed = parseIsoDateTime(value);
      const isValid = parsed.isValid && (this.includeTime() || !parsed.time);
      const activeDisplayValue = isValid ? formatDisplayDateTime(parsed.date, parsed.time) : value;
      this.activeDisplayValue.set(activeDisplayValue);
    });

    effect(() => {
      let activeDisplayValue = this.activeDisplayValue();
      const parsed = parseDisplayDateTime(activeDisplayValue);
      const isValid = parsed.isValid && (this.includeTime() || !parsed.time);
      activeDisplayValue = isValid ? formatDisplayDateTime(parsed.date, parsed.time) : activeDisplayValue;

      this.datePickerValue.set(parsed.date);
      this.timePickerValue.set(this.includeTime() ? parsed.time : null);
      this.displayValue.set(activeDisplayValue);
      this.isInvalid.set(!!activeDisplayValue.trim() && !isValid);
      this.activeDisplayValue.set(activeDisplayValue);

      this.activeValue = isValid ? formatIsoDateTime(parsed.date, parsed.time) : '';
      this.value.set(this.activeValue);
    });
  }

  onInputChange(value: string) {
    this.displayValue.set(value);
  }

  onInputCommit() {
    this.activeDisplayValue.set(this.displayValue());
  }

  toggleDatePicker() {
    this.dateTimePickerPopover().toggle();
  }

  onDateSelect(date: NgbDateStruct | null) {
    this.onDateChange(date);
    this.dateTimePickerPopover().close();
  }

  onDateChange(date: NgbDateStruct | null) {
    this.datePickerValue.set(date);
    this.applyDateAndTime();
  }

  onTimeChange(time: NgbTimeStruct | null) {
    if (!time) {
      return;
    }

    this.timePickerValue.set(time);
    if (this.timePickerValue() && !this.datePickerValue()) {
      this.datePickerValue.set(dateToDateStruct(new Date()));
    }
    this.applyDateAndTime();
  }

  onAddTime() {
    this.onTimeChange(this.timePickerModel());
  }

  onClearTime() {
    this.timePickerValue.set(null);
    this.applyDateAndTime();
  }

  onClear() {
    this.datePickerValue.set(null);
    this.timePickerValue.set(null);
    this.activeDisplayValue.set('');
    this.dateTimePickerPopover().close();
  }

  private applyDateAndTime() {
    this.activeDisplayValue.set(formatDisplayDateTime(this.datePickerValue(), this.timePickerValue()));
  }
}
