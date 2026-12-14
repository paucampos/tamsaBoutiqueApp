import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { IonContent, IonButton, IonSegment, IonSegmentButton, IonLabel, IonIcon, IonTitle } from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  timeOutline,
  checkmarkCircleOutline,
  closeCircleOutline,
  documentTextOutline,
  clipboardOutline,
} from 'ionicons/icons';

import { HeaderComponent } from '../../components/header/header.component';
import { EstadoPedido } from '../../interfaces/reserva.interface';
import { PerfilService } from '../../services/perfil.service';
import { clp, TiendaDemo } from '../../utils/tienda-demo';

type FiltroPedido = 'todos' | EstadoPedido;

@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.page.html',
  styleUrls: ['./administracion.page.scss'],
  imports: [IonTitle, HeaderComponent, DatePipe, IonContent, IonButton, IonSegment, IonSegmentButton, IonLabel, IonIcon],
})
export class AdministracionPage {
  readonly tienda = inject(TiendaDemo);
  readonly perfilService = inject(PerfilService);

  readonly clp = clp;

  readonly filtro = signal<FiltroPedido>('todos');

  readonly filtros: {
    valor: FiltroPedido;
    etiqueta: string;
  }[] = [
    { valor: 'todos', etiqueta: 'Todos' },
    { valor: 'en_revision', etiqueta: 'En revisión' },
    { valor: 'confirmado', etiqueta: 'Confirmados' },
    { valor: 'rechazado', etiqueta: 'Rechazados' },
  ];

  readonly pedidos = computed(() => (this.perfilService.esAdmin() ? this.tienda.pedidos() : []));

  readonly pendientes = computed(() => this.pedidos().filter((pedido) => pedido.estado === 'en_revision').length);

  readonly confirmados = computed(() => this.pedidos().filter((pedido) => pedido.estado === 'confirmado').length);

  readonly rechazados = computed(() => this.pedidos().filter((pedido) => pedido.estado === 'rechazado').length);

  readonly pedidosFiltrados = computed(() => {
    const filtro = this.filtro();

    return filtro === 'todos' ? this.pedidos() : this.pedidos().filter((pedido) => pedido.estado === filtro);
  });

  constructor() {
    addIcons({
      timeOutline,
      checkmarkCircleOutline,
      closeCircleOutline,
      documentTextOutline,
      clipboardOutline,
    });
  }

  cambiarFiltro(valor: unknown): void {
    if (valor === 'todos' || valor === 'en_revision' || valor === 'confirmado' || valor === 'rechazado') {
      this.filtro.set(valor);
    }
  }

  obtenerEstado(estado: EstadoPedido): string {
    const estados: Record<EstadoPedido, string> = {
      en_revision: 'En revisión',
      confirmado: 'Confirmado',
      rechazado: 'Rechazado',
    };

    return estados[estado];
  }
}
