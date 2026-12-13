import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { HomeComponent } from './features/home/home.component';
import { ProfileComponent } from './features/profile/profile.component';
import { ArtistPanelComponent } from './features/artist-panel/artist-panel.component';
import { AdminComponent } from './features/admin/admin.component'; 
import { AuthGuard } from './core/guards/auth.guard';
import { RedireccionGuard } from './core/guards/redireccion.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'perfil', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: 'artist-panel', component: ArtistPanelComponent, canActivate: [AuthGuard] },
  { path: 'admin', component: AdminComponent, canActivate: [AuthGuard] }, 
  { path: '', canActivate: [RedireccionGuard], children: [] },
  { path: '**', canActivate: [RedireccionGuard], children: [] }
];