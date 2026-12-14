import { computed, Injectable, signal } from '@angular/core';
import { Perfil, RolUsuario } from '../interfaces/perfil.interface';

@Injectable({
  providedIn: 'root',
})
export class PerfilService {
  private readonly storageKey = 'tamsa-perfil-activo';

  private readonly perfiles: Record<RolUsuario, Perfil> = {
    user: {
      id: 'user-001',
      nombre: 'Cliente de prueba',
      email: 'cliente@example.com',
      telefono: '+56 9 0000 0000',
      rol: 'user',
    },
    admin: {
      id: 'admin-001',
      nombre: 'Administración TamSa',
      email: 'admin@example.com',
      telefono: '+56 9 0000 0001',
      rol: 'admin',
    },
  };

  private readonly rol = signal<RolUsuario>(this.recuperarRol());

  readonly rolActivo = this.rol.asReadonly();

  readonly perfilActivo = computed(() => this.perfiles[this.rol()]);

  readonly esAdmin = computed(() => this.rol() === 'admin');

  readonly esUsuario = computed(() => this.rol() === 'user');

  cambiarPerfil(rol: RolUsuario): void {
    this.rol.set(rol);

    try {
      localStorage.setItem(this.storageKey, rol);
    } catch (error) {
      console.warn('No se pudo guardar el perfil activo', error);
    }
  }

  private recuperarRol(): RolUsuario {
    try {
      const rol = localStorage.getItem(this.storageKey);

      return rol === 'admin' ? 'admin' : 'user';
    } catch {
      return 'user';
    }
  }
}
