import { Component, computed, inject } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { homeOutline, searchOutline, bagHandleOutline, personOutline, clipboardOutline } from 'ionicons/icons';
import { PerfilService } from '../services/perfil.service';

@Component({
  selector: 'app-tabs',
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel],
  template: `
    <ion-tabs>
      <ion-tab-bar slot="bottom">
        @for (item of tabs(); track item.tab) {
          <ion-tab-button [tab]="item.tab" [href]="'/' + item.tab">
            <ion-icon [name]="item.icon" aria-hidden="true" />
            <ion-label>{{ item.label }}</ion-label>
          </ion-tab-button>
        }
      </ion-tab-bar>
    </ion-tabs>
  `,
})
export class TabsPage {
  private readonly perfilService = inject(PerfilService);
  readonly tabs = computed(() => [
    { tab: 'inicio', label: 'Inicio', icon: 'home-outline' },
    { tab: 'catalogo', label: 'Catálogo', icon: 'search-outline' },
    this.perfilService.esAdmin()
    ? {
        tab: 'administracion',
        label: 'Pedidos',
        icon: 'clipboard-outline',
      }
    : {
        tab: 'mis-pedidos',
        label: 'Mis pedidos',
        icon: 'bag-handle-outline',
      },
    { tab: 'perfil', label: 'Perfil', icon: 'person-outline' },
  ]);

  constructor() {
    addIcons({
      homeOutline,
      searchOutline,
      bagHandleOutline,
      personOutline,
      clipboardOutline,
    });
  }
}
