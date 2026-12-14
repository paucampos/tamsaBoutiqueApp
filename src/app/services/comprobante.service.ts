import { Injectable } from '@angular/core';
import { Comprobante } from '../interfaces/comprobante.interface';

@Injectable({
  providedIn: 'root',
})
export class ComprobanteService {
  private readonly nombreBD = 'tamsa-boutique';
  private readonly versionBD = 1;
  private readonly almacen = 'comprobantes';

  private readonly tamanoMaximo = 5 * 1024 * 1024;

  private readonly tiposPermitidos = ['image/jpeg', 'image/png', 'application/pdf'];

  validarArchivo(archivo: File): string | null {
    if (!this.tiposPermitidos.includes(archivo.type)) {
      return 'Selecciona un archivo JPG, PNG o PDF.';
    }

    if (archivo.size === 0) {
      return 'El archivo seleccionado está vacío.';
    }

    if (archivo.size > this.tamanoMaximo) {
      return 'El archivo no puede superar los 5 MB.';
    }

    return null;
  }

  private abrirBD(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const solicitud = indexedDB.open(this.nombreBD, this.versionBD);

      solicitud.onupgradeneeded = () => {
        const bd = solicitud.result;

        if (!bd.objectStoreNames.contains(this.almacen)) {
          bd.createObjectStore(this.almacen, {
            keyPath: 'id',
          });
        }
      };

      solicitud.onsuccess = () => {
        resolve(solicitud.result);
      };

      solicitud.onerror = () => {
        reject(solicitud.error);
      };

      solicitud.onblocked = () => {
        reject(new Error('La base de datos está bloqueada.'));
      };
    });
  }

  /** Espera a que finalice correctamente la transacción de IndexedDB antes de retornar el comprobante */
  async guardar(archivo: File): Promise<Comprobante> {
    const error = this.validarArchivo(archivo);

    if (error) {
      throw new Error(error);
    }

    const comprobante: Comprobante = {
      id: crypto.randomUUID(),
      nombre: archivo.name,
      tipo: archivo.type,
      tamano: archivo.size,
      fecha: new Date().toISOString(),
      archivo,
    };

    const bd = await this.abrirBD();

    try {
      await new Promise<void>((resolve, reject) => {
        const transaccion = bd.transaction(this.almacen, 'readwrite');

        transaccion.oncomplete = () => resolve();
        transaccion.onerror = () => reject(transaccion.error);
        transaccion.onabort = () => reject(transaccion.error);

        transaccion.objectStore(this.almacen).add(comprobante);
      });

      return comprobante;
    } finally {
      bd.close();
    }
  }

  async obtener(id: string): Promise<Comprobante | undefined> {
    const bd = await this.abrirBD();

    try {
      return await new Promise<Comprobante | undefined>((resolve, reject) => {
        const transaccion = bd.transaction(this.almacen, 'readonly');

        const solicitud = transaccion.objectStore(this.almacen).get(id);

        solicitud.onsuccess = () => {
          resolve(solicitud.result);
        };

        solicitud.onerror = () => {
          reject(solicitud.error);
        };

        transaccion.onabort = () => {
          reject(transaccion.error);
        };
      });
    } finally {
      bd.close();
    }
  }

  async eliminar(id: string): Promise<void> {
    const bd = await this.abrirBD();

    try {
      await new Promise<void>((resolve, reject) => {
        const transaccion = bd.transaction(this.almacen, 'readwrite');

        transaccion.oncomplete = () => resolve();
        transaccion.onerror = () => reject(transaccion.error);
        transaccion.onabort = () => reject(transaccion.error);

        transaccion.objectStore(this.almacen).delete(id);
      });
    } finally {
      bd.close();
    }
  }
}
