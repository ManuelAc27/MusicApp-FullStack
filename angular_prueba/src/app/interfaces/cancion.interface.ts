export interface Cancion {
  id: number;
  titulo: string;
  artista: string;
  imagenUrl: string;
  categoria: string;
}

export interface Playlist {
  id: number;
  titulo: string;
  imagenUrl: string;
  descripcion: string;
}

export interface Categoria {
  id: number;
  nombre: string;
}