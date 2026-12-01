import { Routes } from '@angular/router';
import { AdmissionsComponent } from './pages/admissions.component';
import { CampusComponent } from './pages/campus.component';
import { DegreesComponent } from './pages/degrees.component';
import { HomeComponent } from './pages/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Inicio | Universidad Horizonte' },
  { path: 'programas', component: DegreesComponent, title: 'Programas | Universidad Horizonte' },
  { path: 'campus', component: CampusComponent, title: 'Vida universitaria | Universidad Horizonte' },
  { path: 'admision', component: AdmissionsComponent, title: 'Admisiones | Universidad Horizonte' },
  { path: '**', redirectTo: '' }
];
