import { Component, computed, CUSTOM_ELEMENTS_SCHEMA, effect, ElementRef, input, viewChild } from '@angular/core';

import { rutaImagen } from '../../utils/tienda-demo';
import { SwiperContainer } from 'swiper/element';

@Component({
  selector: 'app-carrusel-imagenes',
  templateUrl: './carrusel-imagenes.component.html',
  styleUrl: './carrusel-imagenes.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CarruselImagenesComponent {
  readonly imagenes = input.required<string[]>();
  readonly nombre = input.required<string>();

  readonly rutaImagen = rutaImagen;

  readonly imagenesDisponibles = computed(() => (this.imagenes().length > 0 ? this.imagenes() : ['coleccion.png']));

  readonly tieneVariasImagenes = computed(() => this.imagenesDisponibles().length > 1);
  private readonly carrusel = viewChild<ElementRef<SwiperContainer>>('carrusel');

  constructor() {
    effect((onCleanup) => {
      this.imagenesDisponibles();

      const elemento = this.carrusel()?.nativeElement;

      if (!elemento) return;

      const frame = requestAnimationFrame(() => {
        const swiper = elemento.swiper;

        if (!swiper || swiper.destroyed) return;

        swiper.update();
        swiper.slideTo(0, 0);
      });

      onCleanup(() => cancelAnimationFrame(frame));
    });
  }
}
