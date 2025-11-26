import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LeadTable } from '../lead-table/lead-table';
import { WorkshopTable } from '../workshop-table/workshop-table';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, LeadTable, WorkshopTable],
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard {
  activeTab: 'leads' | 'workshops' = 'leads';
}
