import { Component } from '@angular/core';
import { BotonComponent } from "../../../compartida/boton/boton.component";
import { ControlComponent } from "../../../compartida/control/control.component";

@Component({
  selector: 'app-nuveo-registro',
  standalone: true,
  imports: [BotonComponent, ControlComponent],
  templateUrl: './nuveo-registro.component.html',
  styleUrl: './nuveo-registro.component.css'
})
export class NuveoRegistroComponent {

}
