import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Producto } from '../interfaces/producto.interface';
import { EstadoPedido, LineaReserva, Pedido, ResultadoReserva } from '../interfaces/reserva.interface';
import { PerfilService } from '../services/perfil.service';
import { Comprobante } from '../interfaces/comprobante.interface';

export const productos: Producto[] = [
  {
    id: 'polera',
    nombre: 'Polera algodón',
    descripcion: 'Polera de algodón suave, cómoda y versátil, ideal para el uso diario.',
    precio: 11990,
    categoria: 'Poleras',
    variantes: [
      {
        id: 'negro',
        color: 'Negro',
        hex: '#332b27',
        imagenes: ['poleras/polera/negro/principal.png'],
        tallas: [
          { nombre: 'S', stock: 5 },
          { nombre: 'M', stock: 8 },
          { nombre: 'L', stock: 3 },
        ],
      }
    ],
  },
  {
    id: 'poleron',
    nombre: 'Polerón primavera',
    descripcion: 'Polerón de calce relajado, ideal para los días de primavera.',
    precio: 16990,
    categoria: 'Polerones',
    variantes: [
      {
        id: 'rosado',
        color: 'Rosado',
        hex: '#ddb6b7',
        imagenes: ['polerones/poleron/rosado/principal.png'],
        tallas: [
          { nombre: 'S', stock: 4 },
          { nombre: 'M', stock: 6 },
          { nombre: 'L', stock: 2 },
          { nombre: 'XL', stock: 1 },
        ],
      },
    ],
  },
  {
    id: 'sweater',
    nombre: 'Sweater tejido',
    descripcion: 'Sweater de tejido suave, cómodo y abrigador.',
    precio: 14990,
    categoria: 'Sweaters',
    variantes: [
      {
        id: 'crudo',
        color: 'Crudo',
        hex: '#e8dfd0',
        imagenes: ['sweaters/sweater/crudo/principal.jpeg'],
        tallas: [
          { nombre: 'S', stock: 3 },
          { nombre: 'M', stock: 5 },
          { nombre: 'L', stock: 2 },
        ],
      },
    ],
  },
  {
    id: 'cinturon',
    nombre: 'Cinturón cuero',
    descripcion: 'Cinturón ajustable de estilo clásico.',
    precio: 5990,
    categoria: 'Accesorios',
    variantes: [
      {
        id: 'negro',
        color: 'Negro',
        hex: '#000000',
        imagenes: ['accesorios/cinturon/negro/principal.jpeg'],
        tallas: [{ nombre: 'Única', stock: 4 }],
      },
      {
        id: 'cafe',
        color: 'Café',
        hex: '#795548',
        imagenes: ['accesorios/cinturon/cafe/principal.jpeg'],
        tallas: [{ nombre: 'Única', stock: 3 }],
      },
    ],
  },
  {
    id: 'falda',
    nombre: 'Falda short',
    descripcion: 'Falda short de diseño versátil y elegante.',
    precio: 11990,
    categoria: 'Faldas',
    variantes: [
      {
        id: 'burdeo',
        color: 'Burdeo',
        hex: '#800020',
        imagenes: ['faldas/falda/burdeo/principal.jpeg', 'faldas/falda/burdeo/frontal.jpeg'],
        tallas: [
          { nombre: 'S', stock: 2 },
          { nombre: 'M', stock: 4 },
          { nombre: 'L', stock: 3 },
        ],
      },
      {
        id: 'cafe',
        color: 'Café',
        hex: '#9C6441',
        imagenes: ['faldas/falda/cafe/principal.jpeg'],
        tallas: [
          { nombre: 'S', stock: 3 },
          { nombre: 'M', stock: 3 },
        ],
      },
      {
        id: 'negro',
        color: 'Negro',
        hex: '#000000',
        imagenes: ['faldas/falda/negro/principal.jpeg'],
        tallas: [
          { nombre: 'S', stock: 1 },
          { nombre: 'M', stock: 2 },
          { nombre: 'XL', stock: 1 },
        ],
      },
    ],
  },
];

const formato = new Intl.NumberFormat('es-CL');

export const clp = (valor: number) => '$ ' + formato.format(valor);

export const rutaImagen = (imagen: string): string => `assets/productos/${imagen}`;

export const imagenPrincipal = (producto: Producto, varianteId?: string): string => {
  const variante = varianteId ? producto.variantes.find((item) => item.id === varianteId) : producto.variantes[0];

  return rutaImagen(variante?.imagenes[0] ?? 'coleccion.png');
};

export const foto = (producto: Producto, varianteId?: string): string =>
  `url("${imagenPrincipal(producto, varianteId)}")`;

@Injectable({ providedIn: 'root' })
export class TiendaDemo {
  private readonly storageKey = 'tamsa-reservas-v1';
  private readonly perfilService = inject(PerfilService);

  private readonly reserva = signal<LineaReserva[]>(this.recuperarReservas());

  readonly lineas = this.reserva.asReadonly();

  private readonly pedidosStorageKey = 'tamsa-pedidos-v1';

  private readonly historial = signal<Pedido[]>(this.recuperarPedidos());

  readonly pedidos = this.historial.asReadonly();
  readonly unidades = computed(() => this.lineas().reduce((total, linea) => total + linea.cantidad, 0));

  readonly total = computed(() =>
    this.lineas().reduce((total, linea) => total + linea.producto.precio * linea.cantidad, 0),
  );

  constructor() {
    effect(() => {
      this.guardarReservas(this.lineas());
    });

    effect(() => {
      this.guardarPedidos(this.pedidos());
    });
  }

  agregar(producto: Producto, varianteId: string, talla: string, cantidad = 1): ResultadoReserva {
    if (!this.perfilService.esUsuario()) {
      return {
        exitoso: false,
        mensaje: 'Esta acción solo está disponible para clientes.',
      };
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      return {
        exitoso: false,
        mensaje: 'La cantidad seleccionada no es válida.',
      };
    }

    const productoActual = productos.find((item) => item.id === producto.id);

    const variante = productoActual?.variantes.find((item) => item.id === varianteId);

    const tallaProducto = variante?.tallas.find((item) => item.nombre === talla);

    if (!productoActual || !variante || !tallaProducto) {
      return {
        exitoso: false,
        mensaje: 'La variante seleccionada no existe.',
      };
    }
    const clave = this.generarClave(producto.id, varianteId, talla);
    const lineaExistente = this.lineas().find((linea) => linea.clave === clave);

    const cantidadActual = lineaExistente?.cantidad ?? 0;

    const stock = this.obtenerStock(producto.id, varianteId, talla);

    if (cantidadActual + cantidad > stock) {
      return {
        exitoso: false,
        mensaje: 'No hay suficiente stock disponible.',
      };
    }

    if (lineaExistente) {
      this.reserva.update((lineas) =>
        lineas.map((linea) =>
          linea.clave === clave
            ? {
                ...linea,
                cantidad: linea.cantidad + cantidad,
              }
            : linea,
        ),
      );
    } else {
      this.reserva.update((lineas) => [
        ...lineas,
        {
          clave,
          producto: productoActual,
          varianteId,
          talla,
          color: variante.color,
          cantidad,
        },
      ]);
    }

    return {
      exitoso: true,
      mensaje: 'Producto agregado a tu reserva.',
    };
  }

  cambiarCantidad(clave: string, delta: number): ResultadoReserva {
    if (!this.perfilService.esUsuario()) {
      return {
        exitoso: false,
        mensaje: 'Esta acción solo está disponible para clientes.',
      };
    }

    const linea = this.lineas().find((item) => item.clave === clave);

    if (!linea) {
      return {
        exitoso: false,
        mensaje: 'El producto no existe en la reserva.',
      };
    }

    const nuevaCantidad = linea.cantidad + delta;
    const stock = this.obtenerStock(linea.producto.id, linea.varianteId, linea.talla);

    if (!Number.isInteger(nuevaCantidad) || nuevaCantidad < 1) {
      return {
        exitoso: false,
        mensaje: 'La cantidad mínima es una unidad.',
      };
    }

    if (nuevaCantidad > stock) {
      return {
        exitoso: false,
        mensaje: 'Has alcanzado el stock disponible.',
      };
    }

    this.reserva.update((lineas) =>
      lineas.map((item) => (item.clave === clave ? { ...item, cantidad: nuevaCantidad } : item)),
    );

    return {
      exitoso: true,
      mensaje: 'Cantidad actualizada.',
    };
  }

  quitar(clave: string): ResultadoReserva {
    if (!this.perfilService.esUsuario()) {
      return {
        exitoso: false,
        mensaje: 'Esta acción solo está disponible para clientes.',
      };
    }

    if (!this.lineas().some((linea) => linea.clave === clave)) {
      return {
        exitoso: false,
        mensaje: 'El producto no existe en la reserva.',
      };
    }

    this.reserva.update((lineas) => lineas.filter((linea) => linea.clave !== clave));

    return {
      exitoso: true,
      mensaje: 'Producto eliminado de la reserva.',
    };
  }

  obtenerStock(productoId: string, varianteId: string, talla: string): number {
    const stock =
      productos
        .find((producto) => producto.id === productoId)
        ?.variantes.find((variante) => variante.id === varianteId)
        ?.tallas.find((item) => item.nombre === talla)?.stock ?? 0;

    const comprometido = this.obtenerCantidadComprometida(productoId, varianteId, talla);

    return Math.max(0, stock - comprometido);
  }

  obtenerCantidadReservada(productoId: string, varianteId: string, talla: string): number {
    const clave = this.generarClave(productoId, varianteId, talla);

    return this.lineas().find((linea) => linea.clave === clave)?.cantidad ?? 0;
  }

  obtenerStockDisponible(productoId: string, varianteId: string, talla: string): number {
    const stock = this.obtenerStock(productoId, varianteId, talla);

    const reservado = this.obtenerCantidadReservada(productoId, varianteId, talla);

    return Math.max(0, stock - reservado);
  }

  private generarClave(productoId: string, varianteId: string, talla: string): string {
    return `${productoId}-${varianteId}-${talla}`;
  }

  private guardarReservas(lineas: LineaReserva[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(lineas));
    } catch (error) {
      console.warn('No fue posible guardar las reservas.', error);
    }
  }

  private recuperarReservas(): LineaReserva[] {
    try {
      const datos = localStorage.getItem(this.storageKey);

      if (!datos) return [];

      const lineas = JSON.parse(datos);

      return Array.isArray(lineas) ? lineas : [];
    } catch (error) {
      console.warn('No fue posible recuperar las reservas.', error);

      return [];
    }
  }

  /** Crear un pedido, si falla el almacenamiento del pedido, no elimina los productos de la reserva activa */
  crearPedido(comprobante: Comprobante): Pedido | null {
    if (!this.perfilService.esUsuario() || !comprobante.id || !comprobante.nombre.trim() || !this.lineas().length) {
      return null;
    }

    const pedido: Pedido = {
      id: crypto.randomUUID(),
      fecha: new Date().toISOString(),
      lineas: structuredClone(this.lineas()),
      unidades: this.unidades(),
      total: this.total(),
      comprobante: comprobante.nombre,
      comprobanteId: comprobante.id,
      usuarioId: this.perfilService.perfilActivo().id,
      estado: 'en_revision',
    };

    const pedidosActualizados = [pedido, ...this.pedidos()];

    try {
      localStorage.setItem(this.pedidosStorageKey, JSON.stringify(pedidosActualizados));
    } catch (error) {
      console.warn('No fue posible guardar el pedido.', error);
      return null;
    }

    this.historial.set(pedidosActualizados);
    this.reserva.set([]);

    return pedido;
  }

  /** Consultar un pedido por ID */
  obtenerPedido(id: string): Pedido | undefined {
    return this.pedidos().find((pedido) => pedido.id === id);
  }

  /** Permite al administrador resolver un pedido pendiente. */
  actualizarEstadoPedido(id: string, estado: Exclude<EstadoPedido, 'en_revision'>, motivo = ''): ResultadoReserva {
    if (!this.perfilService.esAdmin()) {
      return {
        exitoso: false,
        mensaje: 'No tienes permisos para revisar pedidos.',
      };
    }

    const pedido = this.obtenerPedido(id);

    if (!pedido) {
      return {
        exitoso: false,
        mensaje: 'El pedido no existe.',
      };
    }

    if (pedido.estado !== 'en_revision') {
      return {
        exitoso: false,
        mensaje: 'Este pedido ya fue revisado.',
      };
    }

    if (estado !== 'confirmado' && estado !== 'rechazado') {
      return {
        exitoso: false,
        mensaje: 'El estado seleccionado no es válido.',
      };
    }

    if (estado === 'confirmado' && !pedido.comprobanteId) {
      return {
        exitoso: false,
        mensaje: 'El pedido no tiene un comprobante disponible.',
      };
    }

    if (estado === 'rechazado' && !motivo.trim()) {
      return {
        exitoso: false,
        mensaje: 'Debes indicar el motivo del rechazo.',
      };
    }

    const pedidoActualizado: Pedido = {
      ...pedido,
      estado,
      fechaRevision: new Date().toISOString(),
      administradorId: this.perfilService.perfilActivo().id,
      motivoRechazo: estado === 'rechazado' ? motivo.trim() : undefined,
    };

    const pedidosActualizados = this.pedidos().map((item) => (item.id === id ? pedidoActualizado : item));

    try {
      localStorage.setItem(this.pedidosStorageKey, JSON.stringify(pedidosActualizados));
    } catch (error) {
      console.error('No fue posible actualizar el pedido.', error);

      return {
        exitoso: false,
        mensaje: 'No fue posible guardar los cambios.',
      };
    }

    this.historial.set(pedidosActualizados);

    return {
      exitoso: true,
      mensaje:
        estado === 'confirmado' ? 'Pedido confirmado correctamente.' : 'Pedido rechazado. El stock ha sido liberado.',
    };
  }

  private guardarPedidos(pedidos: Pedido[]): void {
    try {
      localStorage.setItem(this.pedidosStorageKey, JSON.stringify(pedidos));
    } catch (error) {
      console.warn('No fue posible guardar los pedidos.', error);
    }
  }

  /** Persiste el historial de pedidos */
  private recuperarPedidos(): Pedido[] {
    try {
      const datos = localStorage.getItem(this.pedidosStorageKey);

      if (!datos) return [];

      const pedidos = JSON.parse(datos);

      return Array.isArray(pedidos) ? pedidos : [];
    } catch (error) {
      console.warn('No fue posible recuperar los pedidos.', error);

      return [];
    }
  }

  /** Controlar el stock de los pedidos realizados */
  obtenerCantidadComprometida(productoId: string, varianteId: string, talla: string): number {
    return this.pedidos()
      .filter((pedido) => pedido.estado !== 'rechazado')
      .flatMap((pedido) => pedido.lineas)
      .filter((linea) => linea.producto.id === productoId && linea.varianteId === varianteId && linea.talla === talla)
      .reduce((total, linea) => total + linea.cantidad, 0);
  }
}
