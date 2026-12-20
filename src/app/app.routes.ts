import { Routes } from '@angular/router';
import { EventList } from './event-list/event-list';
import { EventDetails } from './event-details/event-details';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'events' },
  { path: 'events', component: EventList, title: 'Événements | EventHub' },
  { path: 'events/:id', component: EventDetails, title: 'Détail | EventHub' },
  {
    path: 'about',
    loadComponent: () => import('./about/about').then((module) => module.About),
    title: 'À propos | EventHub',
  },
  { path: '**', component: NotFound, title: 'Page introuvable | EventHub' },
];
