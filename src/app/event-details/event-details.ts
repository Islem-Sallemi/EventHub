import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EventFavorites } from '../event-favorites';
import { EVENTS } from '../events';

@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  protected readonly event = computed(() => {
    const id = Number(this.params().get('id'));
    return Number.isInteger(id) && id > 0 ? EVENTS.find((item) => item.id === id) : undefined;
  });

  constructor(protected readonly favorites: EventFavorites) {}
}
