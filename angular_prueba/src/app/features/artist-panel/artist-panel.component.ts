import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service'; // Necesitamos saber quién es el artista

@Component({
  selector: 'app-artist-panel',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="panel-container">
      <header class="header">
        <div class="header-text">
          <h1>Panel de Artista 🎸</h1>
          <p>Gestiona tus álbumes y sube nueva música</p>
        </div>
        <button class="btn-back" routerLink="/home">← Volver al Home</button>
      </header>

      <!-- BARRA DE PESTAÑAS (TABS) -->
      <div class="tabs-container">
        <button class="tab-btn" [class.active]="vistaActual === 'crear'" (click)="vistaActual = 'crear'">
          ➕ Crear Nuevo Álbum
        </button>
        <button class="tab-btn" [class.active]="vistaActual === 'editar'" (click)="vistaActual = 'editar'">
          ✏️ Editar mis Álbumes
        </button>
      </div>

      <!-- ==================================================== -->
      <!-- VISTA 1: CREAR ÁLBUM -->
      <!-- ==================================================== -->
      <div class="main-content" *ngIf="vistaActual === 'crear'">
        <div class="card-form form-crear-card">
          <h2>Crear un Álbum Nuevo</h2>
          <p class="subtitle">Sube tu nueva producción musical</p>

          <div class="form-group">
            <label>Título del Álbum</label>
            <input type="text" [(ngModel)]="nuevoAlbum.titulo" placeholder="Ej: Mi Nuevo Álbum">
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>Tipo de Producción</label>
              <select [(ngModel)]="nuevoAlbum.tipo">
                <option value="ALBUM">Álbum (LP)</option>
                <option value="EP">EP (Extended Play)</option>
                <option value="SINGLE">Sencillo</option>
              </select>
            </div>
            <div class="form-group">
              <label>Género Musical</label>
              <select [(ngModel)]="nuevoAlbum.generoId">
                <option *ngFor="let gen of generos" [value]="gen.id">{{ gen.nombre }}</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label>Portada del Álbum</label>
            <div class="file-upload-wrapper">
              <input type="file" (change)="onFileSelected($event, 'nuevoAlbum')" accept="image/*" id="fileInputNewAlbum">
              <label for="fileInputNewAlbum" class="btn-file">📁 Subir Imagen</label>
              <span *ngIf="subiendoImagen" class="loading-text">Subiendo...</span>
            </div>
            <img *ngIf="nuevoAlbum.portadaUrl" [src]="nuevoAlbum.portadaUrl" class="preview-img">
          </div>

          <button class="btn-save" (click)="guardarNuevoAlbum()" [disabled]="cargandoGuardar">
            {{ cargandoGuardar ? 'Creando...' : 'Publicar Álbum' }}
          </button>
          <p class="msg-exito" *ngIf="mensajeExito">{{ mensajeExito }}</p>
        </div>
      </div>

      <!-- ==================================================== -->
      <!-- VISTA 2: EDITAR ÁLBUMES -->
      <!-- ==================================================== -->
      <div class="grid-layout" *ngIf="vistaActual === 'editar'">
        <!-- COLUMNA IZQUIERDA: BUSCADOR GLOBAL -->
        <div class="sidebar">
          <h3>Buscador Global</h3>
          <input type="text" [(ngModel)]="terminoBusqueda" (input)="buscarGlobal()" placeholder="Busca artista o álbum..." class="search-input">
          
          <div class="resultados-busqueda" *ngIf="terminoBusqueda">
            <div *ngIf="artistasFiltrados.length > 0">
              <h4 class="seccion-titulo">Artistas</h4>
              <div *ngFor="let art of artistasFiltrados" class="item-resultado" (click)="seleccionarArtista(art)" [class.active]="artistaSeleccionado?.id === art.id && !albumEditando">
                <img [src]="art.imagenUrl || 'https://i.pravatar.cc/150'" class="miniatura">
                <span class="item-nombre">{{ art.nombre }}</span>
              </div>
            </div>

            <div *ngIf="albumesFiltrados.length > 0">
              <h4 class="seccion-titulo">Álbumes</h4>
              <div *ngFor="let alb of albumesFiltrados" class="item-resultado" (click)="seleccionarAlbumDesdeBusqueda(alb)" [class.active]="albumEditando?.id === alb.id">
                <img [src]="alb.portadaUrl || 'https://picsum.photos/100'" class="miniatura-album">
                <div class="item-info">
                  <strong>{{ alb.titulo }}</strong>
                  <small>ID Artista: {{ alb.artistaId }}</small>
                </div>
              </div>
            </div>

            <p *ngIf="artistasFiltrados.length === 0 && albumesFiltrados.length === 0" class="sin-resultados">
              No se encontraron resultados para "{{ terminoBusqueda }}"
            </p>
          </div>

          <div *ngIf="!terminoBusqueda">
            <h4 class="seccion-titulo">Todos los Artistas</h4>
            <div class="lista-artistas-scroll">
              <div *ngFor="let art of artistas" class="item-resultado" (click)="seleccionarArtista(art)" [class.active]="artistaSeleccionado?.id === art.id && !albumEditando">
                <img [src]="art.imagenUrl || 'https://i.pravatar.cc/150'" class="miniatura">
                <span class="item-nombre">{{ art.nombre }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- COLUMNA DERECHA: FORMULARIOS -->
        <div class="main-content">
          <div class="card-form" *ngIf="artistaEditando && !albumEditando">
            <h2>Editando Artista: {{ artistaEditando.nombre }}</h2>
            
            <div class="form-row">
              <div class="form-group">
                <label>Nombre del Artista</label>
                <input type="text" [(ngModel)]="artistaEditando.nombre">
              </div>
              <div class="form-group">
                <label>Género Principal</label>
                <select [(ngModel)]="artistaEditando.generoId">
                  <option *ngFor="let gen of generos" [value]="gen.id">{{ gen.nombre }}</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>País de Origen</label>
                <input type="text" [(ngModel)]="artistaEditando.paisOrigen">
              </div>
              <div class="form-group">
                <label>Oyentes Mensuales</label>
                <input type="number" [(ngModel)]="artistaEditando.oyentesMensuales">
              </div>
            </div>

            <div class="form-group">
              <label>Biografía</label>
              <textarea [(ngModel)]="artistaEditando.biografia" rows="3"></textarea>
            </div>

            <div class="form-group">
              <label>Foto del Artista</label>
              <div class="file-upload-wrapper">
                <input type="file" (change)="onFileSelected($event, 'artista')" accept="image/*" id="fileInputArtista">
                <label for="fileInputArtista" class="btn-file">📁 Subir Foto</label>
                <span *ngIf="subiendoImagen" class="loading-text">Subiendo...</span>
              </div>
              <img *ngIf="artistaEditando.imagenUrl" [src]="artistaEditando.imagenUrl" class="preview-img preview-avatar">
            </div>

            <button class="btn-save" (click)="guardarArtista()" [disabled]="cargandoGuardar">
              {{ cargandoGuardar ? 'Guardando...' : 'Guardar Cambios del Artista' }}
            </button>

            <div class="albumes-artista-seccion" *ngIf="albumesDeArtista.length > 0">
              <h3>Álbumes de {{ artistaEditando.nombre }}</h3>
              <div class="grid-albumes-mini">
                <div *ngFor="let alb of albumesDeArtista" class="card-album-mini" (click)="seleccionarAlbumDesdeBusqueda(alb)">
                  <img [src]="alb.portadaUrl || 'https://picsum.photos/100'" class="cover-mini">
                  <div class="info-mini">
                    <strong>{{ alb.titulo }}</strong>
                    <small>{{ alb.totalCanciones }} canciones</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="card-form" *ngIf="albumEditando">
            <button *ngIf="artistaEditando" class="btn-back-mini" (click)="albumEditando = null">← Volver a {{ artistaEditando.nombre }}</button>
            
            <h2>Editando Álbum: {{ albumEditando.titulo }}</h2>
            
            <div class="form-row">
              <div class="form-group">
                <label>Título del Álbum</label>
                <input type="text" [(ngModel)]="albumEditando.titulo">
              </div>
              <div class="form-group">
                <label>Tipo</label>
                <select [(ngModel)]="albumEditando.tipo">
                  <option value="ALBUM">Álbum</option>
                  <option value="SINGLE">Sencillo</option>
                  <option value="EP">EP</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Portada (Foto)</label>
                <div class="file-upload-wrapper">
                  <input type="file" (change)="onFileSelected($event, 'album')" accept="image/*" id="fileInputAlbum">
                  <label for="fileInputAlbum" class="btn-file">📁 Subir Foto</label>
                </div>
                <img *ngIf="albumEditando.portadaUrl" [src]="albumEditando.portadaUrl" class="preview-img preview-small">
              </div>
              <div class="form-group">
                <label>Total de Canciones</label>
                <input type="number" [(ngModel)]="albumEditando.totalCanciones">
              </div>
            </div>

            <button class="btn-save" (click)="guardarAlbum()" [disabled]="cargandoGuardar">
              {{ cargandoGuardar ? 'Guardando...' : 'Guardar Cambios del Álbum' }}
            </button>

            <div class="canciones-seccion">
              <div class="tabs-header">
                <button class="tab-btn" [class.active]="tabCanciones === 'ver'" (click)="tabCanciones = 'ver'">
                  🎵 Ver Canciones ({{ cancionesDelAlbum.length }})
                </button>
                <button class="tab-btn" [class.active]="tabCanciones === 'agregar'" (click)="tabCanciones = 'agregar'">
                  ➕ Agregar Canción
                </button>
              </div>

              <div class="tab-content" *ngIf="tabCanciones === 'ver'">
                <div *ngIf="cancionesDelAlbum.length === 0" class="sin-canciones">
                  Este álbum aún no tiene canciones.
                </div>
                
                <ul class="lista-canciones" *ngIf="cancionesDelAlbum.length > 0">
                  <li *ngFor="let can of cancionesDelAlbum; let i = index">
                    <div class="cancion-info">
                      <span class="num-pista">{{ i + 1 }}</span>
                      <span class="cancion-titulo">🎵 {{ can.titulo }}</span>
                    </div>
                    <div class="cancion-acciones">
                      <span class="duracion">{{ can.duracionSegundos }}s</span>
                      <button class="btn-play" title="Previsualizar" (click)="previsualizarCancion(can)">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                      </button>
                    </div>
                  </li>
                </ul>
              </div>

              <div class="tab-content" *ngIf="tabCanciones === 'agregar'">
                <div class="add-cancion-form">
                  <h4>Datos de la nueva canción</h4>
                  <div class="form-row">
                    <div class="form-group">
                      <label>Nombre de la canción</label>
                      <input type="text" [(ngModel)]="nuevaCancion.titulo" placeholder="Ej: HUMBLE.">
                    </div>
                    <div class="form-group">
                      <label>Duración (segundos)</label>
                      <input type="number" [(ngModel)]="nuevaCancion.duracionSegundos" placeholder="Ej: 177">
                    </div>
                  </div>
                  <button class="btn-add-cancion" (click)="agregarCancion()" [disabled]="cargandoCancion">
                    {{ cargandoCancion ? 'Agregando...' : '+ Guardar Canción' }}
                  </button>
                  <p class="msg-exito" *ngIf="mensajeCancion">{{ mensajeCancion }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="empty-state" *ngIf="!albumEditando && !artistaEditando">
            <p>Busca un artista o un álbum para empezar a editar</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .panel-container {
      min-height: 100vh;
      background: #121212;
      color: white;
      padding: 30px;
      font-family: 'Inter', sans-serif;
      box-sizing: border-box;
      overflow-x: hidden;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      gap: 15px;
      flex-wrap: wrap;
    }

    .header h1 {
      margin: 0;
      font-size: 28px;
    }

    .header p {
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
      font-family: inherit;
      font-weight: 500;
      transition: 0.2s;
    }

    .btn-back:hover {
      color: white;
      border-color: #666;
      background: #1e1e1e;
    }

    /* ESTILOS DE LAS PESTAÑAS PRINCIPALES */
    .tabs-container {
      display: flex;
      gap: 15px;
      margin-bottom: 30px;
      border-bottom: 1px solid #333;
      padding-bottom: 15px;
      flex-wrap: wrap;
    }

    .tabs-container .tab-btn {
      background: transparent;
      color: #a7a7a7;
      border: none;
      font-size: 18px;
      cursor: pointer;
      padding: 10px 20px;
      transition: 0.3s;
      border-radius: 8px;
      font-weight: 600;
      font-family: inherit;
    }

    .tabs-container .tab-btn:hover {
      background: #242424;
      color: white;
    }

    .tabs-container .tab-btn.active {
      background: rgba(168, 85, 247, 0.2);
      color: #a855f7;
      border-bottom: 2px solid #a855f7;
    }

    .grid-layout {
      display: grid;
      grid-template-columns: 350px minmax(0, 1fr);
      gap: 30px;
    }

    .sidebar {
      background: #181818;
      padding: 20px;
      border-radius: 12px;
      border: 1px solid #282828;
      height: fit-content;
      max-height: 80vh;
      overflow-y: auto;
      box-sizing: border-box;
    }

    .sidebar h3 {
      margin-top: 0;
    }

    .search-input {
      width: 100%;
      padding: 12px;
      background: #242424;
      border: 1px solid #333;
      border-radius: 8px;
      color: white;
      margin-bottom: 15px;
      box-sizing: border-box;
      font-size: 14px;
      font-family: inherit;
    }

    .search-input:focus {
      border-color: #a855f7;
      outline: none;
    }

    .seccion-titulo {
      color: #a855f7;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-top: 20px;
      margin-bottom: 10px;
      border-bottom: 1px solid #333;
      padding-bottom: 5px;
    }

    .item-resultado {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px;
      cursor: pointer;
      border-radius: 8px;
      transition: 0.2s;
      margin-bottom: 5px;
      min-width: 0;
    }

    .item-resultado:hover {
      background: #242424;
    }

    .item-resultado.active {
      background: rgba(168, 85, 247, 0.2);
      border-left: 3px solid #a855f7;
    }

    .item-nombre {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .item-info {
      min-width: 0;
    }

    .miniatura {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
      flex-shrink: 0;
    }

    .miniatura-album {
      width: 50px;
      height: 50px;
      border-radius: 6px;
      object-fit: cover;
      flex-shrink: 0;
    }

    .item-resultado strong {
      display: block;
      font-size: 14px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .item-resultado small {
      color: #a7a7a7;
      font-size: 12px;
    }

    .sin-resultados {
      color: #666;
      font-size: 14px;
      text-align: center;
      margin-top: 20px;
    }

    .main-content {
      background: #181818;
      padding: 30px;
      border-radius: 12px;
      border: 1px solid #282828;
      max-height: 80vh;
      overflow-y: auto;
      box-sizing: border-box;
      min-width: 0;
    }

    .form-crear-card {
      max-width: 600px;
      margin: 0 auto;
    }

    .empty-state {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #555;
      font-size: 18px;
      min-height: 220px;
      text-align: center;
      padding: 16px;
    }

    .card-form h2 {
      margin-top: 0;
      color: #a855f7;
      word-break: break-word;
    }

    .subtitle {
      color: #a7a7a7;
      margin: 0 0 20px 0;
      font-size: 14px;
    }

    .form-row {
      display: flex;
      gap: 20px;
    }

    .form-row .form-group {
      flex: 1;
      min-width: 0;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      color: #a7a7a7;
      font-size: 13px;
      margin-bottom: 8px;
    }

    .form-group input,
    .form-group select,
    .form-group textarea {
      width: 100%;
      padding: 12px;
      background: #242424;
      border: 1px solid #333;
      border-radius: 8px;
      color: white;
      box-sizing: border-box;
      font-family: inherit;
      font-size: 14px;
    }

    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
      border-color: #a855f7;
      outline: none;
    }

    .file-upload-wrapper {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-bottom: 10px;
      flex-wrap: wrap;
    }

    input[type="file"] {
      display: none;
    }

    .btn-file {
      background: #333;
      color: white;
      padding: 10px 15px;
      border-radius: 8px;
      cursor: pointer;
      transition: 0.2s;
      border: 1px solid #444;
      font-size: 14px;
      display: inline-block;
    }

    .btn-file:hover {
      background: #444;
    }

    .preview-img {
      width: 150px;
      height: 150px;
      border-radius: 12px;
      object-fit: cover;
      margin-top: 10px;
      border: 2px solid #a855f7;
      display: block;
    }

    .preview-avatar {
      border-radius: 50%;
    }

    .preview-small {
      width: 80px;
      height: 80px;
    }

    .btn-save {
      width: 100%;
      padding: 14px;
      background: linear-gradient(135deg, #a855f7, #6366f1);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: bold;
      cursor: pointer;
      font-size: 16px;
      margin-top: 10px;
      font-family: inherit;
      transition: 0.2s;
    }

    .btn-save:hover {
      transform: scale(1.01);
    }

    .btn-save:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .msg-exito {
      color: #4ade80;
      text-align: center;
      margin-top: 15px;
    }

    .loading-text {
      color: #a855f7;
      font-size: 14px;
    }

    .albumes-artista-seccion {
      margin-top: 30px;
      border-top: 1px solid #333;
      padding-top: 20px;
    }

    .albumes-artista-seccion h3 {
      color: #fff;
      font-size: 18px;
      margin-bottom: 15px;
    }

    .grid-albumes-mini {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 15px;
    }

    .card-album-mini {
      background: #242424;
      padding: 10px;
      border-radius: 8px;
      cursor: pointer;
      transition: 0.2s;
      border: 1px solid transparent;
      min-width: 0;
    }

    .card-album-mini:hover {
      background: #333;
      border-color: #a855f7;
      transform: translateY(-3px);
    }

    .cover-mini {
      width: 100%;
      aspect-ratio: 1/1;
      object-fit: cover;
      border-radius: 6px;
      margin-bottom: 10px;
      display: block;
    }

    .info-mini strong {
      display: block;
      font-size: 13px;
      color: #fff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .info-mini small {
      color: #a7a7a7;
      font-size: 11px;
    }

    .btn-back-mini {
      background: transparent;
      color: #a855f7;
      border: none;
      cursor: pointer;
      font-size: 14px;
      margin-bottom: 10px;
      padding: 0;
      font-family: inherit;
    }

    .btn-back-mini:hover {
      text-decoration: underline;
    }

    .canciones-seccion {
      margin-top: 30px;
      border-top: 1px solid #333;
      padding-top: 20px;
    }

    .tabs-header {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      border-bottom: 1px solid #333;
      padding-bottom: 10px;
      flex-wrap: wrap;
    }

    .tab-content {
      min-height: 100px;
    }

    .tab-btn {
      background: transparent;
      color: #a7a7a7;
      border: none;
      padding: 10px 20px;
      cursor: pointer;
      font-size: 15px;
      font-weight: 600;
      border-radius: 8px 8px 0 0;
      transition: 0.2s;
      font-family: inherit;
    }

    .tab-btn:hover {
      color: white;
      background: #242424;
    }

    .tab-btn.active {
      color: #a855f7;
      border-bottom: 2px solid #a855f7;
      background: rgba(168, 85, 247, 0.1);
    }

    .lista-canciones {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .lista-canciones li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      padding: 12px;
      background: #242424;
      border-radius: 8px;
      margin-bottom: 8px;
      transition: 0.2s;
    }

    .lista-canciones li:hover {
      background: #2a2a2a;
    }

    .cancion-info {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }

    .cancion-titulo {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .num-pista {
      color: #a7a7a7;
      font-size: 14px;
      width: 20px;
      flex-shrink: 0;
    }

    .cancion-acciones {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;
    }

    .duracion {
      color: #a7a7a7;
      font-size: 13px;
    }

    .btn-play {
      background: #a855f7;
      color: white;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: 0.2s;
      flex-shrink: 0;
    }

    .btn-play:hover {
      transform: scale(1.1);
      background: #1DB954;
    }

    .btn-play svg {
      width: 16px;
      height: 16px;
      margin-left: 2px;
    }

    .add-cancion-form {
      background: #1e1e1e;
      padding: 20px;
      border-radius: 8px;
      border: 1px dashed #444;
    }

    .add-cancion-form h4 {
      color: #fff;
      margin-top: 0;
      margin-bottom: 15px;
    }

    .btn-add-cancion {
      width: 100%;
      padding: 12px;
      background: #333;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: bold;
      font-size: 15px;
      transition: 0.2s;
      margin-top: 10px;
      font-family: inherit;
    }

    .btn-add-cancion:hover {
      background: #a855f7;
    }

    .sin-canciones {
      color: #666;
      font-style: italic;
      padding: 20px;
      text-align: center;
    }

    /* ==================== RESPONSIVE TABLET ==================== */
    @media (max-width: 900px) {
      .grid-layout {
        grid-template-columns: 1fr;
      }

      .sidebar,
      .main-content {
        max-height: none;
        overflow-y: visible;
      }

      .lista-artistas-scroll {
        max-height: 240px;
        overflow-y: auto;
      }
    }

    /* ==================== RESPONSIVE MÓVILES (CELULARES) ==================== */
    @media (max-width: 600px) {
      .panel-container {
        padding: 16px 14px 48px 14px;
      }

      .header {
        flex-direction: column;
        align-items: stretch;
        gap: 12px;
        margin-bottom: 18px;
      }

      .header h1 {
        font-size: 22px;
      }

      .btn-back {
        width: 100%;
        text-align: center;
      }

      .tabs-container {
        flex-direction: column;
        gap: 8px;
        margin-bottom: 20px;
        padding-bottom: 12px;
      }

      .tabs-container .tab-btn {
        width: 100%;
        text-align: left;
        font-size: 15px;
        padding: 10px 14px;
      }

      .sidebar,
      .main-content {
        padding: 16px;
        border-radius: 10px;
      }

      .form-row {
        flex-direction: column;
        gap: 0;
      }

      .form-group {
        margin-bottom: 14px;
      }

      .form-group input,
      .form-group select,
      .form-group textarea,
      .search-input {
        font-size: 16px; /* Evita zoom automático en iOS */
        padding: 11px 12px;
      }

      .preview-img {
        width: 120px;
        height: 120px;
      }

      .preview-small {
        width: 72px;
        height: 72px;
      }

      .grid-albumes-mini {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      .tabs-header {
        flex-direction: column;
        gap: 6px;
      }

      .tabs-header .tab-btn {
        width: 100%;
        text-align: left;
        font-size: 14px;
        padding: 9px 12px;
      }

      .add-cancion-form {
        padding: 14px;
      }
    }
  `]
})
export class ArtistPanelComponent implements OnInit {
  // Variable para controlar qué pestaña se ve
  vistaActual: 'crear' | 'editar' = 'editar'; 

  artistas: any[] = [];
  artistasFiltrados: any[] = [];
  albumes: any[] = [];
  albumesFiltrados: any[] = [];
  generos: any[] = [];
  albumesDeArtista: any[] = [];
  cancionesDelAlbum: any[] = [];

  terminoBusqueda: string = '';
  artistaSeleccionado: any = null;
  artistaEditando: any = null; 
  albumEditando: any = null;
  tabCanciones: 'ver' | 'agregar' = 'ver'; 

  // Variables para CREAR un álbum
  nuevoAlbum = { titulo: '', portadaUrl: '', artistaId: 0, generoId: 1, tipo: 'ALBUM', totalCanciones: 0, fechaLanzamiento: new Date().toISOString().split('T')[0] };

  // Variables para AGREGAR una canción
  nuevaCancion = { titulo: '', duracionSegundos: 0 };
  cargandoCancion = false;
  mensajeCancion = '';

  subiendoImagen = false;
  cargandoGuardar = false;
  mensajeExito = '';

  constructor(private apiService: ApiService, private authService: AuthService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    this.apiService.getArtistas().subscribe(data => this.artistas = data);
    this.apiService.getAlbumes().subscribe(data => this.albumes = data);
    this.apiService.getGeneros().subscribe(data => this.generos = data);
  }

  // ============ LÓGICA PARA CREAR ÁLBUM ============
  guardarNuevoAlbum() {
    if (!this.nuevoAlbum.titulo) {
      alert('Por favor, ingresa el título del álbum');
      return;
    }

    this.cargandoGuardar = true;
    
    // Obtenemos el ID del artista logueado (en un caso real, lo sacaríamos del token o de la BD)
    const usuarioLogueado = this.authService.obtenerUsuarioActual();
    this.nuevoAlbum.artistaId = 1; 

    this.apiService.crearAlbum(this.nuevoAlbum).subscribe({
      next: (res) => {
        this.cargandoGuardar = false;
        this.mensajeExito = '¡Álbum publicado con éxito!';
        this.nuevoAlbum = { titulo: '', portadaUrl: '', artistaId: 0, generoId: 1, tipo: 'ALBUM', totalCanciones: 0, fechaLanzamiento: new Date().toISOString().split('T')[0] };
        this.cargarDatos();
        this.cdr.detectChanges();
        setTimeout(() => this.mensajeExito = '', 3000);
      },
      error: () => {
        this.cargandoGuardar = false;
        alert('Error al crear el álbum');
      }
    });
  }

  // ============ LÓGICA DE EDICIÓN ============
  buscarGlobal() {
    if (!this.terminoBusqueda) {
      this.artistasFiltrados = [];
      this.albumesFiltrados = [];
      return;
    }
    const termino = this.terminoBusqueda.toLowerCase();
    this.artistasFiltrados = this.artistas.filter(a => a.nombre.toLowerCase().includes(termino));
    this.albumesFiltrados = this.albumes.filter(alb => alb.titulo.toLowerCase().includes(termino));
  }

  seleccionarArtista(artista: any) {
    this.artistaSeleccionado = artista;
    this.artistaEditando = { ...artista }; 
    if(!this.artistaEditando.generoId) this.artistaEditando.generoId = 1;
    this.albumEditando = null; 
    this.albumesDeArtista = this.albumes.filter(a => a.artistaId === artista.id);
  }

  seleccionarAlbumDesdeBusqueda(album: any) {
    this.albumEditando = { ...album };
    if(!this.artistaEditando) this.artistaSeleccionado = null;
    this.tabCanciones = 'ver';
    this.cargarCancionesDelAlbum(album.id);
  }

  cargarCancionesDelAlbum(albumId: number) {
    this.apiService.getCanciones().subscribe((todasLasCanciones: any[]) => {
      this.cancionesDelAlbum = todasLasCanciones.filter(c => c.albumId === albumId);
      this.cdr.detectChanges();
    });
  }

  previsualizarCancion(cancion: any) {
    alert(`🎵 Reproduciendo (Simulado):\n\n${cancion.titulo}\nDuración: ${cancion.duracionSegundos} segundos`);
  }

  agregarCancion() {
    if (!this.nuevaCancion.titulo) return alert('Escribe el nombre de la canción');

    this.cargandoCancion = true;

    const cancionParaGuardar = {
      titulo: this.nuevaCancion.titulo,
      albumId: this.albumEditando.id,
      duracionSegundos: this.nuevaCancion.duracionSegundos || 180,
      archivoUrl: 'http://api.musicapp.local:8080/uploads/audio-simulado.mp3',
      numeroPista: this.cancionesDelAlbum.length + 1,
      reproducciones: 0,
      explicito: false
    };

    this.apiService.crearCancion(cancionParaGuardar).subscribe({
      next: (res) => {
        this.cargandoCancion = false;
        this.mensajeCancion = '¡Canción agregada con éxito!';
        this.nuevaCancion = { titulo: '', duracionSegundos: 0 };
        this.cargarCancionesDelAlbum(this.albumEditando.id);
        this.albumEditando.totalCanciones = this.cancionesDelAlbum.length + 1;
        this.tabCanciones = 'ver';
        this.cdr.detectChanges();
        setTimeout(() => this.mensajeCancion = '', 3000);
      },
      error: () => {
        this.cargandoCancion = false;
        alert('Error al agregar la canción');
      }
    });
  }

  onFileSelected(event: any, tipo: 'artista' | 'album' | 'nuevoAlbum') {
    const file: File = event.target.files[0];
    if (file) {
      this.subiendoImagen = true;
      this.apiService.subirImagen(file).subscribe({
        next: (res) => {
          const url = `http://api.musicapp.local:8080/uploads/${res.filename}`;
          if (tipo === 'artista' && this.artistaEditando) {
            this.artistaEditando.imagenUrl = url;
          } else if (tipo === 'album' && this.albumEditando) {
            this.albumEditando.portadaUrl = url;
          } else if (tipo === 'nuevoAlbum') {
            this.nuevoAlbum.portadaUrl = url;
          }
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

  guardarArtista() {
    this.cargandoGuardar = true;
    this.apiService.actualizarArtista(this.artistaEditando.id, this.artistaEditando).subscribe({
      next: (res) => {
        this.cargandoGuardar = false;
        this.mensajeExito = '¡Artista actualizado con éxito!';
        this.cargarDatos(); 
        this.cdr.detectChanges();
        setTimeout(() => this.mensajeExito = '', 3000);
      },
      error: () => {
        this.cargandoGuardar = false;
        alert('Error al guardar el artista');
      }
    });
  }

  guardarAlbum() {
    this.cargandoGuardar = true;
    this.apiService.actualizarAlbum(this.albumEditando.id, this.albumEditando).subscribe({
      next: (res) => {
        this.cargandoGuardar = false;
        this.mensajeExito = '¡Álbum actualizado con éxito!';
        this.cargarDatos();
        if(this.artistaSeleccionado) {
            this.albumesDeArtista = this.albumes.filter(a => a.artistaId === this.artistaSeleccionado.id);
        }
        this.cdr.detectChanges();
        setTimeout(() => this.mensajeExito = '', 3000);
      },
      error: () => {
        this.cargandoGuardar = false;
        alert('Error al guardar el álbum');
      }
    });
  }
}