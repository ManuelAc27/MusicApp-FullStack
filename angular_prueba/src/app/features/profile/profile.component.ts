import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DatePipe],
  template: `
    <div class="profile-container">
      <div class="profile-layout">
        
        <button class="btn-back" routerLink="/home">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Volver al inicio
        </button>

        <div class="grid-layout">
          <!-- COLUMNA IZQUIERDA: TARJETA DE PRESENTACIÓN -->
          <div class="card-profile">
            <div class="avatar-wrapper">
              <img [src]="usuario?.avatarUrl || 'https://i.pravatar.cc/300'" alt="Avatar" class="avatar">
              <div class="avatar-glow"></div>
            </div>
            
            <h2>{{ usuario?.nombre }}</h2>
            <p class="correo">{{ usuario?.correo }}</p>
            
            <div class="separator"></div>
            
            <div class="info-stats">
              <div class="stat">
                <span class="stat-label">Plan</span>
                <span class="stat-value">Premium</span>
              </div>
              <div class="stat">
                <span class="stat-label">País</span>
                <span class="stat-value">{{ usuario?.pais || 'No especificado' }}</span>
              </div>
            </div>

            <div class="bio-box" style="margin-bottom: 15px;">
              <h4>Sobre mí</h4>
              <p>{{ usuario?.descripcion || 'Aún no has escrito una biografía.' }}</p>
            </div>

            <!-- BOTÓN DE TÉRMINOS Y CONDICIONES -->
            <button class="btn-terminos" (click)="toggleTerminos()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
              Términos, Condiciones y Permisos
            </button>

            <!-- BOTÓN DE ELIMINAR CUENTA -->
            <button class="btn-eliminar-cuenta" (click)="toggleEliminarCuenta()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/></svg>
              Eliminar mi cuenta
            </button>
          </div>

          <!-- COLUMNA DERECHA: FORMULARIO DE EDICIÓN -->
          <div class="card-form">
            <h2>Editar Perfil</h2>
            <p class="subtitle">Actualiza tu información personal y foto de perfil</p>

            <div class="form-section">
              <h3>Foto de Perfil</h3>
              <div class="file-upload-container">
                <input type="file" (change)="onFileSelected($event)" accept="image/*" id="fileInput">
                <label for="fileInput" class="btn-upload">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
                  Subir Nueva Foto
                </label>
                <span *ngIf="subiendoImagen" class="loading-text">Subiendo imagen...</span>
              </div>
            </div>

            <div class="form-section">
              <h3>Datos Personales</h3>
              <div class="input-group">
                <label>Nombre completo</label>
                <input type="text" [(ngModel)]="usuario.nombre" placeholder="Tu nombre">
              </div>
              
              <div class="input-group">
                <label>Correo Electrónico</label>
                <div class="input-with-button">
                  <input type="email" [(ngModel)]="usuario.correo" disabled class="input-disabled">
                  <button class="btn-secondary" (click)="solicitarCambioCorreo()">Solicitar Cambio</button>
                </div>
                <small class="help-text">Para cambiar tu correo, necesitas aprobación del administrador.</small>
              </div>

              <div class="input-group">
                <label>Biografía</label>
                <textarea [(ngModel)]="usuario.descripcion" rows="4" placeholder="Cuéntanos un poco sobre ti..."></textarea>
              </div>
            </div>

            <button class="btn-save" (click)="guardarCambios()" [disabled]="guardando">
              {{ guardando ? 'Guardando cambios...' : 'Guardar Cambios' }}
            </button>
            
            <p class="msg-exito" *ngIf="mensaje">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>
              {{ mensaje }}
            </p>

            <!-- SECCIÓN: DERECHOS ARCO -->
            <div class="form-section" style="margin-top: 40px; border-bottom: none;">
              <h3 style="color: #ff5252;">Privacidad y Derechos ARCO</h3>
              <p style="color: #a7a7a7; font-size: 13px; margin-bottom: 15px;">
                Solicita acceso, rectificación, cancelación u oposición sobre tus datos personales.
              </p>

              <div class="input-group">
                <label>Tipo de Derecho</label>
                <select [(ngModel)]="tipoArco" style="width: 100%; padding: 14px; background: #242424; border: 1px solid #333; border-radius: 10px; color: white;">
                  <option value="ACCESO">Acceso (Ver qué datos tienen de mí)</option>
                  <option value="CANCELACION">Cancelación (Borrar mi cuenta permanentemente)</option>
                  <option value="OPOSICION">Oposición (No usar mis datos para fines específicos)</option>
                </select>
              </div>

              <div class="input-group">
                <label>Motivo o Descripción (Opcional)</label>
                <input type="text" [(ngModel)]="descripcionArco" placeholder="Explica brevemente tu solicitud">
              </div>

              <button class="btn-secondary" style="width: 100%; padding: 12px; border-color: #ff5252; color: #ff5252;" (click)="solicitarArco()">
                Enviar Solicitud ARCO al Administrador
              </button>
              <p class="msg-exito" style="background: rgba(255, 82, 82, 0.1); color: #ff5252;" *ngIf="mensajeArco">
                {{ mensajeArco }}
              </p>
            </div>

            <!-- Tabla de historial de solicitudes ARCO -->
            <div *ngIf="historialArco.length > 0" style="margin-top: 30px; background: #181818; padding: 20px; border-radius: 10px;">
              <h4 style="color: #fff; margin-top: 0;">Mi Historial de Solicitudes</h4>
              <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                <thead>
                  <tr style="border-bottom: 1px solid #333; color: #a7a7a7; text-align: left;">
                    <th style="padding: 10px;">Tipo</th>
                    <th style="padding: 10px;">Estado</th>
                    <th style="padding: 10px;">Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let sol of historialArco" style="border-bottom: 1px solid #222;">
                    <td style="padding: 10px; color: #fff;">{{ sol.tipo }}</td>
                    <td style="padding: 10px;">
                      <span [ngStyle]="{'color': sol.estado === 'PENDIENTE' ? '#eab308' : (sol.estado === 'APROBADA' ? '#4ade80' : '#ff5252')}">
                        {{ sol.estado }}
                      </span>
                    </td>
                    <td style="padding: 10px; color: #a7a7a7;">{{ sol.fecha_solicitud | date:'short' }}</td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </div>
    </div>

    <!-- ============ MODAL DE TÉRMINOS Y CONDICIONES ============ -->
    <div class="modal-overlay" *ngIf="mostrarTerminos" (click)="toggleTerminos()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        
        <button class="btn-close-modal" (click)="toggleTerminos()">✕</button>

        <div class="terminos-header">
          <div>
            <h2>Términos y Condiciones</h2>
            <p class="terminos-subtitle">Última actualización: Noviembre 2026</p>
          </div>
          <span class="rol-badge" [ngClass]="rolUsuario">
            {{ rolUsuario === 'ADMIN' ? 'Administrador' : (rolUsuario === 'ARTIST' ? 'Artista' : 'Oyente') }}
          </span>
        </div>

        <div class="terminos-body">
          
          <div class="terminos-section">
            <h3>1. Aceptación de los Términos</h3>
            <p>Al acceder y utilizar MusicApp, usted acepta cumplir con estos términos. Si no está de acuerdo, por favor absténgase de usar la plataforma.</p>
          </div>

          <div class="terminos-section">
            <h3>2. Uso de la Plataforma</h3>
            <ul class="lista-detallada">
              <li><strong>Cuenta Personal:</strong> Usted es responsable de mantener la confidencialidad de su contraseña.</li>
              <li><strong>Uso Apropiado:</strong> Queda prohibido usar la plataforma para actividades ilegales, acoso o distribución de malware.</li>
              <li><strong>Contenido Generado:</strong> Usted es el único responsable del contenido que publique.</li>
            </ul>
          </div>

          <div class="terminos-section" *ngIf="rolUsuario === 'USER'">
            <h3>3. Permisos y Restricciones del Oyente</h3>
            <ul class="lista-iconos">
              <li>
                <svg class="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span><strong>Acceso:</strong> Escuchar el catálogo completo de música.</span>
              </li>
              <li>
                <svg class="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span><strong>Biblioteca:</strong> Guardar canciones y álbumes favoritos.</span>
              </li>
              <li>
                <svg class="icon-cross" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                <span><strong>Restricción:</strong> No puede subir música ni acceder al Panel de Administración.</span>
              </li>
            </ul>
          </div>

          <div class="terminos-section" *ngIf="rolUsuario === 'ARTIST'">
            <h3>3. Permisos y Restricciones del Artista</h3>
            <ul class="lista-iconos">
              <li>
                <svg class="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span><strong>Subir Música:</strong> Crear álbumes y agregar canciones.</span>
              </li>
              <li>
                <svg class="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span><strong>Panel de Artista:</strong> Editar sus propios álbumes y portadas.</span>
              </li>
              <li>
                <svg class="icon-cross" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                <span><strong>Restricción:</strong> No puede aprobar cambios de correo ni gestionar otros usuarios.</span>
              </li>
            </ul>
          </div>

          <div class="terminos-section" *ngIf="rolUsuario === 'ADMIN'">
            <h3>3. Permisos y Responsabilidades del Administrador</h3>
            <ul class="lista-iconos">
              <li>
                <svg class="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span><strong>Control Total:</strong> Gestionar usuarios, artistas y solicitudes.</span>
              </li>
              <li>
                <svg class="icon-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                <span><strong>Responsabilidad:</strong> Manejar los datos personales de forma confidencial.</span>
              </li>
            </ul>
          </div>

          <div class="terminos-section" *ngIf="rolUsuario === 'ARTIST' || rolUsuario === 'ADMIN'">
            <h3>4. Propiedad Intelectual</h3>
            <p>Al subir música, usted declara tener los derechos de autor o las licencias necesarias. MusicApp no se hace responsable por infracciones de copyright.</p>
          </div>

          <div class="terminos-section">
            <h3>5. Política de Privacidad y Derechos ARCO</h3>
            <p>Sus datos son tratados conforme a la Ley de Protección de Datos Personales. Usted tiene derecho a:</p>
            <ul class="lista-detallada">
              <li><strong>Acceso:</strong> Conocer qué datos tenemos de usted.</li>
              <li><strong>Rectificación:</strong> Corregir datos inexactos.</li>
              <li><strong>Cancelación:</strong> Solicitar la eliminación de su cuenta.</li>
              <li><strong>Oposición:</strong> Negarse al uso de sus datos para fines específicos.</li>
            </ul>
            <p class="nota-privacidad">Nota: Si usted es Administrador y solicita la cancelación, sus datos serán anonimizados en lugar de borrados, para preservar la integridad de los registros de auditoría del sistema.</p>
          </div>

          <div class="terminos-section">
            <h3>6. Seguridad de la Cuenta</h3>
            <p>Usted es responsable de toda actividad realizada desde su cuenta. Si detecta un uso no autorizado, notifique de inmediato al administrador.</p>
          </div>

        </div>

        <div class="terminos-footer">
          <button class="btn-save" (click)="toggleTerminos()">Aceptar y Cerrar</button>
        </div>

      </div>
    </div>

    <!-- ============ MODAL DE ELIMINACIÓN DE CUENTA ============ -->
    <!-- ============ MODAL DE ELIMINACIÓN DE CUENTA ============ -->
    <div class="modal-overlay" *ngIf="mostrarEliminarCuenta" (click)="toggleEliminarCuenta()">
      <div class="modal-content" (click)="$event.stopPropagation()" style="max-width: 450px; text-align: center;">
        
        <button class="btn-close-modal" (click)="toggleEliminarCuenta()">✕</button>

        <div style="color: #ff5252; margin-bottom: 20px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 60px; height: 60px;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </div>

        <h2 style="color: #fff; margin-top: 0;">¿Eliminar tu cuenta?</h2>
        <p style="color: #a7a7a7; font-size: 14px; line-height: 1.5;">
          Esta acción es <strong>permanente e irreversible</strong>. Se borrarán todas tus canciones, playlists y datos personales.
        </p>

        <!-- PASO 1: Pedir correo de confirmación -->
        <div *ngIf="pasoEliminacion === 1">
          <p style="color: #a7a7a7; font-size: 13px; text-align: left; margin-bottom: 5px;">Escribe tu correo para recibir el código:</p>
          <input type="email" [(ngModel)]="correoEliminacion" placeholder="tu-correo@ejemplo.com" style="width: 100%; padding: 14px; background: #242424; border: 1px solid #ff5252; border-radius: 10px; color: white; margin-bottom: 15px;">

          <button class="btn-rechazar" style="width: 100%; padding: 14px; margin-bottom: 10px; font-size: 15px;" (click)="solicitarTokenEliminacion()">
            Sí, enviar código de eliminación
          </button>
          <button class="btn-secondary" style="width: 100%; padding: 14px; border-color: #555; color: #a7a7a7;" (click)="toggleEliminarCuenta()">
            Cancelar, mantener mi cuenta
          </button>
          <p style="color: #ff5252; font-size: 13px; margin-top: 15px;" *ngIf="mensajeEliminacion">{{ mensajeEliminacion }}</p>
        </div>

        <!-- PASO 2: Ingresar Token -->
        <div *ngIf="pasoEliminacion === 2">
          <p style="color: #4ade80; font-size: 13px; margin-bottom: 15px;">Te enviamos un código a <strong>{{ correoEliminacion }}</strong></p>
          
          <input type="text" [(ngModel)]="tokenEliminacion" placeholder="Ingresa el código de 6 dígitos" style="width: 100%; padding: 14px; background: #242424; border: 1px solid #ff5252; border-radius: 10px; color: white; text-align: center; font-size: 18px; letter-spacing: 5px; margin-bottom: 15px;">
          
          <button class="btn-rechazar" style="width: 100%; padding: 14px; font-size: 15px;" (click)="confirmarEliminacion()">
            Confirmar y Eliminar Definitivamente
          </button>
          
          <p style="color: #ff5252; font-size: 13px; margin-top: 15px;" *ngIf="mensajeEliminacion">{{ mensajeEliminacion }}</p>
        </div>

      </div>
    </div>
      `,
  styles: [`
    :host {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }

    /* ============ CONTENEDOR GENERAL ============ */
    .profile-container {
      min-height: 100vh;
      background: radial-gradient(circle at 20% 0%, #2a1a3e 0%, #121212 45%);
      color: white;
      padding: 40px;
      display: flex;
      justify-content: center;
    }
    .profile-layout { width: 100%; max-width: 1100px; }

    /* ============ BOTÓN VOLVER ============ */
    .btn-back {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      color: #a7a7a7;
      border: none;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      margin-bottom: 30px;
      padding: 8px 0;
      transition: color 0.2s;
    }
    .btn-back:hover { color: #fff; }
    .btn-back svg { width: 18px; height: 18px; }

    /* ============ GRID DE 2 COLUMNAS ============ */
    .grid-layout {
      display: grid;
      grid-template-columns: 350px 1fr;
      gap: 30px;
      align-items: start;
    }

    /* ============ TARJETA DE PERFIL (IZQUIERDA) ============ */
    .card-profile {
      background: rgba(24, 24, 24, 0.7);
      backdrop-filter: blur(10px);
      border: 1px solid #282828;
      border-radius: 16px;
      padding: 30px;
      text-align: center;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }

    .avatar-wrapper {
      position: relative;
      display: inline-block;
      margin-bottom: 20px;
    }
    .avatar {
      width: 140px;
      height: 140px;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid #a855f7;
      position: relative;
      z-index: 2;
    }
    .avatar-glow {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      border-radius: 50%;
      background: #a855f7;
      filter: blur(25px);
      opacity: 0.5;
      z-index: 1;
    }

    .card-profile h2 { margin: 0 0 5px 0; font-size: 24px; font-weight: 600; }
    .correo { color: #a7a7a7; font-size: 14px; margin-bottom: 20px; }
    
    .separator { height: 1px; background: #333; margin: 20px 0; }
    
    .info-stats { display: flex; justify-content: space-around; margin-bottom: 20px; }
    .stat { display: flex; flex-direction: column; }
    .stat-label { font-size: 12px; color: #a7a7a7; text-transform: uppercase; letter-spacing: 1px; }
    .stat-value { font-weight: 600; color: #a855f7; font-size: 16px; margin-top: 4px; }

    .bio-box { text-align: left; background: #242424; padding: 15px; border-radius: 10px; }
    .bio-box h4 { margin: 0 0 8px 0; font-size: 13px; color: #a7a7a7; text-transform: uppercase; font-weight: 600; }
    .bio-box p { margin: 0; font-size: 14px; color: #e0e0e0; line-height: 1.5; }

    /* ============ FORMULARIO DE EDICIÓN (DERECHA) ============ */
    .card-form {
      background: rgba(24, 24, 24, 0.7);
      backdrop-filter: blur(10px);
      border: 1px solid #282828;
      border-radius: 16px;
      padding: 40px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }
    .card-form h2 { margin: 0 0 8px 0; font-size: 28px; font-weight: 600; }
    .subtitle { color: #a7a7a7; margin: 0 0 30px 0; font-size: 14px; }

    .form-section {
      border-bottom: 1px solid #333;
      padding-bottom: 25px;
      margin-bottom: 25px;
    }
    .form-section h3 {
      font-size: 14px;
      color: #a855f7;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0 0 20px 0;
      font-weight: 600;
    }

    /* ============ INPUTS ============ */
    .input-group { margin-bottom: 20px; }
    .input-group label { display: block; color: #a7a7a7; font-size: 13px; margin-bottom: 8px; font-weight: 500; }
    
    .input-group input, .input-group textarea {
      width: 100%;
      padding: 14px;
      background: #242424;
      border: 1px solid #333;
      border-radius: 10px;
      color: white;
      box-sizing: border-box;
      font-size: 15px;
      transition: all 0.2s;
      font-family: inherit;
    }
    .input-group input:focus, .input-group textarea:focus {
      outline: none;
      border-color: #a855f7;
      background: #2a2a2a;
      box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.15);
    }
    .input-group textarea { resize: vertical; }

    /* ============ SUBIR ARCHIVO ============ */
    .file-upload-container { display: flex; align-items: center; gap: 15px; }
    input[type="file"] { display: none; }
    .btn-upload {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: #333;
      color: #fff;
      padding: 12px 24px;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.2s;
      border: 1px solid #444;
    }
    .btn-upload:hover { background: #444; border-color: #a855f7; }
    .btn-upload svg { width: 18px; height: 18px; }
    .loading-text { color: #a855f7; font-size: 13px; font-weight: 500; }

    /* ============ INPUT CON BOTÓN (CORREO) ============ */
    .input-with-button { display: flex; gap: 10px; }
    .input-disabled { opacity: 0.6; cursor: not-allowed; background: #1a1a1a !important; }
    .btn-secondary {
      background: transparent;
      color: #a855f7;
      border: 1px solid #a855f7;
      padding: 0 20px;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 600;
      white-space: nowrap;
      transition: all 0.2s;
      font-family: inherit;
    }
    .btn-secondary:hover { background: rgba(168, 85, 247, 0.1); }
    .help-text { display: block; color: #666; font-size: 12px; margin-top: 8px; }

    /* ============ BOTÓN GUARDAR ============ */
    .btn-save {
      width: 100%;
      padding: 16px;
      background: linear-gradient(135deg, #a855f7, #6366f1);
      color: white;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      font-size: 16px;
      cursor: pointer;
      transition: all 0.2s;
      box-shadow: 0 4px 15px rgba(168, 85, 247, 0.3);
      font-family: inherit;
    }
    .btn-save:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(168, 85, 247, 0.5); }
    .btn-save:disabled { opacity: 0.6; cursor: not-allowed; }

    /* ============ MENSAJE DE ÉXITO ============ */
    .msg-exito {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: #4ade80;
      background: rgba(74, 222, 128, 0.1);
      padding: 12px;
      border-radius: 8px;
      margin-top: 20px;
      font-size: 14px;
      font-weight: 500;
      animation: fadeIn 0.3s ease;
    }
    .msg-exito svg { width: 18px; height: 18px; }

    /* ============ ESTILOS DE TÉRMINOS Y CONDICIONES ============ */
    .btn-terminos {
      width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
      background: #242424; color: #a7a7a7; border: 1px solid #333; padding: 12px;
      border-radius: 10px; cursor: pointer; font-weight: 500; font-size: 13px; transition: all 0.2s;
      font-family: inherit;
    }
    .btn-terminos:hover { background: #333; color: #fff; border-color: #a855f7; }
    .btn-terminos svg { width: 16px; height: 16px; }

    .modal-overlay {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(8px);
      display: flex; justify-content: center; align-items: center;
      z-index: 1000; animation: fadeIn 0.3s ease;
    }

    .modal-content {
      background: linear-gradient(180deg, #1f1f1f 0%, #121212 100%);
      border: 1px solid #333; width: 90%; max-width: 650px; max-height: 85vh;
      border-radius: 16px; padding: 30px; position: relative;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8); overflow-y: auto;
      animation: slideUp 0.3s ease;
    }

    .btn-close-modal {
      position: absolute; top: 20px; right: 20px; background: #242424; color: white;
      border: none; width: 36px; height: 36px; border-radius: 50%;
      cursor: pointer; font-size: 16px; transition: 0.2s; display: flex; align-items: center; justify-content: center;
    }
    .btn-close-modal:hover { background: #ff5252; }

    .terminos-header {
      display: flex; justify-content: space-between; align-items: flex-start;
      border-bottom: 1px solid #333; padding-bottom: 15px; margin-bottom: 20px;
    }
    .terminos-header h2 { margin: 0 0 5px 0; color: #a855f7; font-size: 24px; font-weight: 600; }
    .terminos-subtitle { color: #666; font-size: 12px; margin: 0; }

    .rol-badge {
      padding: 6px 15px; border-radius: 20px; font-size: 12px; font-weight: 600; text-transform: uppercase; white-space: nowrap;
    }
    .rol-badge.USER { background: rgba(168, 85, 247, 0.2); color: #a855f7; }
    .rol-badge.ARTIST { background: rgba(59, 130, 246, 0.2); color: #3b82f6; }
    .rol-badge.ADMIN { background: rgba(239, 68, 68, 0.2); color: #ef4444; }

    .terminos-section { margin-bottom: 25px; }
    .terminos-section h3 { color: #fff; font-size: 16px; margin: 0 0 10px 0; border-left: 3px solid #a855f7; padding-left: 10px; font-weight: 600; }
    .terminos-section p { color: #a7a7a7; font-size: 14px; line-height: 1.6; margin: 0 0 10px 0; }
    
    .lista-detallada { list-style: none; padding: 0; margin: 0; }
    .lista-detallada li { color: #d1d1d1; font-size: 14px; margin-bottom: 8px; line-height: 1.5; padding-left: 15px; position: relative; }
    .lista-detallada li::before { content: "•"; color: #a855f7; position: absolute; left: 0; font-size: 18px; }

    .lista-iconos { list-style: none; padding: 0; margin: 0; }
    .lista-iconos li { color: #d1d1d1; font-size: 14px; margin-bottom: 12px; line-height: 1.4; display: flex; align-items: flex-start; gap: 10px; }
    
    .icon-check { width: 18px; height: 18px; color: #4ade80; flex-shrink: 0; margin-top: 2px; }
    .icon-cross { width: 18px; height: 18px; color: #ff5252; flex-shrink: 0; margin-top: 2px; }
    .icon-warning { width: 18px; height: 18px; color: #eab308; flex-shrink: 0; margin-top: 2px; }

    .nota-privacidad { background: rgba(239, 68, 68, 0.1); border-left: 3px solid #ef4444; padding: 10px; border-radius: 5px; color: #ef4444; font-size: 13px; }

    .terminos-footer { margin-top: 30px; border-top: 1px solid #333; padding-top: 20px; }

    /* ============ BOTÓN Y MODAL DE ELIMINAR CUENTA ============ */
    .btn-eliminar-cuenta {
      width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
      background: transparent; color: #ff5252; border: 1px solid #ff5252; padding: 12px;
      border-radius: 10px; cursor: pointer; font-weight: 500; font-size: 13px; transition: all 0.2s;
      font-family: inherit; margin-top: 10px;
    }
    .btn-eliminar-cuenta:hover { background: rgba(255, 82, 82, 0.1); }
    .btn-eliminar-cuenta svg { width: 16px; height: 16px; }

    .btn-rechazar {
      background: #ff5252; color: white; border: none; border-radius: 10px; 
      cursor: pointer; font-weight: 600; transition: 0.2s;
    }
    .btn-rechazar:hover { background: #ff3333; transform: scale(1.02); }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

    @media (max-width: 900px) {
      .grid-layout { grid-template-columns: 1fr; }
      .profile-container { padding: 20px; }
      .card-form { padding: 25px; }
      .terminos-header { flex-direction: column; gap: 10px; }
    }
  `]
})
export class ProfileComponent implements OnInit {
  usuario: any = {};
  guardando: boolean = false;
  subiendoImagen: boolean = false;
  mensaje: string = '';
  correoEliminacion: string = ''; // <-- Nueva variable
  
  mostrarTerminos: boolean = false;
  rolUsuario: string = 'USER';

  tipoArco: string = 'ACCESO';
  descripcionArco: string = '';
  mensajeArco: string = '';
  historialArco: any[] = [];

  // Variables para Eliminación de Cuenta
  mostrarEliminarCuenta: boolean = false;
  pasoEliminacion: 1 | 2 = 1;
  tokenEliminacion: string = '';
  mensajeEliminacion: string = '';

  constructor(
    private apiService: ApiService, 
    private authService: AuthService, 
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const userLogueado = this.authService.obtenerUsuarioActual();
    this.usuario = { ...userLogueado }; 
    this.cargarHistorialArco();
    this.rolUsuario = this.authService.obtenerRol();
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.subiendoImagen = true;
      this.apiService.subirImagen(file).subscribe({
        next: (res) => {
          this.usuario.avatarUrl = `http://api.musicapp.local:8080/uploads/${res.filename}`;
          this.subiendoImagen = false;
          this.cdr.detectChanges();
        },
        error: () => {
          this.subiendoImagen = false;
          alert('Error al subir la imagen');
        }
      });
    }
  }

  guardarCambios() {
    this.guardando = true;
    this.apiService.actualizarPerfil(this.usuario.id, this.usuario).subscribe({
      next: (res) => {
        localStorage.setItem('usuarioLogueado', JSON.stringify(res));
        this.usuario = { ...res };
        this.guardando = false;
        this.mensaje = '¡Perfil actualizado con éxito!';
        this.cdr.detectChanges();
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: () => {
        this.guardando = false;
        alert('Error al guardar los cambios');
      }
    });
  }

  solicitarCambioCorreo() {
    const nuevoCorreo = prompt('Ingresa tu nuevo correo electrónico:');
    if (nuevoCorreo) {
      this.apiService.solicitarCambioCorreo(this.usuario.id, nuevoCorreo).subscribe({
        next: () => {
          alert('Solicitud enviada al Administrador. Revisa tu nuevo correo para obtener el Token.');
        },
        error: () => {
          alert('Error al solicitar el cambio de correo');
        }
      });
    }
  }

  solicitarArco() {
    const data = {
      usuarioId: this.usuario.id,
      tipo: this.tipoArco,
      descripcion: this.descripcionArco
    };

    this.apiService.solicitarArco(data).subscribe({
      next: () => {
        this.mensajeArco = 'Solicitud ARCO enviada correctamente al Admin.';
        this.descripcionArco = '';
        this.cargarHistorialArco();
        this.cdr.detectChanges();
        setTimeout(() => this.mensajeArco = '', 4000);
      },
      error: () => alert('Error al enviar la solicitud ARCO')
    });
  }

  cargarHistorialArco() {
    if (!this.usuario || !this.usuario.id) return;
    this.apiService.getMisSolicitudesArco(this.usuario.id).subscribe({
      next: (data) => {
        this.historialArco = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al cargar historial', err)
    });
  }

  toggleTerminos() {
    this.mostrarTerminos = !this.mostrarTerminos;
  }

  // ============ LÓGICA DE ELIMINACIÓN DE CUENTA ============
  toggleEliminarCuenta() {
    this.mostrarEliminarCuenta = !this.mostrarEliminarCuenta;
    if (!this.mostrarEliminarCuenta) {
      this.pasoEliminacion = 1;
      this.tokenEliminacion = '';
      this.mensajeEliminacion = '';
      this.correoEliminacion = ''; // Limpiamos el correo al cerrar
    }
  }

  solicitarTokenEliminacion() {
    this.mensajeEliminacion = '';
    
    if (!this.correoEliminacion) {
      alert('Por favor, escribe tu correo electrónico para continuar.');
      return;
    }

    if (confirm(`¿Estás seguro? Se enviará un código a ${this.correoEliminacion} para confirmar la eliminación permanente.`)) {
      this.apiService.solicitarEliminacionCuenta(this.correoEliminacion).subscribe({
        next: () => {
          this.pasoEliminacion = 2;
          this.mensajeEliminacion = `Código enviado a ${this.correoEliminacion}. Revisa tu correo.`;
          this.cdr.detectChanges();
        },
        error: (err) => {
          // Si el correo no existe en la BD, el backend nos dará un error
          this.mensajeEliminacion = err.error?.error || 'Error al solicitar la eliminación. Verifica que el correo exista.';
          this.cdr.detectChanges();
        }
      });
    }
  }

  confirmarEliminacion() {
    const tokenLimpio = this.tokenEliminacion.trim();
    if (!tokenLimpio) return alert('Ingresa el código');
    
    // Enviamos: el correo donde llegó el token, el token, y el correo del usuario logueado
    this.apiService.confirmarEliminacionCuenta(
      this.correoEliminacion, // El correo que escribió (destino)
      tokenLimpio, 
      this.usuario.correo     // El correo de la cuenta logueada
    ).subscribe({
      next: () => {
        alert('Tu cuenta ha sido eliminada permanentemente. Cerrando sesión...');
        this.authService.logout();
      },
      error: (err) => {
        this.mensajeEliminacion = err.error?.error || 'Código inválido.';
        this.cdr.detectChanges();
      }
    });
  }
}