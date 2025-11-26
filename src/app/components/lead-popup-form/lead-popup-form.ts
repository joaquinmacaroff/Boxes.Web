import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
  signal,
  WritableSignal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LeadPayload } from '../../models';
import { LeadService } from '../../services/lead/lead-service';
import { LeadPayloadSchema } from '../../services/lead/lead-payload-schema';
import { WorkshopService } from '../../services/workshop/workshop-service';

@Component({
  selector: 'app-lead-popup-form',
  imports: [FormsModule],
  templateUrl: './lead-popup-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeadPopupForm {
  @Input() visible = false;
  @Input() title = '';
  @Output() visibleChange = new EventEmitter<boolean>();
  checkEnableVehicle: boolean = false;
  readonly leadService = inject(LeadService);
  readonly workshopService = inject(WorkshopService);
  workshopItems: Map<number, string> = new Map();

  constructor() {
    this.workshopItems = this.workshopService.getWorkshopItems();
  }

  leadForm = signal<LeadPayload>({
    workshop_id: 2,
    start_at: '',
    duration: '',
    service_type: 1,
    contact: {
      name: '',
      email: '',
      phone: '',
    },
    vehicle: undefined,
  });
  createLeadError = signal<string | null>(null);

  close() {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  enableVehicle() {
    if (!this.leadForm().vehicle) {
      this.leadForm.update((current) => ({
        ...current,
        vehicle: current.vehicle ?? {
          maker: '',
          model: '',
          year: new Date().getFullYear(),
          license_plate: '',
        },
      }));
    } else {
      this.leadForm.update((current) => ({
        ...current,
        vehicle: undefined,
      }));
    }
  }

  createLead(lead: LeadPayload) {
    this.createLeadError.set(null);

    const parsed = LeadPayloadSchema.safeParse(lead);
    if (!parsed.success) {
      const errorMsg = parsed.error.issues.map((e) => e.message).join(', ');
      this.createLeadError.set(errorMsg);
      return;
    }

    this.leadService.createLead(parsed.data);
    this.close();
  }
}
