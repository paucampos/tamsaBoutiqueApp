import { Pipe, PipeTransform, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Pipe({
  name: 'safeResourceUrl',
  standalone: true,
})
export class SafeResourceUrlPipe implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);

  transform(url: string): SafeResourceUrl {
    // Solo se admiten URLs Blob generadas por la aplicación
    if (!url.startsWith('blob:')) {
      throw new Error('URL de comprobante no válida.');
    }

    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
