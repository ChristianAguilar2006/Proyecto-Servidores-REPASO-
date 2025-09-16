import { Component } from '@angular/core';
import { BotonComponent } from "../compartida/boton/boton.component";

@Component({
  selector: 'app-encabezaso-component',
  standalone: true,
  imports: [BotonComponent],
  templateUrl: './encabezaso-component.component.html',
  styleUrl: './encabezaso-component.component.css'
})
export class EncabezasoComponentComponent {

}
