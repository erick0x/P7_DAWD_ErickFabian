import { Component } from '@angular/core';
import { FormularioComponent } from './components/formulario/formulario.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormularioComponent],
  template: `<app-formulario></app-formulario>`
})
export class AppComponent {}