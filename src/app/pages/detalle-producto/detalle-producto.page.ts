import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular';

import { clp, productos, TiendaDemo } from '../../utils/tienda-demo';

import { HeaderComponent } from '../../components/header/header.component';
import { CarruselImagenesComponent } from '../../components/carrusel-imagenes/carrusel-imagenes.component';
import { Producto, VarianteProducto } from '../../interfaces/producto.interface';

@Component({
  selector: 'app-detalle-producto',
  templateUrl: './detalle-producto.page.html',
  styleUrl: './detalle-producto.page.scss',
  imports: [HeaderComponent, CarruselImagenesComponent, RouterLink, IonButton, IonContent],
})
export class DetalleProductoPage {
  private readonly ruta = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly parametros = toSignal(this.ruta.paramMap, {
    initialValue: this.ruta.snapshot.paramMap,
  });

  readonly tienda = inject(TiendaDemo);
  readonly clp = clp;

  readonly producto = computed(() => productos.find((producto) => producto.id === this.parametros()?.get('id')));

  readonly tallasConStock = computed(() => this.tallas().some((talla) => talla.stock > 0));

  private readonly seleccion = signal<{
    productoId: string;
    varianteId: string;
    talla: string | null;
  } | null>(null);

  readonly varianteSeleccionada = computed(() => {
    const producto = this.producto();
    const seleccion = this.seleccion();

    if (!producto || !seleccion || seleccion.productoId !== producto.id) {
      return undefined;
    }

    return producto.variantes.find((variante) => variante.id === seleccion.varianteId);
  });

  readonly imagenes = computed(() => {
    const variante = this.varianteSeleccionada();

    if (variante) {
      return variante.imagenes;
    }

    const imagenes = this.producto()?.variantes.flatMap((item) => item.imagenes) ?? [];

    return [...new Set(imagenes)];
  });

  readonly tallas = computed(() => this.varianteSeleccionada()?.tallas ?? []);

  readonly tallaSeleccionada = computed(() => {
    const seleccion = this.seleccion();

    if (!this.varianteSeleccionada() || !seleccion?.talla) {
      return undefined;
    }

    return this.tallas().find((talla) => talla.nombre === seleccion.talla);
  });

  readonly stockDisponible = computed(() => this.tallaSeleccionada()?.stock ?? 0);

  readonly puedeReservar = computed(
    () =>
      !!this.varianteSeleccionada() &&
      !!this.tallaSeleccionada() &&
      this.stockDisponible() > 0 &&
      !this.tienda.comprobante(),
  );

  seleccionarVariante(variante: VarianteProducto) {
    const producto = this.producto();

    if (!producto) return;

    // Permite deseleccionar el color actual.
    if (this.varianteSeleccionada()?.id === variante.id) {
      this.seleccion.set(null);
      return;
    }

    this.seleccion.set({
      productoId: producto.id,
      varianteId: variante.id,
      talla: null,
    });
  }

  seleccionarTalla(nombre: string) {
    const producto = this.producto();
    const variante = this.varianteSeleccionada();

    const talla = this.tallas().find((item) => item.nombre === nombre && item.stock > 0);

    if (!producto || !variante || !talla) return;

    this.seleccion.set({
      productoId: producto.id,
      varianteId: variante.id,
      talla: this.tallaSeleccionada()?.nombre === nombre ? null : nombre,
    });
  }

  reservar(producto: Producto) {
    const variante = this.varianteSeleccionada();
    const talla = this.tallaSeleccionada();

    if (!this.puedeReservar() || !variante || !talla) {
      return;
    }

    this.tienda.agregar(producto, talla.nombre, variante.color);

    void this.router.navigateByUrl('/mis-pedidos');
  }
}
