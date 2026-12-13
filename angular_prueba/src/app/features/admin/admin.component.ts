import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="admin-container">
      <header class="header-admin">
        <div class="header-title">
          <h1>Panel de Administrador 🛡️</h1>
          <p>Gestiona solicitudes, derechos ARCO y usuarios de la plataforma</p>
        </div>
        <button routerLink="/home" class="btn-back">← Volver al Home</button>
      </header>

      <!-- PESTAÑAS (TABS) -->
      <div class="tabs-container">
        <button class="tab-btn" [class.active]="tabActual === 'arco'" (click)="tabActual = 'arco'">
          Derechos ARCO
          <span class="tab-count" *ngIf="solicitudesArco.length > 0">{{ solicitudesArco.length }}</span>
        </button>
        <button class="tab-btn" [class.active]="tabActual === 'correos'" (click)="tabActual = 'correos'">
          Cambios de Correo
          <span class="tab-count" *ngIf="solicitudesCorreo.length > 0">{{ solicitudesCorreo.length }}</span>
        </button>
        <button class="tab-btn" [class.active]="tabActual === 'usuarios'" (click)="tabActual = 'usuarios'">
          Lista de Usuarios
          <span class="tab-count" *ngIf="listaUsuarios.length > 0">{{ listaUsuarios.length }}</span>
        </button>
      </div>

      <!-- ========================================== -->
      <!-- PESTAÑA 1: DERECHOS ARCO -->
      <!-- ========================================== -->
      <div class="tab-content" *ngIf="tabActual === 'arco'">
        <div class="card-panel">
          <h2>Solicitudes de Derechos ARCO</h2>
          <table class="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Usuario</th>
                <th>Rol</th>
                <th>Tipo de Derecho</th>
                <th>Descripción</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let arco of solicitudesArco">
                <td data-label="ID">#{{ arco.id }}</td>
                <td data-label="Usuario">
                  <div class="cell-value-right">
                    <strong>{{ arco.nombre_usuario }}</strong>
                    <small class="text-muted">ID: {{ arco.usuario_id }}</small>
                  </div>
                </td>
                <td data-label="Rol">
                  <span class="badge" [ngClass]="arco.rol_usuario">{{ arco.rol_usuario }}</span>
                </td>
                <td data-label="Derecho">
                  <span [ngStyle]="{'color': arco.tipo === 'CANCELACION' ? '#ff5252' : '#a855f7', 'font-weight': 'bold'}">
                    {{ arco.tipo }}
                  </span>
                </td>
                <td data-label="Descripción" class="col-descripcion">
                  <small>{{ arco.descripcion || 'Sin descripción' }}</small>
                </td>
                <td data-label="Estado">
                  <span class="estado-pill" [ngClass]="arco.estado.toLowerCase()">
                    {{ arco.estado }}
                  </span>
                </td>
                <td data-label="Acciones" class="col-acciones">
                  <div class="acciones-group" *ngIf="arco.estado === 'PENDIENTE'">
                    <button (click)="responderArco(arco.id, 'APROBADA')" class="btn-aprobar">Aprobar</button>
                    <button (click)="responderArco(arco.id, 'RECHAZADA')" class="btn-rechazar">Rechazar</button>
                  </div>
                  <span *ngIf="arco.estado !== 'PENDIENTE'" class="text-procesada">Procesada</span>
                </td>
              </tr>
              <tr *ngIf="solicitudesArco.length === 0" class="empty-row">
                <td colspan="7" class="empty-msg">No hay solicitudes ARCO registradas.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ========================================== -->
      <!-- PESTAÑA 2: CAMBIOS DE CORREO -->
      <!-- ========================================== -->
      <div class="tab-content" *ngIf="tabActual === 'correos'">
        <div class="card-panel">
          <h2>Cambios de Correo Pendientes</h2>
          <table class="table">
            <thead>
              <tr>
                <th>ID Usuario</th>
                <th>Nuevo Correo</th>
                <th>Token</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let sol of solicitudesCorreo">
                <td data-label="ID Usuario">#{{ sol.usuarioId }}</td>
                <td data-label="Nuevo Correo" class="text-break">{{ sol.valorNuevo }}</td>
                <td data-label="Token"><strong class="token-text">{{ sol.token }}</strong></td>
                <td data-label="Acción" class="col-acciones">
                  <div class="acciones-group">
                    <button (click)="aprobarCorreo(sol.token)" class="btn-aprobar">Aprobar</button>
                  </div>
                </td>
              </tr>
              <tr *ngIf="solicitudesCorreo.length === 0" class="empty-row">
                <td colspan="4" class="empty-msg">No hay solicitudes pendientes.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ========================================== -->
      <!-- PESTAÑA 3: LISTA DE USUARIOS -->
      <!-- ========================================== -->
      <div class="tab-content" *ngIf="tabActual === 'usuarios'">
        <div class="card-panel">
          <h2>Todos los Usuarios de MusicApp</h2>
          <table class="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Avatar</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>País</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let user of listaUsuarios">
                <td data-label="ID">#{{ user.id }}</td>
                <td data-label="Avatar">
                  <img [src]="user.avatarUrl || 'https://i.pravatar.cc/150'" class="table-avatar" alt="Avatar">
                </td>
                <td data-label="Nombre"><strong>{{ user.nombre }}</strong></td>
                <td data-label="Correo" class="text-break">{{ user.correo }}</td>
                <td data-label="País">{{ user.pais || 'N/A' }}</td>
                <td data-label="Estado">
                  <span class="estado-pill" [ngClass]="user.activo ? 'aprobada' : 'rechazada'">
                    {{ user.activo ? 'Activo' : 'Inactivo' }}
                  </span>
                </td>
              </tr>
              <tr *ngIf="listaUsuarios.length === 0" class="empty-row">
                <td colspan="6" class="empty-msg">No hay usuarios registrados.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .admin-container {
      min-height: 100vh;
      background: #121212;
      color: white;
      padding: 40px;
      font-family: 'Inter', sans-serif;
      box-sizing: border-box;
      overflow-x: hidden;
    }

    .header-admin {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      gap: 16px;
      flex-wrap: wrap;
    }

    .header-admin h1 {
      margin: 0;
      font-size: 32px;
      color: #fff;
    }

    .header-admin p {
      color: #a7a7a7;
      margin: 5px 0 0 0;
      font-size: 14px;
    }

    .btn-back {
      background: transparent;
      color: #a7a7a7;
      border: 1px solid #333;
      padding: 10px 20px;
      border-radius: 8px;
      cursor: pointer;
      transition: 0.2s;
      font-family: inherit;
      font-weight: 500;
    }

    .btn-back:hover {
      background: #242424;
      color: white;
      border-color: #666;
    }

    /* Pestañas */
    .tabs-container {
      display: flex;
      gap: 10px;
      margin-bottom: 25px;
      border-bottom: 1px solid #333;
      padding-bottom: 15px;
      flex-wrap: wrap;
    }

    .tab-btn {
      display: inline-flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: transparent;
      color: #a7a7a7;
      border: none;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      padding: 10px 20px;
      border-radius: 8px 8px 0 0;
      transition: 0.3s;
      font-family: inherit;
    }

    .tab-btn:hover {
      background: #242424;
      color: white;
    }

    .tab-btn.active {
      background: rgba(168, 85, 247, 0.2);
      color: #a855f7;
      border-bottom: 2px solid #a855f7;
    }

    .tab-count {
      background: rgba(168, 85, 247, 0.25);
      color: #d8b4fe;
      font-size: 12px;
      padding: 2px 8px;
      border-radius: 999px;
    }

    .card-panel {
      background: #181818;
      padding: 30px;
      border-radius: 12px;
      border: 1px solid #282828;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
      box-sizing: border-box;
    }

    .card-panel h2 {
      margin-top: 0;
      color: #a855f7;
      font-size: 20px;
      margin-bottom: 20px;
    }

    .table {
      width: 100%;
      border-collapse: collapse;
    }

    th, td {
      padding: 15px;
      text-align: left;
      border-bottom: 1px solid #333;
      font-size: 14px;
    }

    th {
      color: #a7a7a7;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    tbody tr:hover {
      background: #242424;
    }

    .text-muted {
      color: #a7a7a7;
      display: block;
    }

    .col-descripcion {
      max-width: 220px;
      white-space: normal;
      word-break: break-word;
    }

    .text-break {
      word-break: break-all;
    }

    .token-text {
      color: #a855f7;
      font-family: monospace;
      font-size: 13px;
    }

    .table-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid #333;
      display: block;
    }

    .badge {
      padding: 4px 10px;
      border-radius: 5px;
      font-size: 11px;
      font-weight: bold;
      text-transform: uppercase;
      display: inline-block;
    }

    .badge.ADMIN {
      background: rgba(255, 82, 82, 0.2);
      color: #ff5252;
    }

    .badge.ARTIST {
      background: rgba(59, 130, 246, 0.2);
      color: #3b82f6;
    }

    .badge.USER {
      background: rgba(168, 85, 247, 0.2);
      color: #a855f7;
    }

    .estado-pill {
      font-weight: 600;
      font-size: 12px;
      padding: 4px 10px;
      border-radius: 999px;
      display: inline-block;
    }

    .estado-pill.pendiente {
      background: rgba(234, 179, 8, 0.15);
      color: #eab308;
    }

    .estado-pill.aprobada {
      background: rgba(74, 222, 128, 0.15);
      color: #4ade80;
    }

    .estado-pill.rechazada {
      background: rgba(255, 82, 82, 0.15);
      color: #ff5252;
    }

    .acciones-group {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .btn-aprobar {
      background: #1DB954;
      color: black;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      font-weight: bold;
      transition: 0.2s;
      font-family: inherit;
    }

    .btn-aprobar:hover {
      transform: scale(1.03);
    }

    .btn-rechazar {
      background: #ff5252;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      font-weight: bold;
      transition: 0.2s;
      font-family: inherit;
    }

    .btn-rechazar:hover {
      transform: scale(1.03);
    }

    .text-procesada {
      color: #666;
      font-size: 13px;
    }

    .empty-msg {
      text-align: center;
      color: #666;
      padding: 30px !important;
    }

    /* ==================== RESPONSIVE TABLET ==================== */
    @media (max-width: 900px) {
      .admin-container {
        padding: 24px 20px;
      }

      .card-panel {
        padding: 20px;
      }
    }

    /* ==================== RESPONSIVE MÓVILES (CELULARES) ==================== */
    @media (max-width: 650px) {
      .admin-container {
        padding: 16px 14px 48px 14px;
      }

      .header-admin {
        flex-direction: column;
        align-items: stretch;
        margin-bottom: 20px;
      }

      .header-admin h1 {
        font-size: 24px;
      }

      .btn-back {
        width: 100%;
        text-align: center;
      }

      .tabs-container {
        flex-direction: column;
        gap: 8px;
        border-bottom: none;
        padding-bottom: 0;
        margin-bottom: 20px;
      }

      .tab-btn {
        width: 100%;
        border-radius: 8px;
        background: #181818;
        padding: 12px 16px;
        font-size: 15px;
      }

      .card-panel {
        padding: 16px 12px;
        background: transparent;
        border: none;
        box-shadow: none;
      }

      .card-panel h2 {
        font-size: 18px;
        margin-bottom: 14px;
      }

      /* Convertir tabla en tarjetas verticales en móvil */
      .table,
      .table thead,
      .table tbody,
      .table th,
      .table td,
      .table tr {
        display: block;
      }

      .table thead {
        display: none;
      }

      .table tbody tr:not(.empty-row) {
        background: #181818;
        border: 1px solid #2a2a2a;
        border-radius: 12px;
        padding: 12px 14px;
        margin-bottom: 14px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
      }

      .table tbody tr:not(.empty-row):hover {
        background: #1e1e1e;
      }

      .table tbody tr:not(.empty-row) td {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 9px 0;
        border-bottom: 1px solid #262626;
        text-align: right;
        font-size: 13px;
      }

      .table tbody tr:not(.empty-row) td:last-child {
        border-bottom: none;
        padding-bottom: 2px;
      }

      .table tbody tr:not(.empty-row) td::before {
        content: attr(data-label);
        font-weight: 600;
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #a7a7a7;
        text-align: left;
        flex-shrink: 0;
      }

      .cell-value-right {
        text-align: right;
      }

      .col-descripcion {
        max-width: none;
      }

      .col-acciones {
        flex-direction: column;
        align-items: stretch !important;
        padding-top: 12px !important;
      }

      .col-acciones::before {
        margin-bottom: 4px;
      }

      .acciones-group {
        width: 100%;
      }

      .acciones-group button {
        flex: 1;
        padding: 10px 12px;
        font-size: 14px;
      }

      .empty-row {
        background: #181818;
        border-radius: 12px;
        border: 1px dashed #333;
      }

      .empty-row td {
        border-bottom: none;
      }
    }
  `]
})
export class AdminComponent implements OnInit {
  tabActual: 'arco' | 'correos' | 'usuarios' = 'arco';

  solicitudesCorreo: any[] = [];
  solicitudesArco: any[] = [];
  listaUsuarios: any[] = [];

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarSolicitudesCorreo();
    this.cargarSolicitudesArco();
    this.cargarUsuarios();
  }

  // ============ CARGA DE DATOS ============
  cargarSolicitudesCorreo() {
    this.apiService.obtenerSolicitudesPendientes().subscribe({
      next: (data) => { this.solicitudesCorreo = data; this.cdr.detectChanges(); },
      error: (err) => console.error('Error al cargar solicitudes de correo:', err)
    });
  }

  cargarSolicitudesArco() {
    this.apiService.getSolicitudesArco().subscribe({
      next: (data) => { this.solicitudesArco = data; this.cdr.detectChanges(); },
      error: (err) => console.error('Error al cargar solicitudes ARCO:', err)
    });
  }

  cargarUsuarios() {
    this.apiService.getUsuarios().subscribe({
      next: (data) => { this.listaUsuarios = data; this.cdr.detectChanges(); },
      error: (err) => console.error('Error al cargar usuarios:', err)
    });
  }

  // ============ ACCIONES ============
  aprobarCorreo(token: string) {
    this.apiService.aprobarSolicitud(token).subscribe({
      next: () => {
        alert('Correo actualizado correctamente.');
        this.cargarSolicitudesCorreo();
      },
      error: () => alert('Error al aprobar el cambio de correo.')
    });
  }

  responderArco(id: number, estado: string) {
    const mensajeConfirmacion = estado === 'APROBADA' 
      ? '¿Estás seguro de aprobar esta solicitud? (Si es CANCELACIÓN, el usuario será borrado o anonimizado).' 
      : '¿Seguro que quieres rechazar esta solicitud?';
      
    if (!confirm(mensajeConfirmacion)) return;

    const respuestaAdmin = prompt(`Escribe una respuesta para el usuario (opcional):`, "Solicitud procesada por el administrador.");

    this.apiService.responderArco(id, { estado, respuesta: respuestaAdmin }).subscribe({
      next: () => {
        alert(`Solicitud ARCO ${estado} correctamente.`);
        this.cargarSolicitudesArco(); 
        this.cargarUsuarios(); // Recargamos usuarios por si se borró alguno
      },
      error: () => alert('Error al procesar la solicitud ARCO.')
    });
  }
}