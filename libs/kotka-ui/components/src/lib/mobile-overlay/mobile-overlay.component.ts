import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  input,
  OnDestroy,
  signal,
  viewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';

const BODY_OPEN_CLASS = 'mobile-overlay-open';

@Component({
  selector: 'kui-mobile-overlay',
  template: `
    <button
      #toggleButton
      type="button"
      class="btn btn-outline-secondary d-flex d-md-none align-items-center gap-2 w-100"
      [attr.aria-controls]="panelId()"
      [attr.aria-expanded]="expanded()"
      (click)="toggle()"
    >
      @if (icon(); as icon) {
        <i class="fa-solid" [class]="icon" aria-hidden="true"></i>
      }
      <span>{{ title() }}</span>
      @if (badge(); as badge) {
        <span class="badge text-bg-secondary">{{ badge }}</span>
      }
      <i class="fa-solid fa-chevron-right ms-auto" aria-hidden="true"></i>
    </button>
    <section
      class="mobile-overlay"
      [id]="panelId()"
      [class.mobile-collapsed]="!expanded()"
      (keydown.escape)="onEscape($event)"
    >
      <div class="mobile-overlay-header d-flex d-md-none align-items-center">
        <h2 class="mb-0">{{ title() }}</h2>
        <button
          #closeButton
          type="button"
          class="btn btn-lg btn-close ms-auto"
          aria-label="Close"
          (click)="close()"
        ></button>
      </div>
      <ng-content></ng-content>
      <div class="mobile-overlay-footer d-md-none">
        <ng-content select="[kuiMobileOverlayFooter]"></ng-content>
      </div>
    </section>
  `,
  styleUrls: ['./mobile-overlay.component.scss'],
  host: {
    '[class.fill-height]': 'fillHeight()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileOverlayComponent implements OnDestroy {
  private document = inject(DOCUMENT);

  title = input.required<string>();
  panelId = input.required<string>();
  icon = input<string>();
  badge = input<string>();
  fillHeight = input(false);

  expanded = signal(false);

  private toggleButton =
    viewChild.required<ElementRef<HTMLButtonElement>>('toggleButton');
  private closeButton =
    viewChild.required<ElementRef<HTMLButtonElement>>('closeButton');

  constructor() {
    effect(() => {
      this.updateBodyClass(this.expanded());
    });
  }

  ngOnDestroy() {
    this.updateBodyClass(false);
  }

  toggle() {
    if (this.expanded()) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    this.expanded.set(true);
    setTimeout(() => this.closeButton().nativeElement.focus());
  }

  close() {
    this.expanded.set(false);
    this.toggleButton().nativeElement.focus();
  }

  onEscape(event: Event) {
    if (!event.defaultPrevented) {
      this.close();
    }
  }

  private updateBodyClass(open: boolean) {
    if (open) {
      this.document.body.classList.add(BODY_OPEN_CLASS);
    } else {
      this.document.body.classList.remove(BODY_OPEN_CLASS);
    }
  }
}
