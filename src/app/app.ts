import { ChangeDetectionStrategy, Component, computed, inject, Signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CharacterService } from './services';
import { Character } from './models';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AdminDashboard],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // protected readonly title = signal('Boxes.Web');
  title = 'angular-services';
  characterService = inject(CharacterService);
  // characters: Character[] = [] as Character[];
  // characters: Signal<Character[] | undefined> = toSignal(this.characterService.getCharacters());
  characters: Signal<Character[] | undefined> = computed(() =>
    this.characterService.getFormattedCharacters()
  );

  /* constructor() {
    this.characterService
      .getCharacters()
      .pipe(takeUntilDestroyed())
      .subscribe((chars) => {
        this.characters = chars;
      });
  } */
}
