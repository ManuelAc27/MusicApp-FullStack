import { Injectable } from '@angular/core';
import { Playlist, Categoria } from '../interfaces/cancion.interface';

@Injectable({
  providedIn: 'root'
})
export class MusicService {

  // Simulamos los datos que vendrían de tu API en Spring Boot
  private categoriasDB: Categoria[] = [
    { id: 1, nombre: 'Para Ti' },
    { id: 2, nombre: 'Rap' },
    { id: 3, nombre: 'Jazz' },
    { id: 4, nombre: 'Banda' },
    { id: 5, nombre: 'Focus' },
    { id: 6, nombre: 'Pop' },
    { id: 7, nombre: 'Cumbia' }
  ];
  private playlistsDB: Playlist[] = [
    // ============ CANCIONES DEL DÍA ============
    { id: 1, titulo: 'Música en Inglés', imagenUrl: 'https://picsum.photos/seed/music1/300/300', descripcion: 'Mix diario' },
    { id: 2, titulo: 'Top 20 Artistas', imagenUrl: 'https://picsum.photos/seed/music2/300/300', descripcion: 'Lo más escuchado' },
    { id: 3, titulo: 'Descubrimiento Semanal', imagenUrl: 'https://picsum.photos/seed/music3/300/300', descripcion: 'Nuevos éxitos' },
    { id: 4, titulo: 'Tamil Trending', imagenUrl: 'https://picsum.photos/seed/music4/300/300', descripcion: 'Lo mejor del momento' },
    { id: 5, titulo: 'EDM Bangers', imagenUrl: 'https://picsum.photos/seed/music5/300/300', descripcion: 'Electrónica pura' },
    { id: 6, titulo: 'Lo-Fi para Estudiar', imagenUrl: 'https://picsum.photos/seed/music6/300/300', descripcion: 'Concentración total' },
    { id: 7, titulo: 'Rock Clásico', imagenUrl: 'https://picsum.photos/seed/music7/300/300', descripcion: 'Leyendas del rock' },
    { id: 8, titulo: 'Pop Latino', imagenUrl: 'https://picsum.photos/seed/music8/300/300', descripcion: 'Éxitos actuales' },

    // ============ DESCUBRE ============
    { id: 9, titulo: 'Mix 1', imagenUrl: 'https://picsum.photos/seed/discover1/300/300', descripcion: 'Calvin Harris, Martin...' },
    { id: 10, titulo: 'Mix 2', imagenUrl: 'https://picsum.photos/seed/discover2/300/300', descripcion: 'A.R. Rahman, Humma...' },
    { id: 11, titulo: 'Mix 3', imagenUrl: 'https://picsum.photos/seed/discover3/300/300', descripcion: 'Maroon 5, Imagine...' },
    { id: 12, titulo: 'High Energy', imagenUrl: 'https://picsum.photos/seed/discover4/300/300', descripcion: 'Mark Ronson, NCE...' },
    { id: 13, titulo: 'Happy Vibes', imagenUrl: 'https://picsum.photos/seed/discover5/300/300', descripcion: 'DNCE, Aretha...' },
    { id: 14, titulo: 'Chill Hits', imagenUrl: 'https://picsum.photos/seed/discover6/300/300', descripcion: 'Snow Patrol, Chill...' },
    { id: 15, titulo: 'Indie Fresh', imagenUrl: 'https://picsum.photos/seed/discover7/300/300', descripcion: 'Lo mejor del indie' },
    { id: 16, titulo: 'Jazz Nocturno', imagenUrl: 'https://picsum.photos/seed/discover8/300/300', descripcion: 'Para la noche' },

    // ============ DE LOS ARTISTAS QUE SIGUES ============
    { id: 17, titulo: 'Maroon 5 Best', imagenUrl: 'https://picsum.photos/seed/artist1/300/300', descripcion: 'Best of the best' },
    { id: 18, titulo: 'This is Maroon 5', imagenUrl: 'https://picsum.photos/seed/artist2/300/300', descripcion: 'Sus mejores éxitos' },
    { id: 19, titulo: 'Maroon 5 - Top Hits', imagenUrl: 'https://picsum.photos/seed/artist3/300/300', descripcion: 'Los más sonados' },
    { id: 20, titulo: 'Maroon 5 Live', imagenUrl: 'https://picsum.photos/seed/artist4/300/300', descripcion: 'Unplugged' },
    { id: 21, titulo: 'Coldplay & Maroon 5', imagenUrl: 'https://picsum.photos/seed/artist5/300/300', descripcion: 'Hits combinados' },
    { id: 22, titulo: 'Top 10 Soft Rocks', imagenUrl: 'https://picsum.photos/seed/artist6/300/300', descripcion: 'Rock suave' },
    { id: 23, titulo: 'Acústicos Épicos', imagenUrl: 'https://picsum.photos/seed/artist7/300/300', descripcion: 'Versiones acústicas' },
    { id: 24, titulo: 'Baladas Eternas', imagenUrl: 'https://picsum.photos/seed/artist8/300/300', descripcion: 'Para recordar' }
  ];
  constructor() { }

  obtenerCategorias(): Categoria[] {
    return this.categoriasDB;
  }

  obtenerPlaylists(): Playlist[] {
    return this.playlistsDB;
  }
}