import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service'; // <-- Importante

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  // Ahora hay 3 modos: login, registro y recuperar
  modo: 'login' | 'registro' | 'recuperar' = 'login';

  nombre: string = '';
  correo: string = '';
  password: string = '';
  confirmarPassword: string = '';

  // Variables para la recuperación de contraseña
  codigoRecuperacion: string = '';
  nuevaPassword: string = '';
  pasoRecuperacion: 1 | 2 = 1; // Paso 1: Pedir correo. Paso 2: Pedir código y nueva contraseña.

  errorMensaje: string = '';
  exitoMensaje: string = '';
  cargando: boolean = false;

  constructor(
    private authService: AuthService, 
    private apiService: ApiService, // <-- Inyectamos ApiService
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (this.authService.estaLogueado()) {
      this.router.navigate(['/home']);
    }
  }

  cambiarModo(nuevoModo: 'login' | 'registro' | 'recuperar'): void {
    this.modo = nuevoModo;
    // Limpiamos todos los campos al cambiar de vista
    this.errorMensaje = '';
    this.exitoMensaje = '';
    this.nombre = '';
    this.correo = '';
    this.password = '';
    this.confirmarPassword = '';
    this.codigoRecuperacion = '';
    this.nuevaPassword = '';
    this.pasoRecuperacion = 1;
  }

  onLogin(): void {
    this.errorMensaje = '';
    this.exitoMensaje = '';

    if (!this.correo || !this.password) {
      this.errorMensaje = 'Por favor, completa todos los campos.';
      return;
    }

    this.cargando = true;

    this.authService.login(this.correo, this.password).subscribe({
      next: (usuario) => {
        this.cargando = false;
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.cargando = false;
        this.errorMensaje = 'Credenciales incorrectas. Verifica tus datos.';
        this.cdr.detectChanges();
      }
    });
  }
  onRegistro(): void {
    this.errorMensaje = '';
    this.exitoMensaje = '';

    if (!this.nombre || !this.correo || !this.password || !this.confirmarPassword) {
      this.errorMensaje = 'Por favor, completa todos los campos.';
      return;
    }

    if (this.password.length < 6) {
      this.errorMensaje = 'La contraseña debe tener al menos 6 caracteres.';
      return;
    }

    if (this.password !== this.confirmarPassword) {
      this.errorMensaje = 'Las contraseñas no coinciden.';
      return;
    }

    this.cargando = true;

    // LLAMADA REAL AL BACKEND
    this.apiService.registrarUsuario(this.nombre, this.correo, this.password).subscribe({
      next: (res) => {
        this.cargando = false;
        this.exitoMensaje = '¡Cuenta creada! Ahora puedes iniciar sesión.';
        setTimeout(() => {
          this.cambiarModo('login');
          this.correo = '';
          this.password = '';
          this.nombre = '';
          this.confirmarPassword = '';
        }, 2000);
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.cargando = false;
        this.errorMensaje = err.error?.error || 'Error al crear la cuenta.';
        this.cdr.detectChanges();
      }
    });
  }
  
  // ============ LÓGICA DE RECUPERACIÓN ============
  
  // Paso 1: Enviar el correo para recibir el código
  solicitarCodigo(): void {
    this.errorMensaje = '';
    this.exitoMensaje = '';

    if (!this.correo) {
      this.errorMensaje = 'Por favor, ingresa tu correo.';
      return;
    }

    this.cargando = true;
    this.apiService.solicitarRecuperacion(this.correo).subscribe({
      next: (res) => {
        this.cargando = false;
        this.pasoRecuperacion = 2;
        this.exitoMensaje = '¡Código enviado! Revisa tu correo electrónico (y la carpeta de spam).';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.cargando = false;
        console.error('Error del servidor:', err); // Esto lo verás en la consola F12 del navegador
        this.errorMensaje = err.error?.message || err.error?.error || 'Error al enviar el código.';
        this.cdr.detectChanges();
      }
    });
  }

  // Paso 2: Enviar el código y la nueva contraseña
  cambiarContrasena(): void {
    this.errorMensaje = '';
    this.exitoMensaje = '';

    if (!this.codigoRecuperacion || !this.nuevaPassword) {
      this.errorMensaje = 'Por favor, ingresa el código y tu nueva contraseña.';
      return;
    }

    this.cargando = true;
    this.apiService.cambiarPassword(this.correo, this.codigoRecuperacion, this.nuevaPassword).subscribe({
      next: (res) => {
        this.cargando = false;
        this.exitoMensaje = '¡Contraseña cambiada con éxito! Ya puedes iniciar sesión.';
        setTimeout(() => {
          this.cambiarModo('login');
        }, 2000);
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.cargando = false;
        this.errorMensaje = err.error?.error || 'Error al cambiar la contraseña.';
        this.cdr.detectChanges();
      }
    });
  }
}