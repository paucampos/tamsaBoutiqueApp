import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonToast } from '@ionic/angular';
import { clp, productos, TiendaDemo } from '../../utils/tienda-demo';
import { HeaderComponent } from '../../components/header/header.component';
import { CarruselImagenesComponent } from '../../components/carrusel-imagenes/carrusel-imagenes.component';
import { Producto, VarianteProducto } from '../../interfaces/producto.interface';
import { addIcons } from 'ionicons';
import { addOutline, removeOutline, informationCircleOutline } from 'ionicons/icons';
import { PerfilService } from '../../services/perfil.service';

@Component({
  selector: 'app-detalle-producto',
  templateUrl: './detalle-producto.page.html',
  styleUrl: './detalle-producto.page.scss',
  imports: [IonToast, HeaderComponent, CarruselImagenesComponent, RouterLink, IonButton, IonContent, IonIcon],
})
export class DetalleProductoPage {
  private readonly ruta = inject(ActivatedRoute);
  readonly perfilService = inject(PerfilService);

  private readonly parametros = toSignal(this.ruta.paramMap, {
    initialValue: this.ruta.snapshot.paramMap,
  });

  readonly tienda = inject(TiendaDemo);
  readonly clp = clp;

  readonly producto = computed(() => productos.find((producto) => producto.id === this.parametros()?.get('id')));

  readonly tallasConStock = computed(() => this.tallas().some((talla) => this.obtenerStockTalla(talla.nombre) > 0));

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

  readonly stockDisponible = computed(() => {
    const talla = this.tallaSeleccionada();

    return talla ? this.obtenerStockTalla(talla.nombre) : 0;
  });

  readonly puedeReservar = computed(() =>
    this.perfilService.esUsuario() &&
    !!this.varianteSeleccionada() &&
    !!this.tallaSeleccionada() &&
    this.cantidad() > 0 &&
    this.cantidad() <= this.stockDisponible(),
  );

  readonly cantidad = signal(1);

  readonly toastAbierto = signal(false);
  readonly toastMensaje = signal('');
  readonly toastColor = signal<'success' | 'danger'>('success');

  constructor() {
    addIcons({ addOutline, removeOutline, informationCircleOutline });
  }

  seleccionarVariante(variante: VarianteProducto) {
    this.cantidad.set(1);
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

  seleccionarTalla(nombre: string): void {
    const producto = this.producto();
    const variante = this.varianteSeleccionada();

    if (!producto || !variante) return;

    const talla = this.tallas().find((item) => item.nombre === nombre);

    if (!talla || (this.perfilService.esUsuario() && this.obtenerStockTalla(nombre) <= 0)) {
      return;
    }

    this.cantidad.set(1);

    this.seleccion.set({
      productoId: producto.id,
      varianteId: variante.id,
      talla: this.tallaSeleccionada()?.nombre === nombre ? null : nombre,
    });
  }

  reservar(producto: Producto): void {
    const variante = this.varianteSeleccionada();
    const talla = this.tallaSeleccionada();

    if (!this.puedeReservar() || !variante || !talla) {
      return;
    }

    const resultado = this.tienda.agregar(producto, variante.id, talla.nombre, this.cantidad());

    this.toastMensaje.set(resultado.mensaje);

    this.toastColor.set(resultado.exitoso ? 'success' : 'danger');

    this.toastAbierto.set(true);

    if (resultado.exitoso) {
      this.cantidad.set(1);
    }
  }

  incrementarCantidad(): void {
    if (this.cantidad() < this.stockDisponible()) {
      this.cantidad.update((cantidad) => cantidad + 1);
    }
  }

  disminuirCantidad(): void {
    if (this.cantidad() > 1) {
      this.cantidad.update((cantidad) => cantidad - 1);
    }
  }

  obtenerStockTalla(talla: string): number {
    const producto = this.producto();
    const variante = this.varianteSeleccionada();

    if (!producto || !variante) return 0;

    return this.tienda.obtenerStockDisponible(producto.id, variante.id, talla);
  }
}
