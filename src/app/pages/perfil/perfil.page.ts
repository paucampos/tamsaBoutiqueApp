import { Component, inject } from '@angular/core';
import { IonContent, IonIcon, IonSelect, IonSelectOption, IonTitle } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { IonButton } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  personOutline,
  shieldCheckmarkOutline,
  mailOutline,
  callOutline,
  informationCircleOutline,
} from 'ionicons/icons';

import { HeaderComponent } from '../../components/header/header.component';
import { PerfilService } from '../../services/perfil.service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [IonTitle, HeaderComponent, IonButton, IonContent, IonIcon, IonSelect, IonSelectOption, RouterLink],
})
export class PerfilPage {
  readonly perfilService = inject(PerfilService);

  constructor() {
    addIcons({
      personOutline,
      shieldCheckmarkOutline,
      mailOutline,
      callOutline,
      informationCircleOutline,
    });
  }

  cambiarPerfil(valor: unknown): void {
    if (valor === 'user' || valor === 'admin') {
      this.perfilService.cambiarPerfil(valor);
    }
  }
}
