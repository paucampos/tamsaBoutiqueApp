import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonTitle, IonContent, IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { timeOutline, checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';
import { clp, TiendaDemo } from '../../utils/tienda-demo';

@Component({
  selector: 'app-confirmacion',
  templateUrl: './confirmacion.page.html',
  imports: [RouterLink, IonTitle, IonContent, IonButton, IonIcon],
})
export class ConfirmacionPage {
  private readonly ruta = inject(ActivatedRoute);

  readonly tienda = inject(TiendaDemo);
  readonly clp = clp;

  private readonly parametros = toSignal(this.ruta.queryParamMap, {
    initialValue: this.ruta.snapshot.queryParamMap,
  });

  readonly pedido = computed(() => {
    const id = this.parametros()?.get('id');

    return id ? this.tienda.obtenerPedido(id) : undefined;
  });

  constructor() {
    addIcons({
      timeOutline,
      checkmarkCircleOutline,
      closeCircleOutline,
    });
  }
}
