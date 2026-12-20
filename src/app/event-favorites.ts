import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class EventFavorites {
  readonly favoriteIds = signal<number[]>([]);

  toggle(id: number): void {
    this.favoriteIds.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
  }

  isFavorite(id: number): boolean {
    return this.favoriteIds().includes(id);
  }
}
