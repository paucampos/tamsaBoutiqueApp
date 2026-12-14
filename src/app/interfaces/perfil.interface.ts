export type RolUsuario = 'user' | 'admin';

export interface Perfil {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  rol: RolUsuario;
}
