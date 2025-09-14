import { Component } from '@angular/core';
import { EncabezasoComponentComponent } from "./encabezaso-component/encabezaso-component.component";
import { EstadoServidorComponent } from "./dashboard/estado-servidor/estado-servidor.component";
import { TraficoComponent } from "./dashboard/trafico/trafico.component";
import { RegistrosComponent } from "./dashboard/registros/registros.component";
import { DashboardElementoComponent } from "./dashboard/dashboard-elemento/dashboard-elemento.component";

@Component({
  selector: 'app-raiz',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [EncabezasoComponentComponent, EstadoServidorComponent, TraficoComponent, RegistrosComponent, DashboardElementoComponent],
})
export class AppComponent {

}
