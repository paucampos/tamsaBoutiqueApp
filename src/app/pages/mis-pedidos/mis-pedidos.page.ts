import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonButton, IonSegment, IonSegmentButton, IonLabel } from '@ionic/angular';
import { clp, foto, TiendaDemo } from '../../utils/tienda-demo';
import { HeaderComponent } from '../../components/header/header.component';
import { EstadoPedido } from '../../interfaces/reserva.interface';

@Component({
  selector: 'app-mis-pedidos',
  templateUrl: './mis-pedidos.page.html',
  imports: [HeaderComponent, RouterLink, IonContent, IonButton, IonSegment, IonSegmentButton, IonLabel],
})
export class MisPedidosPage {
  private readonly router = inject(Router);
  readonly tienda = inject(TiendaDemo);
  readonly seccion = signal<'reserva' | 'pedidos'>('reserva');
  readonly mostrarTransferencia = signal(false);
  readonly archivo = signal('');
  readonly clp = clp;
  readonly foto = foto;

  seleccionarArchivo(evento: Event) {
    const input = evento.target as HTMLInputElement;
    this.archivo.set(input.files?.[0]?.name ?? '');
  }

  enviarComprobante(): void {
    if (!this.archivo() || !this.tienda.lineas().length) {
      return;
    }

    const pedido = this.tienda.crearPedido(this.archivo());

    if (!pedido) return;

    this.cancelarTransferencia();
    this.seccion.set('pedidos');

    void this.router.navigate(['/confirmacion'], {
      queryParams: {
        id: pedido.id,
      },
    });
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
    this.cancelarTransferencia();

    this.seccion.set(valor === 'pedidos' ? 'pedidos' : 'reserva');
  }

  cancelarTransferencia(): void {
    this.archivo.set('');
    this.mostrarTransferencia.set(false);
  }

  quitarProducto(clave: string): void {
    const resultado = this.tienda.quitar(clave);

    if (resultado.exitoso) {
      this.cancelarTransferencia();
    }
  }

  cambiarCantidad(clave: string, delta: number): void {
    const resultado = this.tienda.cambiarCantidad(clave, delta);

    if (resultado.exitoso) {
      this.cancelarTransferencia();
    }
  }
}
