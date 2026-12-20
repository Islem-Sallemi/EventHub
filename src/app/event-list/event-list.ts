import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventCard } from '../event-card/event-card';
import { EventFavorites } from '../event-favorites';
import { EVENTS } from '../events';

@Component({
  selector: 'app-event-list',
  imports: [EventCard, RouterLink],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  protected readonly events = EVENTS;
  protected readonly selectedCategory = signal('Tous');
  protected readonly categories = ['Tous', ...new Set(EVENTS.map((event) => event.category))];
  protected readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    return category === 'Tous'
      ? this.events
      : this.events.filter((event) => event.category === category);
  });

  constructor(protected readonly favorites: EventFavorites) {}

  protected toggleFavorite(id: number): void {
    this.favorites.toggle(id);
  }
}
