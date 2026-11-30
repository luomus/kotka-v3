import { ChangeDetectionStrategy, Component, computed, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { dateToDateStruct, formatIsoDateTime, parseIsoDateTime } from '@kotka/ui/core';
import { NgbDatepicker, NgbDateStruct, NgbTimepicker, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'kui-datetimepicker',
  imports: [FormsModule, NgbDatepicker, NgbTimepicker],
  template: `
    <div class="d-flex flex-wrap gap-2 mb-2">
      <ngb-datepicker
        [startDate]="parsedValue().date!"
        [ngModel]="parsedValue().date"
        (ngModelChange)="onDateChange($event)"
      />
      <div>
        <ngb-timepicker
          [disabled]="!parsedValue().time"
          [seconds]="true"
          [ngModel]="timePickerModel()"
          (ngModelChange)="onTimeChange($event)"
        />
        @if (!parsedValue().time) {
          <button type="button" class="btn btn-sm btn-outline-secondary" (click)="onAddTime()">Add time</button>
        } @else {
          <button type="button" class="btn btn-sm btn-outline-secondary" (click)="onClearTime()">Remove time</button>
        }
      </div>
    </div>
    <div class="d-flex justify-content-end gap-2">
      <button
        type="button"
        class="btn btn-primary"
        [disabled]="!parsedValue().isValid || !timeIsValid()"
        (click)="apply.emit(value())"
      >
        Apply
      </button>
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatetimepickerComponent {
  value = model<string>('');
  apply = output<string>();

  parsedValue = computed(() => parseIsoDateTime(this.value()));
  timePickerModel = computed(() => this.parsedValue().time ?? { hour: 0, minute: 0, second: 0 });
  timeIsValid = signal(true);

  onDateChange(date: NgbDateStruct | null) {
    this.value.set(formatIsoDateTime(date, this.parsedValue().time));
  }

  onTimeChange(time: NgbTimeStruct | null) {
    this.timeIsValid.set(!!time);
    if (!time) {
      return;
    }

    const date = this.parsedValue().date ?? dateToDateStruct(new Date());
    this.value.set(formatIsoDateTime(date, time));
  }

  onAddTime() {
    this.onTimeChange(this.timePickerModel());
  }

  onClearTime() {
    this.timeIsValid.set(true);
    this.value.set(formatIsoDateTime(this.parsedValue().date, null));
  }
}
