import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Character } from '../models';
import { map, Observable, of } from 'rxjs';
import { characterAdapter } from '../adapters';

/* single source of truth with signals */
@Injectable({
  providedIn: 'root',
})
export class CharacterService {
  state = signal({
    characters: new Map<number, Character>(),
  });

  constructor() {
    this.getCharacters();
  }

  getFormattedCharacters() {
    return Array.from(this.state().characters.values());
  }

  getCharacterById(id: number) {
    return this.state().characters.get(id);
  }

  getCharacters(): void {
    const mockCharacters: Character[] = [
      { id: 1, name: 'John', lastName: 'Doe', age: 30 },
      { id: 2, name: 'Jane', lastName: 'Smith', age: 25 },
      { id: 3, name: 'Alice', lastName: 'Johnson', age: 28 },
    ];

    of(mockCharacters).subscribe((result) => {
      result.forEach((character) => this.state().characters.set(character.id, character));
      this.state.set({ characters: this.state().characters });
    });
  }

  updateCharacter(character: Character): void {
    const updatedCharacter = { ...character };

    of(updatedCharacter).subscribe((result) => {
      this.state.update((state) => {
        state.characters.set(result.id, result);
        return { characters: state.characters };
      });
    });
    // this.getCharacters();
  }

  private apiUrl = '';
  private http = inject(HttpClient);

  /* getCharacters(): Observable<Character[]> {
    return this.http
      .get<Character[]>(this.apiUrl)
      .pipe(map((characters) => characterAdapter(characters)));
  } */
}
