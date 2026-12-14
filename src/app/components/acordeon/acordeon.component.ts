import { Component, input } from '@angular/core';
import { IonAccordion, IonAccordionGroup, IonItem } from '@ionic/angular';

@Component({
  selector: 'app-acordeon',
  templateUrl: './acordeon.component.html',
  styleUrls: ['./acordeon.component.scss'],
  imports: [IonAccordion, IonAccordionGroup, IonItem],
})
export class AcordeonComponent {
  readonly identificador = input.required<string>();
}
