import { computed, Injectable, signal } from '@angular/core';
import { Producto } from '../interfaces/producto.interface';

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
        imagenes: [
          'poleras/polera/negro/principal.png'
        ],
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
    precio: 8990,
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

type Linea = {
  clave: string;
  producto: Producto;
  talla: string;
  color: string;
  cantidad: number;
};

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
  private readonly reserva = signal<Linea[]>([]);
  readonly lineas = this.reserva.asReadonly();
  readonly comprobante = signal('');

  readonly unidades = computed(() => this.lineas().reduce((total, linea) => total + linea.cantidad, 0));

  readonly total = computed(() =>
    this.lineas().reduce((total, linea) => total + linea.producto.precio * linea.cantidad, 0),
  );

  agregar(producto: Producto, talla: string, color: string) {
    if (this.comprobante()) return;

    const clave = `${producto.id}-${talla}-${color}`;

    if (this.lineas().some((linea) => linea.clave === clave)) {
      this.cambiarCantidad(clave, 1);
      return;
    }

    this.reserva.update((lineas) => [...lineas, { clave, producto, talla, color, cantidad: 1 }]);
  }

  cambiarCantidad(clave: string, delta: number) {
    if (this.comprobante()) return;

    this.reserva.update((lineas) =>
      lineas.map((linea) =>
        linea.clave === clave ? { ...linea, cantidad: Math.max(1, linea.cantidad + delta) } : linea,
      ),
    );
  }

  quitar(clave: string) {
    if (this.comprobante()) return;
    this.reserva.update((lineas) => lineas.filter((linea) => linea.clave !== clave));
  }
}
