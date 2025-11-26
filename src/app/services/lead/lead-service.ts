import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Lead, LeadPayload } from '../../models';
import { ApiEndpoints } from '../../enums';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LeadService {
  private http = inject(HttpClient);

  // private baseUrl = environment.baseUrl;
  // get baseUrl from environment
  private baseUrl = 'https://localhost:7026/api';
  private apiUrl = `${this.baseUrl}/${ApiEndpoints.LEADS}`;

  state = signal({
    leads: new Map<string, Lead>(),
  });

  createLeadError = signal<string | null>(null);

  getFormattedLeads() {
    const leads = Array.from(this.state().leads.values());
    return leads;
  }

  getLeads(): void {
    const response: Observable<Lead[]> = this.http.get<Lead[]>(this.apiUrl);

    response.subscribe({
      next: (result) => {
        result.forEach((lead) => this.state().leads.set(lead.id, lead));
        this.state.set({ leads: this.state().leads });
      },
      error: (error) => {
        console.error('Something go wrong:', error);
      },
    });
  }

  createLead(payload: LeadPayload) {
    const response = this.http.post<Lead>(this.apiUrl, payload);

    response.subscribe({
      next: (lead) => {
        this.state().leads.set(lead.id, lead);
        this.state.set({ leads: this.state().leads });
        // this.getLeads();
      },
      error: (err) => {
        console.error('Something go wrong:', err);
        this.createLeadError.set(err?.error?.message || 'Error al crear lead');
      },
    });
  }
}
