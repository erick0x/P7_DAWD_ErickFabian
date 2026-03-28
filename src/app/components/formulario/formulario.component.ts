import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PaisesService } from '../../services/paises.service';
import { OrganizacionService } from '../../services/organizacion.service';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.component.html'
})
export class FormularioComponent implements OnInit {

  form: FormGroup;
  paises: any[] = [];
  loading = false;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private paisService: PaisesService,
    private orgService: OrganizacionService
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      siglas: ['', Validators.required],
      pais: ['', Validators.required],
      capital: [''],
      bandera: [''],
      moneda: ['']
    });
  }

  ngOnInit() {
    this.paisService.getPaises().subscribe(data => {
      this.paises = data;
    });
  }

  seleccionarPais(nombre: string) {
    if (!nombre) {
      this.form.patchValue({ capital: '', bandera: '', moneda: '' });
      return;
    }

    this.loading = true;
    this.paisService.getPais(nombre).subscribe({
      next: (data: any) => {
        const pais = data[0];
        const moneda = pais.currencies
          ? Object.entries(pais.currencies)
              .map(([code, monedaObj]: any) => `${code} - ${monedaObj.name}`)
              .join(', ')
          : '';

        this.form.patchValue({
          capital: pais.capital ? pais.capital[0] : '',
          bandera: pais.flags?.png || '',
          moneda
        });
      },
      error: () => {
        this.form.patchValue({ capital: '', bandera: '', moneda: '' });
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  guardar() {
    if (this.form.invalid) {
      alert('Complete los campos requeridos: nombre, siglas y país.');
      return;
    }

    this.submitting = true;
    this.orgService.guardar(this.form.value).subscribe({
      next: res => {
        alert('Guardado correctamente');
        console.log(res);
        this.form.reset();
      },
      error: err => {
        alert('Error al guardar. Revise la API en Python.');
        console.error(err);
      },
      complete: () => {
        this.submitting = false;
      }
    });
  }
}