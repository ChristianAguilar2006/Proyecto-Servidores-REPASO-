import { Component, input, Input } from '@angular/core';

@Component({
  selector: 'app-dashboard-elemento',
  standalone: true,
  imports: [],
  templateUrl: './dashboard-elemento.component.html',
  styleUrl: './dashboard-elemento.component.css',
  
})
export class DashboardElementoComponent {

  imagen=input.required<{src: string, alt: string}>();
  titulo=input.required<(string)>();

}
