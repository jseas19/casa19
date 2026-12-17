import { Routes } from '@angular/router';
import { HomeLobbyComponent } from './features/home/home-lobby.component';
import { IlsePageComponent } from './features/ilse/ilse-page.component';
import { PaseosLobbyComponent } from './features/paseos/paseos-lobby/paseos-lobby.component';
import { PaseoDetailComponent } from './features/paseos/paseo-detail/paseo-detail.component';
import { SeguridadPageComponent } from './features/seguridad/seguridad-page.component';
import { WalkingClosetPageComponent } from './features/walking-closet/walking-closet-page.component';

export const routes: Routes = [
  { path: '', component: HomeLobbyComponent },
  { path: 'ilse', component: IlsePageComponent },
  { path: 'paseos', component: PaseosLobbyComponent },
  { path: 'paseos/:id', component: PaseoDetailComponent },
  { path: 'seguridad', component: SeguridadPageComponent },
  { path: 'walking-closet', component: WalkingClosetPageComponent },
  { path: '**', redirectTo: '' }
];
