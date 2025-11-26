import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, Signal } from '@angular/core';
import { Popup } from '../../layout/popup/popup';
import { LeadPopupForm } from '../lead-popup-form/lead-popup-form';
import { LeadService } from '../../services/lead/lead-service';
import { Contact, Lead, Vehicle } from '../../models';

@Component({
  selector: 'app-lead-table',
  imports: [CommonModule, Popup, LeadPopupForm],
  templateUrl: './lead-table.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeadTable {
  contactPopupVisible = false;
  vehiclePopupVisible = false;
  newLeadPopupVisible = false;
  selectedContact: Contact | null = null;
  selectedVehicle: Vehicle | null = null;

  readonly leadService = inject(LeadService);

  leads: Signal<Lead[] | undefined> = computed(() => this.leadService.getFormattedLeads());

  constructor() {
    this.leadService.getLeads();
  }

  openContact(contact: Contact) {
    this.selectedContact = contact;
    this.contactPopupVisible = true;
  }

  openVehicle(vehicle: Vehicle) {
    this.selectedVehicle = vehicle;
    this.vehiclePopupVisible = true;
  }

  openLeadPopupForm() {
    this.newLeadPopupVisible = true;
  }
}
