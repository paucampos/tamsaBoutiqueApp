
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { RolUsuario } from '../interfaces/perfil.interface';
import { PerfilService } from '../services/perfil.service';

export function rolGuard(rol: RolUsuario): CanActivateFn {
  return () => {
    const perfilService = inject(PerfilService);
    const router = inject(Router);

    return perfilService.rolActivo() === rol
      ? true
      : router.createUrlTree(['/perfil']);
  };
}
