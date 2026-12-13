import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // URL base de tu backend Spring Boot
  private baseUrl = 'http://api.musicapp.local:8080/api';

  constructor(private http: HttpClient) {}

  // ============ ARTISTAS ============
  getArtistas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/artistas`);
  }

  actualizarArtista(id: number, artista: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/artistas/${id}`, artista);
  }

  // ============ CANCIONES ============
  getCanciones(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/canciones`);
  }

  crearCancion(cancion: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/canciones`, cancion);
  }

  // ============ GENEROS ============
  getGeneros(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/generos`);
  }

  // ============ ALBUMES ============
  getAlbumes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/albumes`);
  }

  crearAlbum(album: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/albumes`, album);
  }

  actualizarAlbum(id: number, album: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/albumes/${id}`, album);
  }

  // ============ PLAYLISTS ============
  getPlaylists(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/playlists`);
  }

  // ============ USUARIOS ============
  actualizarPerfil(usuarioId: number, datos: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/usuarios/${usuarioId}/perfil`, datos);
  }

  // ============ ARCHIVOS ============
  subirImagen(archivo: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', archivo);
    return this.http.post(`${this.baseUrl}/files/upload`, formData);
  }

  subirAudio(archivo: File): Observable<any> {
    // Simulamos una respuesta exitosa del servidor con un nombre falso
    return new Observable(observer => {
      setTimeout(() => {
        observer.next({ filename: 'cancion-simulada.mp3' });
        observer.complete();
      }, 1000); // Simula 1 segundo de carga
    });
  }

  // ============ DERECHOS ARCO ============
  solicitarArco(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/arco/solicitar`, data);
  }

  getSolicitudesArco(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/arco/todas`);
  }

  getMisSolicitudesArco(usuarioId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/arco/mis-solicitudes/${usuarioId}`);
  }

  responderArco(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/arco/responder/${id}`, data);
  }

  // ============ SOLICITUDES DE CAMBIO DE CORREO (ADMIN) ============
  solicitarCambioCorreo(usuarioId: number, nuevoCorreo: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/solicitudes/solicitar`, { usuarioId, nuevoCorreo });
  }

  obtenerSolicitudesPendientes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/solicitudes/pendientes`);
  }

  aprobarSolicitud(token: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/solicitudes/aprobar`, { token });
  }

  // ============ RECUPERACIÓN DE CONTRASEÑA ============
  solicitarRecuperacion(correo: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/password/solicitar`, { correo });
  }

  cambiarPassword(correo: string, token: string, nuevaPassword: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/password/cambiar`, { correo, token, nuevaPassword });
  }
    getUsuarios(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/usuarios`);
  }
    // ============ ELIMINAR CUENTA ============
  solicitarEliminacionCuenta(correo: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/eliminar-cuenta/solicitar`, { correo });
  }

  confirmarEliminacionCuenta(correoDestino: string, token: string, correoUsuario: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/eliminar-cuenta/confirmar`, { correo: correoDestino, token, correoUsuario });
  }

    registrarUsuario(nombre: string, correo: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/registro`, { nombre, correo, password });
  }
}