import { Component } from '@angular/core';
import { NuveoRegistroComponent } from "./nuveo-registro/nuveo-registro.component";

@Component({
  selector: 'app-registros',
  standalone: true,
  imports: [NuveoRegistroComponent],
  templateUrl: './registros.component.html',
  styleUrl: './registros.component.css'
})
export class RegistrosComponent {

}
