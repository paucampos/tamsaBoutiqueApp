import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonImg, IonLabel, IonSearchbar, IonSegment, IonSegmentButton } from '@ionic/angular';

import { clp, productos, imagenPrincipal } from '../../utils/tienda-demo';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-catalogo',
  templateUrl: './catalogo.page.html',
  styleUrls: ['./catalogo.page.scss'],
  imports: [
    HeaderComponent,
    RouterLink,
    IonButton,
    IonContent,
    IonImg,
    IonLabel,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
  ],
})
export class CatalogoPage {
  readonly categorias = ['Todo', 'Poleras', 'Polerones', 'Sweaters', 'Faldas', 'Accesorios'];

  readonly categoria = signal('Todo');
  readonly busqueda = signal('');
  readonly pagina = signal(1);
  readonly productosPorPagina = 4;

  readonly clp = clp;
  readonly imagenPrincipal = imagenPrincipal;

  readonly resultados = computed(() => {
    const categoria = this.categoria();
    const texto = this.busqueda().trim().toLocaleLowerCase('es-CL');

    return productos.filter((producto) => {
      const coincideCategoria = categoria === 'Todo' || producto.categoria === categoria;

      const coincideBusqueda = producto.nombre.toLocaleLowerCase('es-CL').includes(texto);

      return coincideCategoria && coincideBusqueda;
    });
  });

  readonly productosVisibles = computed(() => this.resultados().slice(0, this.pagina() * this.productosPorPagina));

  readonly hayMasProductos = computed(() => this.productosVisibles().length < this.resultados().length);

  buscar(valor: string | null | undefined) {
    this.busqueda.set(valor ?? '');
    this.pagina.set(1);
  }

  filtrar(valor: string | undefined) {
    this.categoria.set(valor ?? 'Todo');
    this.pagina.set(1);
  }

  cargarMas() {
    if (this.hayMasProductos()) {
      this.pagina.update((pagina) => pagina + 1);
    }
  }
}
