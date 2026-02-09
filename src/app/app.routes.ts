import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import {  EventList} from './events/event-list/event-list';
import { EventForm } from './events/event-form/event-form';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
    { path: '', component: Dashboard},
        { path: 'login', component: Login },
  { path: 'register', component: Register },

  { path: 'events', component: EventList },
  { path: 'events/add', component: EventForm},
  { path: 'events/edit/:id', component: EventForm }
];
