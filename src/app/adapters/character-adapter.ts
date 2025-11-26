import { Character } from '../models';

export const characterAdapter = (character: Character[]) =>
  character.map((c) => ({ ...c, name: c.name.toUpperCase() }));
