import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Usuario } from '../../interfaces/usuario.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  // ==========================================
  // 1. VARIABLES DE ESTADO GENERAL
  // ==========================================
  usuario: Usuario | null = null;
  rol: string = 'USER';
  cargando: boolean = true;
  categoriaActiva: string = 'Para Ti';

  // ==========================================
  // 2. VARIABLES DE DATOS (API)
  // ==========================================
  artistas: any[] = [];
  albumes: any[] = [];
  canciones: any[] = [];
  generos: any[] = [];
  cancionesDelDia: any[] = [];

  // ==========================================
  // 3. VARIABLES DE UI (Modales y Vistas)
  // ==========================================
  mostrarBuscador: boolean = false;
  mostrarBiblioteca: boolean = false;
  
  albumSeleccionado: any = null;
  cancionesDelAlbum: any[] = [];
  cargandoCanciones: boolean = false;

  artistaSeleccionadoModal: any = null;
  albumesDelArtistaModal: any[] = [];

  // ==========================================
  // 4. VARIABLES DEL BUSCADOR GLOBAL
  // ==========================================
  terminoBusqueda: string = '';
  artistasFiltrados: any[] = [];
  albumesFiltrados: any[] = [];
  cancionesFiltradas: any[] = [];
  buscando: boolean = false;

  // ==========================================
  // 5. VARIABLES DE FAVORITOS Y BIBLIOTECA
  // ==========================================
  cancionesFavoritas: any[] = [];
  albumesFavoritos: any[] = [];
  artistasSeguidos: any[] = []; // <-- NUEVO: Artistas seguidos
  
  busquedaBiblioteca: string = '';
  albumesFavoritosFiltrados: any[] = [];
  cancionesFavoritasFiltradas: any[] = [];

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  // ==========================================
  // 6. CICLO DE VIDA (ngOnInit)
  // ==========================================
  ngOnInit(): void {
    this.usuario = this.authService.obtenerUsuarioActual();
    
    if (!this.usuario) {
      this.router.navigate(['/login']);
      return;
    }

    this.rol = this.authService.obtenerRol(); 
    this.cargarDatos();
    this.cargarFavoritosDelUsuario();
  }

  // ==========================================
  // 7. CARGA DE DATOS (API)
  // ==========================================
  cargarDatos(): void {
    this.cargando = true;
    let peticionesCompletadas = 0;
    const totalPeticiones = 4;

    const finalizarPeticion = () => {
      peticionesCompletadas++;
      if (peticionesCompletadas === totalPeticiones) {
        this.cargando = false;
        this.cdr.detectChanges();
      }
    };

    this.apiService.getGeneros().subscribe({ 
      next: (data) => { this.generos = data; finalizarPeticion(); }, 
      error: (err) => { console.error(err); finalizarPeticion(); } 
    });

    this.apiService.getAlbumes().subscribe({ 
      next: (data) => { this.albumes = data; finalizarPeticion(); }, 
      error: (err) => { console.error(err); finalizarPeticion(); } 
    });

    this.apiService.getCanciones().subscribe({ 
      next: (data) => { 
        this.canciones = data; 
        this.cancionesDelDia = this.obtenerCancionesAleatorias(10); 
        finalizarPeticion(); 
      }, 
      error: (err) => { console.error(err); finalizarPeticion(); } 
    });

    this.apiService.getArtistas().subscribe({ 
      next: (data) => { this.artistas = data; finalizarPeticion(); }, 
      error: (err) => { console.error(err); finalizarPeticion(); } 
    });
  }

  // ==========================================
  // 8. NAVEGACIÓN Y SESIÓN
  // ==========================================
  irAlPerfil(): void { this.router.navigate(['/perfil']); }
  irAlPanelArtista(): void { this.router.navigate(['/artist-panel']); }
  irAlAdmin(): void { this.router.navigate(['/admin']); }
  cerrarSesion(): void { this.authService.logout(); }

  // ==========================================
  // 9. BUSCADOR GLOBAL
  // ==========================================
  toggleBuscador(): void {
    this.mostrarBuscador = !this.mostrarBuscador;
    if (!this.mostrarBuscador) {
      this.terminoBusqueda = '';
      this.buscarGlobal();
    }
  }

  buscarGlobal(): void {
    if (!this.terminoBusqueda.trim()) {
      this.buscando = false;
      this.artistasFiltrados = [];
      this.albumesFiltrados = [];
      this.cancionesFiltradas = [];
      return;
    }

    this.buscando = true;
    const termino = this.terminoBusqueda.toLowerCase();

    this.artistasFiltrados = this.artistas.filter(a => a.nombre.toLowerCase().includes(termino));
    this.albumesFiltrados = this.albumes.filter(alb => alb.titulo.toLowerCase().includes(termino));
    this.cancionesFiltradas = this.canciones.filter(c => c.titulo.toLowerCase().includes(termino));

    this.cdr.detectChanges();
  }

  limpiarBusqueda(): void {
    this.terminoBusqueda = '';
    this.buscarGlobal();
  }

  seleccionarCategoria(nombre: string): void {
    this.categoriaActiva = nombre;
    this.cdr.detectChanges();
  }

  scrollIzquierda(idCarrusel: string): void {
    const carrusel = document.getElementById(`carrusel-${idCarrusel}`) as HTMLElement;
    if (carrusel) carrusel.scrollLeft -= 500;
  }

  scrollDerecha(idCarrusel: string): void {
    const carrusel = document.getElementById(`carrusel-${idCarrusel}`) as HTMLElement;
    if (carrusel) carrusel.scrollLeft += 500;
  }

  // ==========================================
  // 10. LÓGICA DE MODALES Y REPRODUCCIÓN
  // ==========================================
  abrirModalAlbum(album: any): void {
    this.albumSeleccionado = album;
    this.cargandoCanciones = true;
    this.cancionesDelAlbum = this.canciones.filter(c => c.albumId === album.id);
    
    setTimeout(() => {
      this.cargandoCanciones = false;
      this.cdr.detectChanges();
    }, 500);
  }

  cerrarModal(): void {
    this.albumSeleccionado = null;
    this.cancionesDelAlbum = [];
  }

  reproducirCancion(cancion: any): void {
    event?.stopPropagation();
    alert(`▶ Reproduciendo ahora:\n\n🎵 ${cancion.titulo}\n⏱ Duración: ${cancion.duracionSegundos} segundos\n\n(Reproductor simulado)`);
  }

  abrirModalArtista(artista: any): void {
    this.artistaSeleccionadoModal = artista;
    this.albumesDelArtistaModal = this.albumes.filter(a => a.artistaId === artista.id);
  }

  cerrarModalArtista(): void {
    this.artistaSeleccionadoModal = null;
    this.albumesDelArtistaModal = [];
  }

  abrirModalAlbumDesdeArtista(album: any): void {
    this.cerrarModalArtista();
    this.abrirModalAlbum(album);
  }

  irAlArtistaDesdeAlbum(artistaId: number): void {
    const artista = this.artistas.find(a => a.id === artistaId);
    if (artista) {
      this.cerrarModal(); 
      this.abrirModalArtista(artista);
    }
  }

  // ==========================================
  // 11. LÓGICA DE FAVORITOS Y BIBLIOTECA
  // ==========================================
  cargarFavoritosDelUsuario(): void {
    if (!this.usuario) return;
    const userId = this.usuario.id;

    const favC = localStorage.getItem(`favoritos_canciones_user_${userId}`);
    this.cancionesFavoritas = favC ? JSON.parse(favC) : [];
    this.cancionesFavoritasFiltradas = [...this.cancionesFavoritas];

    const favA = localStorage.getItem(`favoritos_albumes_user_${userId}`);
    this.albumesFavoritos = favA ? JSON.parse(favA) : [];
    this.albumesFavoritosFiltrados = [...this.albumesFavoritos];

    // Cargar artistas seguidos
    const segA = localStorage.getItem(`artistas_seguidos_user_${userId}`);
    this.artistasSeguidos = segA ? JSON.parse(segA) : [];
  }

  esCancionFavorita(cancionId: number): boolean {
    return this.cancionesFavoritas.some(c => c.id === cancionId);
  }

  toggleCancionFavorita(cancion: any): void {
    const index = this.cancionesFavoritas.findIndex(c => c.id === cancion.id);
    if (index > -1) {
      this.cancionesFavoritas.splice(index, 1); 
    } else {
      this.cancionesFavoritas.push(cancion); 
    }
    
    if (this.usuario) {
      localStorage.setItem(`favoritos_canciones_user_${this.usuario.id}`, JSON.stringify(this.cancionesFavoritas));
    }
    this.filtrarBiblioteca();
    this.cdr.detectChanges();
  }

  esAlbumFavorito(albumId: number): boolean {
    return this.albumesFavoritos.some(a => a.id === albumId);
  }

  toggleAlbumFavorito(album: any): void {
    const index = this.albumesFavoritos.findIndex(a => a.id === album.id);
    if (index > -1) {
      this.albumesFavoritos.splice(index, 1); 
    } else {
      this.albumesFavoritos.push(album); 
    }

    if (this.usuario) {
      localStorage.setItem(`favoritos_albumes_user_${this.usuario.id}`, JSON.stringify(this.albumesFavoritos));
    }
    this.filtrarBiblioteca();
    this.cdr.detectChanges();
  }

  // ==========================================
  // 12. LÓGICA DE SEGUIR ARTISTAS
  // ==========================================
  esArtistaSeguido(artistaId: number): boolean {
    return this.artistasSeguidos.some(a => a.id === artistaId);
  }

  toggleSeguirArtista(artista: any, event: Event): void {
    event.stopPropagation();

    const index = this.artistasSeguidos.findIndex(a => a.id === artista.id);
    
    if (index > -1) {
      this.artistasSeguidos.splice(index, 1);
    } else {
      this.artistasSeguidos.push(artista);
    }

    if (this.usuario) {
      localStorage.setItem(`artistas_seguidos_user_${this.usuario.id}`, JSON.stringify(this.artistasSeguidos));
    }
    
    this.cdr.detectChanges();
  }

  obtenerArtistasDeFavoritos(): any[] {
    return this.artistasSeguidos;
  }

  irABiblioteca(): void {
    this.mostrarBiblioteca = true;
    this.mostrarBuscador = false;
    this.albumesFavoritosFiltrados = this.albumesFavoritos;
    this.cancionesFavoritasFiltradas = this.cancionesFavoritas;
    this.busquedaBiblioteca = ''; 
  }

  irAInicio(): void {
    this.mostrarBiblioteca = false;
    this.mostrarBuscador = false;
  }

  filtrarBiblioteca(): void {
    const termino = this.busquedaBiblioteca.toLowerCase().trim();

    if (!termino) {
      this.albumesFavoritosFiltrados = this.albumesFavoritos;
      this.cancionesFavoritasFiltradas = this.cancionesFavoritas;
    } else {
      this.albumesFavoritosFiltrados = this.albumesFavoritos.filter(a => a.titulo.toLowerCase().includes(termino));
      this.cancionesFavoritasFiltradas = this.cancionesFavoritas.filter(c => c.titulo.toLowerCase().includes(termino));
    }
    this.cdr.detectChanges();
  }

  // ==========================================
  // 13. MÉTODOS HELPERS (Búsquedas y Aleatorización)
  // ==========================================
  obtenerNombreArtista(artistaId: number): string {
    if (!this.artistas || this.artistas.length === 0) return 'Artista Desconocido';
    const artista = this.artistas.find(a => a.id === artistaId);
    return artista ? artista.nombre : 'Artista Desconocido';
  }

  obtenerArtistaDeCancion(cancion: any): string {
    if (!cancion || !cancion.albumId) return 'Artista Desconocido';
    const album = this.albumes.find(a => a.id === cancion.albumId);
    if (!album) return 'Artista Desconocido';
    return this.obtenerNombreArtista(album.artistaId);
  }

  obtenerArtistaDeCancionHome(cancion: any): string {
    return this.obtenerArtistaDeCancion(cancion);
  }

  obtenerPortadaAlbum(cancion: any): string {
    if (!cancion || !cancion.albumId) return 'https://picsum.photos/seed/track/300/300';
    const album = this.albumes.find(a => a.id === cancion.albumId);
    if (album && album.portadaUrl) {
      return album.portadaUrl;
    }
    return `https://picsum.photos/seed/album_${cancion.albumId}/300/300`;
  }

  obtenerCancionesAleatorias(cantidad: number): any[] {
    if (!this.canciones || this.canciones.length === 0) return [];
    const copia = [...this.canciones];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia.slice(0, cantidad);
  }
}