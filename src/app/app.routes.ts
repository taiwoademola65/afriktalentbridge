import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Services } from './services/services';
import { Contacts } from './contacts/contacts';
import { Admin } from './admin/admin';
import { ErrorPage } from './error-page/error-page';
import { authGuard } from './auth-guard';

export const routes: Routes = [
  {path:'', component:Home},
  {path: 'about', component: About},
  {path: 'services', component: Services},
  {path: 'contact', component: Contacts},
  {path: 'admin/:id', component: Admin, canActivate: [authGuard]},
  {path: '**', component: ErrorPage},
];
