import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonMenu,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  MenuController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { homeOutline, searchOutline, bagHandleOutline, personOutline, clipboardOutline } from 'ionicons/icons';
import { clp, foto, productos } from '../../utils/tienda-demo';
import { HeaderComponent } from '../../components/header/header.component';
import { PerfilService } from '../../services/perfil.service';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [
    CommonModule,
    HeaderComponent,
    IonButton,
    IonContent,
    IonHeader,
    IonItem,
    IonLabel,
    IonList,
    IonMenu,
    IonTitle,
    IonToolbar,
    IonIcon,
    RouterLink,
  ],
})
export class InicioPage {
  private readonly router = inject(Router);
  private readonly menuController = inject(MenuController);
  readonly perfilService = inject(PerfilService);

  readonly destacados = productos.slice(0, 2);
  readonly clp = clp;
  readonly foto = foto;

  constructor() {
    addIcons({
      homeOutline,
      searchOutline,
      bagHandleOutline,
      personOutline,
      clipboardOutline,
    });
  }

  async navegar(ruta: string): Promise<void> {
    await this.menuController.close('menu-principal'); // Cierra el menú antes de navegar
    await this.router.navigateByUrl(ruta);
  }
}
