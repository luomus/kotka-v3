import { Component, computed, inject } from '@angular/core';
import {
  LabelDesignerComponent,
  genericLabel,
  botanical,
  fungi,
  insectaDet,
  vertebrate,
  SpecimenLabelDesignerService,
} from '@kotka/ui/label-designer';
import { ApiClient, UserService } from '@kotka/ui/core';
import { KotkaDocumentType } from '@kotka/shared/models';
import { AsyncPipe } from '@angular/common';
import { SpinnerComponent } from '@kotka/ui/components';
import { map } from 'rxjs/operators';

@Component({
  selector: 'kotka-generic-label-designer',
  template: `
    @if (fields$ | async; as fields) {
      <kui-label-designer
        [defaultAvailableFields]="fields"
        [setupStorageKey]="setupStorageKey()"
        [columnMapStorageKey]="colMapStorageKey()"
        [templates]="templates"
      />
    } @else {
      <kui-spinner></kui-spinner>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex: 1 1 auto;
      min-height: 0;
    }
  `,
  imports: [LabelDesignerComponent, AsyncPipe, SpinnerComponent],
  standalone: true,
})
export class GenericLabelDesignerComponent {
  private userService = inject(UserService);
  private labelDesignerService = inject(SpecimenLabelDesignerService);
  private apiClient = inject(ApiClient);

  fields$ = this.apiClient.getSearchFields(KotkaDocumentType.specimen, 'unit').pipe(
    map((fields) => (
      this.labelDesignerService.getAllFields(fields)
    )),
  );

  setupStorageKey = computed(() =>
    `ld-generic-setup-${this.userService.user()?.id}`
  );
  colMapStorageKey = computed(() =>
    `ld-col-map-${this.userService.user()?.id}`
  );

  templates = [genericLabel, fungi, insectaDet, vertebrate, botanical];
}
