import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http'; 
import { Router } from '@angular/router';
import { Usuario } from '../interfaces/usuario.interface';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // AQUÍ USAMOS TU NUEVO DOMINIO LOCAL
  private apiUrl = 'http://api.musicapp.local:8080/api/auth';

  // Mantenemos este array temporal para el registro local (si luego lo pasas a Spring Boot, se quita)
  private usuariosDB: Usuario[] = [
    { id: 1, nombre: 'Manuel', correo: 'manuel@test.com', password: '123456', avatarUrl: 'https://i.pravatar.cc/150?img=11' }
  ];

  private usuarioActual: Usuario | null = null;
  private esNavegador: boolean;

  constructor(
    private router: Router,
    private http: HttpClient, // <-- Inyectamos HttpClient
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.esNavegador = isPlatformBrowser(this.platformId);
    if (this.esNavegador) {
      this.cargarSesionGuardada();
    }
  }

  private cargarSesionGuardada(): void {
    if (!this.esNavegador) return;
    const data = localStorage.getItem('usuarioLogueado');
    if (data) {
      try {
        this.usuarioActual = JSON.parse(data);
        console.log('Sesión recuperada:', this.usuarioActual?.nombre);
      } catch (error) {
        localStorage.removeItem('usuarioLogueado');
      }
    }
  }

  // AHORA EL LOGIN VA AL BACKEND
// ... imports
  login(correo: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { correo, password }).pipe(
      tap(response => {
        this.usuarioActual = response.usuario;
        if (this.esNavegador) {
          localStorage.setItem('usuarioLogueado', JSON.stringify(response.usuario));
          localStorage.setItem('token', response.token); // <-- GUARDAMOS EL TOKEN
          localStorage.setItem('rol', response.rol); 
        }
      })
    );
  }
  
    obtenerRol(): string {
    if (this.esNavegador) {
      return localStorage.getItem('rol') || 'USER';
    }
    return 'USER';
  }

  logout(): void {
    this.usuarioActual = null;
    if (this.esNavegador) {
      localStorage.removeItem('usuarioLogueado');
      localStorage.removeItem('token'); // <-- BORRAMOS EL TOKEN
    }
    this.router.navigate(['/login']);
  }
  
  registrar(nombre: string, correo: string, password: string): boolean {
    // (Esto sigue siendo local por ahora, tu profe no lo pidió en el backend aún)
    const existe = this.usuariosDB.find(u => u.correo === correo);
    if (existe) return false;

    const nuevoUsuario: Usuario = {
      id: this.usuariosDB.length + 1,
      nombre: nombre,
      correo: correo,
      password: password,
      avatarUrl: `https://i.pravatar.cc/150?u=${correo}`
    };

    this.usuariosDB.push(nuevoUsuario);
    return true;
  }

  estaLogueado(): boolean {
    if (this.usuarioActual) return true;
    if (this.esNavegador) {
      return localStorage.getItem('usuarioLogueado') !== null;
    }
    return false;
  }

  obtenerUsuarioActual(): Usuario | null {
    if (this.usuarioActual) return this.usuarioActual;
    if (this.esNavegador) {
      const data = localStorage.getItem('usuarioLogueado');
      if (data) {
        this.usuarioActual = JSON.parse(data);
        return this.usuarioActual;
      }
    }
    return null;
  }
}