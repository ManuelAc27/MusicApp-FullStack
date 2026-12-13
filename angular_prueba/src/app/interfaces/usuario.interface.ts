export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  password?: string; 
  avatarUrl: string;
  descripcion?: string;
}
