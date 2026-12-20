import { EventFavorites } from './event-favorites';

describe('EventFavorites', () => {
  it('adds and removes favorites without changing other selected events', () => {
    const favorites = new EventFavorites();

    favorites.toggle(1);
    favorites.toggle(2);
    expect(favorites.favoriteIds()).toEqual([1, 2]);

    favorites.toggle(1);
    expect(favorites.favoriteIds()).toEqual([2]);
  });
});
