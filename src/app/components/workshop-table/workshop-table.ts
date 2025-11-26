import { ChangeDetectionStrategy, Component, computed, inject, Signal } from '@angular/core';
import { Workshop } from '../../models/workshop.model';
import { WorkshopService } from '../../services/workshop/workshop-service';

@Component({
  selector: 'app-workshop-table',
  imports: [],
  templateUrl: './workshop-table.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkshopTable {
  readonly workshopService = inject(WorkshopService);
  workshops: Signal<Workshop[] | undefined> = computed(() =>
    this.workshopService.getFormattedWorkshops()
  );

  constructor() {
    this.workshopService.getWorkshops();
  }
}
