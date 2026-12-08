import { Component, computed, inject, input } from '@angular/core';
import {
  botanical,
  bryophytes,
  bryophytesV2,
  bryophytesV3,
  fungi,
  herma4607,
  insectaDet,
  insectaDetV2,
  insectaV2,
  invertebrateBox,
  invertebrateJar,
  invertebrateTube,
  invertebrateTubeQr,
  kuopioBotanical,
  LabelDesignerComponent,
  minimal,
  ouluFungi,
  ouluZoo,
  qrTaxon,
  slide,
  SpecimenLabelDesignerService,
  temporary,
  turkuBotanical,
  turkuNoAbundance,
  vascularPlants,
  vertebrate,
  vertebrateCollection,
  vertebrateEntry,
} from '@kotka/ui/label-designer';
import { toObservable } from '@angular/core/rxjs-interop';
import { UserService } from '@kotka/ui/core';
import { map, shareReplay, startWith, switchMap } from 'rxjs/operators';
import { SpinnerComponent } from '@kotka/ui/components';
import { combineLatest, Observable, of } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { ILabelData, ILabelField } from '@luomus/label-designer';
import { SearchField, SearchResult } from '@kotka/shared/models';

interface LabelDataResult {
  value?: ILabelData[];
  loading: boolean;
}

interface ViewModel {
  fields?: ILabelField[];
  data?: ILabelData[];
  dataLoading: boolean;
}

@Component({
  selector: 'kotka-specimen-label-designer',
  template: `
    @if (vm$ | async; as vm) {
      @if (vm.fields && !vm.dataLoading) {
        <kui-label-designer
          [defaultAvailableFields]="vm.fields"
          [data]="vm.data"
          [setupStorageKey]="setupStorageKey()"
          [columnMapStorageKey]="colMapStorageKey()"
          [templates]="templates"
        />
      } @else {
        <kui-spinner></kui-spinner>
      }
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
  imports: [LabelDesignerComponent, SpinnerComponent, AsyncPipe],
  standalone: true,
})
export class SpecimenLabelDesignerComponent {
  private userService = inject(UserService);
  private labelDesignerService = inject(SpecimenLabelDesignerService);

  fields = input.required<SearchField[]>();
  data = input<SearchResult[]>();

  allFields$: Observable<ILabelField[]>;
  labelData$: Observable<LabelDataResult>;
  vm$: Observable<ViewModel>;

  setupStorageKey = computed(() =>
    `ld-setup-${this.userService.user()?.id}`
  );
  colMapStorageKey = computed(() =>
    `ld-col-map-${this.userService.user()?.id}`
  );

  templates = [
    fungi,
    insectaDet,
    vertebrate,
    botanical,
    bryophytes,
    vascularPlants,
    insectaV2,
    insectaDetV2,
    minimal,
    herma4607,
    temporary,
    kuopioBotanical,
    invertebrateBox,
    invertebrateJar,
    invertebrateTube,
    invertebrateTubeQr,
    vertebrateCollection,
    vertebrateEntry,
    qrTaxon,
    slide,
    bryophytesV2,
    bryophytesV3,
    ouluFungi,
    ouluZoo,
    turkuBotanical,
    turkuNoAbundance,
  ];

  constructor() {
    this.allFields$ = toObservable(this.fields).pipe(
      map((fields) => this.labelDesignerService.getAllFields(fields)),
      shareReplay(1),
    );

    this.labelData$ = combineLatest([
      this.allFields$,
      toObservable(this.data),
    ]).pipe(
      switchMap(([fields, data]) => {
        if (fields && data) {
          return this.labelDesignerService.getData(fields, data).pipe(
            map((data) => ({ value: data, loading: false })),
            startWith({ loading: true }),
          );
        }
        return of({ loading: false });
      }),
    );

    this.vm$ = combineLatest([
      this.allFields$,
      this.labelData$,
    ]).pipe(
      map(([fields, data]) => ({
        fields,
        data: data?.value,
        dataLoading: data?.loading,
      })),
      startWith({ dataLoading: false }),
    );
  }
}
