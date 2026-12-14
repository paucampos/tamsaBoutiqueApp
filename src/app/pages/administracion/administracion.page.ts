import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import {
  IonContent,
  IonButton,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonIcon,
  IonTitle,
  IonModal,
  IonToast,
  AlertController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  timeOutline,
  checkmarkCircleOutline,
  closeCircleOutline,
  documentTextOutline,
  clipboardOutline,
} from 'ionicons/icons';
import { HeaderComponent } from '../../components/header/header.component';
import { EstadoPedido, Pedido } from '../../interfaces/reserva.interface';
import { PerfilService } from '../../services/perfil.service';
import { clp, TiendaDemo } from '../../utils/tienda-demo';
import { ComprobanteService } from '../../services/comprobante.service';
import { AcordeonComponent } from '../../components/acordeon/acordeon.component';
import { VisorPdfComponent } from '../../components/visor-pdf/visor-pdf.component';

type FiltroPedido = 'todos' | EstadoPedido;

@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.page.html',
  styleUrls: ['./administracion.page.scss'],
  imports: [
    IonTitle,
    HeaderComponent,
    DatePipe,
    IonContent,
    IonButton,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonIcon,
    IonModal,
    IonToast,
    AcordeonComponent,
    VisorPdfComponent,
  ],
})
export class AdministracionPage {
  readonly tienda = inject(TiendaDemo);
  readonly perfilService = inject(PerfilService);
  private readonly comprobanteService = inject(ComprobanteService);
  private readonly alertController = inject(AlertController);

  readonly toastAbierto = signal(false);
  readonly toastMensaje = signal('');
  readonly toastColor = signal<'success' | 'danger'>('success');
  readonly modalAbierto = signal(false);
  readonly cargandoComprobante = signal(false);
  readonly errorComprobante = signal('');

  readonly nombreComprobante = signal('');
  readonly tipoComprobante = signal('');

  readonly urlComprobante = signal<string | null>(null);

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

  async verComprobante(comprobanteId: string): Promise<void> {
    if (!this.perfilService.esAdmin()) return;

    // Libera cualquier vista anterior
    this.liberarUrl();

    this.nombreComprobante.set('');
    this.tipoComprobante.set('');
    this.errorComprobante.set('');
    this.cargandoComprobante.set(true);
    this.modalAbierto.set(true);

    try {
      const comprobante = await this.comprobanteService.obtener(comprobanteId);

      if (!comprobante) {
        this.errorComprobante.set('No se encontró el comprobante almacenado.');
        return;
      }

      // Evita mostrar el archivo si se cambió de rol mientras se realizaba la consulta
      if (!this.perfilService.esAdmin() || !this.modalAbierto()) {
        return;
      }

      this.nombreComprobante.set(comprobante.nombre);
      this.tipoComprobante.set(comprobante.tipo);

      const url = URL.createObjectURL(comprobante.archivo); // podemos mostrar temporalmente en un <img> o <iframe> sin convertirlo a Base64
      this.urlComprobante.set(url);
    } catch (error) {
      console.error('Error al recuperar comprobante:', error);

      this.errorComprobante.set('No fue posible recuperar el comprobante.');
    } finally {
      this.cargandoComprobante.set(false);
    }
  }

  cerrarComprobante(): void {
    this.modalAbierto.set(false);
  }

  /** Se ejecuta después de cerrar completamente el modal. */
  limpiarComprobante(): void {
    this.liberarUrl();
    this.nombreComprobante.set('');
    this.tipoComprobante.set('');
    this.errorComprobante.set('');
  }

  private liberarUrl(): void {
    const url = this.urlComprobante();

    if (url) {
      URL.revokeObjectURL(url);
      this.urlComprobante.set(null);
    }
  }

  async confirmarPedido(pedido: Pedido): Promise<void> {
    if (!this.perfilService.esAdmin() || pedido.estado !== 'en_revision') {
      return;
    }

    if (!pedido.comprobanteId) {
      this.mostrarToast('El pedido no tiene un comprobante disponible.', false);
      return;
    }

    try {
      const comprobante = await this.comprobanteService.obtener(pedido.comprobanteId);

      if (!comprobante) {
        this.mostrarToast('No se encontró el archivo del comprobante.', false);
        return;
      }
    } catch {
      this.mostrarToast('No fue posible recuperar el comprobante.', false);
      return;
    }

    const alert = await this.alertController.create({
      header: 'Confirmar pedido',
      message: `¿Confirmas que verificaste el abono de ${this.clp(pedido.total)} correspondiente a este pedido?`,
      cssClass: 'tamsa-alert',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Confirmar',
          handler: () => {
            this.procesarPedido(pedido.id, 'confirmado');
          },
        },
      ],
    });

    await alert.present();
  }

  async rechazarPedido(pedido: Pedido): Promise<void> {
    if (!this.perfilService.esAdmin() || pedido.estado !== 'en_revision') {
      return;
    }

    const alert = await this.alertController.create({
      header: 'Rechazar pedido',
      message: 'Indica el motivo del rechazo. Los productos volverán a estar disponibles.',
      cssClass: 'tamsa-alert',
      inputs: [
        {
          name: 'motivo',
          type: 'textarea',
          placeholder: 'Motivo del rechazo',
          attributes: {
            maxlength: 250,
            'aria-label': 'Motivo del rechazo',
          },
        },
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Rechazar',
          role: 'destructive',
          handler: (datos) => {
            const motivo = datos.motivo?.trim() ?? '';

            if (!motivo) {
              this.mostrarToast('Debes ingresar el motivo del rechazo.', false);

              // Mantiene abierta la alerta.
              return false;
            }

            this.procesarPedido(pedido.id, 'rechazado', motivo);

            return true;
          },
        },
      ],
    });

    await alert.present();
  }

  private procesarPedido(id: string, estado: 'confirmado' | 'rechazado', motivo = ''): void {
    const resultado = this.tienda.actualizarEstadoPedido(id, estado, motivo);

    this.mostrarToast(resultado.mensaje, resultado.exitoso);
  }

  private mostrarToast(mensaje: string, exitoso: boolean): void {
    this.toastMensaje.set(mensaje);
    this.toastColor.set(exitoso ? 'success' : 'danger');
    this.toastAbierto.set(true);
  }
}
