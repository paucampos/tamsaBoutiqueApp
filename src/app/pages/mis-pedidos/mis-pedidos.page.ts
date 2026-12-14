import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonButton, IonSegment, IonSegmentButton, IonLabel, AlertController } from '@ionic/angular';
import { clp, foto, TiendaDemo } from '../../utils/tienda-demo';
import { HeaderComponent } from '../../components/header/header.component';
import { EstadoPedido } from '../../interfaces/reserva.interface';
import { ComprobanteService } from '../../services/comprobante.service';
import { PerfilService } from '../../services/perfil.service';

@Component({
  selector: 'app-mis-pedidos',
  templateUrl: './mis-pedidos.page.html',
  imports: [HeaderComponent, RouterLink, IonContent, IonButton, IonSegment, IonSegmentButton, IonLabel],
})
export class MisPedidosPage {
  private readonly router = inject(Router);
  readonly tienda = inject(TiendaDemo);
  private readonly comprobanteService = inject(ComprobanteService);
  private readonly perfilService = inject(PerfilService);
  private readonly alertController = inject(AlertController);

  readonly seccion = signal<'reserva' | 'pedidos'>('reserva');
  readonly mostrarTransferencia = signal(false);
  readonly archivo = signal<File | null>(null);
  readonly clp = clp;
  readonly foto = foto;

  readonly enviando = signal(false);
  readonly errorComprobante = signal('');

  seleccionarArchivo(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    const archivo = input.files?.[0];

    this.archivo.set(null);
    this.errorComprobante.set('');

    if (!archivo) {
      return;
    }

    const error = this.comprobanteService.validarArchivo(archivo);

    if (error) {
      this.errorComprobante.set(error);
      input.value = '';
      return;
    }

    this.archivo.set(archivo);
  }

  async enviarComprobante(): Promise<void> {
    const archivo = this.archivo();

    if (!archivo || !this.tienda.lineas().length || this.enviando() || !this.perfilService.esUsuario()) {
      return;
    }

    this.enviando.set(true);
    this.errorComprobante.set('');

    try {
      const comprobante = await this.comprobanteService.guardar(archivo);

      const pedido = this.tienda.crearPedido(comprobante);

      if (!pedido) {
        await this.comprobanteService.eliminar(comprobante.id);

        this.errorComprobante.set('No fue posible generar el pedido. Intenta nuevamente.');

        return;
      }

      this.cancelarTransferencia();
      this.seccion.set('pedidos');

      void this.router.navigate(['/confirmacion'], {
        queryParams: {
          id: pedido.id,
        },
      });
    } catch (error) {
      console.error('Error al guardar el comprobante.', error);

      this.errorComprobante.set(
        'No fue posible guardar el comprobante. Verifica el espacio disponible e intenta nuevamente.',
      );
    } finally {
      this.enviando.set(false);
    }
  }

  /** Traduce los estados */
  obtenerEstado(estado: EstadoPedido): string {
    const estados: Record<EstadoPedido, string> = {
      en_revision: 'En revisión',
      confirmado: 'Confirmado',
      rechazado: 'Rechazado',
    };

    return estados[estado];
  }

  cambiarSeccion(valor: string | number | undefined): void {
    if (this.enviando()) return;

    this.cancelarTransferencia();

    this.seccion.set(valor === 'pedidos' ? 'pedidos' : 'reserva');
  }

  cancelarTransferencia(): void {
    this.archivo.set(null);
    this.errorComprobante.set('');
    this.mostrarTransferencia.set(false);
  }

  async quitarProducto(clave: string): Promise<void> {
    if (this.enviando() || !this.perfilService.esUsuario()) {
      return;
    }

    const linea = this.tienda.lineas().find((item) => item.clave === clave);

    if (!linea) return;

    const alert = await this.alertController.create({
      header: 'Quitar producto',
      message: `¿Deseas quitar ${linea.producto.nombre} (${linea.color}, talla ${linea.talla}) de tu reserva?`,
      cssClass: 'tamsa-alert',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Quitar',
          role: 'destructive',
          handler: () => {
            if (this.enviando()) return;

            const resultado = this.tienda.quitar(clave);

            if (resultado.exitoso) {
              this.cancelarTransferencia();
            }
          },
        },
      ],
    });

    await alert.present();
  }

  cambiarCantidad(clave: string, delta: number): void {
    if (this.enviando()) return;

    const resultado = this.tienda.cambiarCantidad(clave, delta);

    if (resultado.exitoso) {
      this.cancelarTransferencia();
    }
  }
}
