import { inject, Injectable, signal } from '@angular/core';
import { ApiEndpoints } from '../../enums';
import { Workshop } from '../../models';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WorkshopService {
  private http = inject(HttpClient);

  state = signal({
    workshops: new Map<number, Workshop>(),
  });

  // get baseUrl from environment
  private baseUrl = 'https://localhost:7026/api';
  private apiUrl = `${this.baseUrl}/${ApiEndpoints.WORKSHOPS}`;

  getFormattedWorkshops() {
    const workshops = Array.from(this.state().workshops.values());
    return workshops;
  }

  getWorkshops(): void {
    const response: Observable<Workshop[]> = this.http.get<Workshop[]>(this.apiUrl);

    response.subscribe({
      next: (result) => {
        result.forEach((workshop) => this.state().workshops.set(workshop.id, workshop));
        this.state.set({ workshops: this.state().workshops });
      },
      error: (error) => {
        console.error('Something go wrong:', error);
      },
    });
  }

  getWorkshopItems(): Map<number, string> {
    let items: Map<number, string> = new Map();
    const response: Observable<Workshop[]> = this.http.get<Workshop[]>(this.apiUrl);

    response.subscribe({
      next: (result) => {
        result.forEach((lead) => items.set(lead.id, lead.name));
        return items;
      },
      error: (error) => {
        console.error('Something go wrong:', error);
      },
    });

    return items;
  }
}
