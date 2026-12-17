import { Routes } from '@angular/router';
import { LobbyComponent } from './features/lobby/lobby.component';
import { PaseosLobbyComponent } from './features/paseos/paseos-lobby/paseos-lobby.component';
import { PaseoDetailComponent } from './features/paseos/paseo-detail/paseo-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: 'paseos', pathMatch: 'full' },
  { path: 'paseos', component: PaseosLobbyComponent },
  { path: 'paseos/:id', component: PaseoDetailComponent },
  { path: 'proyectos', component: LobbyComponent },
  { path: '**', redirectTo: 'paseos' }
];
