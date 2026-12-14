import { AfterViewInit, Component, ElementRef, OnDestroy, input, signal, viewChild } from '@angular/core';
import { IonButton } from '@ionic/angular';
import { getDocument, GlobalWorkerOptions, PDFDocumentProxy, PDFDocumentLoadingTask, RenderTask } from 'pdfjs-dist';

@Component({
  selector: 'app-visor-pdf',
  templateUrl: './visor-pdf.component.html',
  styleUrls: ['./visor-pdf.component.scss'],
  imports: [IonButton],
})
export class VisorPdfComponent implements AfterViewInit, OnDestroy {
  readonly url = input.required<string>();

  readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  readonly cargando = signal(true);
  readonly error = signal('');
  readonly paginaActual = signal(1);
  readonly totalPaginas = signal(0);

  private documento?: PDFDocumentProxy;
  private tareaCarga?: PDFDocumentLoadingTask;
  private tareaRender?: RenderTask;
  private destruido = false;

  async ngAfterViewInit(): Promise<void> {
    GlobalWorkerOptions.workerSrc = new URL('assets/pdfjs/pdf.worker.min.mjs', document.baseURI).href;

    try {
      this.tareaCarga = getDocument({ url: this.url() });

      this.documento = await this.tareaCarga.promise;

      if (this.destruido) return;

      this.totalPaginas.set(this.documento.numPages);

      await this.renderizarPagina(1);
    } catch (error) {
      if (this.destruido) return;

      console.error('Error al cargar PDF:', error);

      this.error.set('No fue posible visualizar el documento PDF.');

      this.cargando.set(false);
    }
  }

  private async renderizarPagina(numero: number): Promise<void> {
    if (!this.documento || this.destruido) return;

    this.cargando.set(true);
    this.error.set('');

    try {
      const pagina = await this.documento.getPage(numero);

      if (this.destruido) return;

      const canvas = this.canvas().nativeElement;

      const viewport = pagina.getViewport({
        scale: 1.5,
      });

      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);

      this.tareaRender = pagina.render({
        canvas,
        viewport,
      });

      await this.tareaRender.promise;

      if (!this.destruido) {
        this.paginaActual.set(numero);
      }
    } catch (error) {
      if (this.destruido) return;

      console.error('Error al renderizar página:', error);

      this.error.set('No fue posible visualizar esta página.');
    } finally {
      if (!this.destruido) {
        this.cargando.set(false);
      }
    }
  }

  async paginaAnterior(): Promise<void> {
    if (this.cargando() || this.paginaActual() <= 1) {
      return;
    }

    await this.renderizarPagina(this.paginaActual() - 1);
  }

  async paginaSiguiente(): Promise<void> {
    if (this.cargando() || this.paginaActual() >= this.totalPaginas()) {
      return;
    }

    await this.renderizarPagina(this.paginaActual() + 1);
  }

  ngOnDestroy(): void {
    this.destruido = true;

    this.tareaRender?.cancel();

    void this.tareaCarga?.destroy().catch((error) => {
      console.warn('Error al liberar PDF:', error);
    });
  }
}
