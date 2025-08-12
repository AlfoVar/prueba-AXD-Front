import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TitleCasePipe, DecimalPipe} from '@angular/common';
import { ReservaService } from '../../services/reserva.service';
import { ResultadoBusqueda } from '../../models/resultado.interface';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [ReactiveFormsModule, NgClass, TitleCasePipe, DecimalPipe],
  templateUrl: './buscador.component.html',
  styleUrl: './buscador.component.css'
})
export class BuscadorComponent {
   private fb = inject(FormBuilder);
  private reservaService = inject(ReservaService);

  formulario: FormGroup;
  resultados: ResultadoBusqueda[] = [];
  ciudades = ['Barranquilla', 'Cali', 'Cartagena', 'Bogota'];
  tipos = ['', 'estándar', 'premium', 'VIP'];

  constructor() {
    this.formulario = this.fb.group({
      ciudad: ['Barranquilla', Validators.required],
      fecha_inicio: ['', Validators.required],
      fecha_fin: ['', Validators.required],
      personas: [1, [Validators.required, Validators.min(1), Validators.max(8)]],
      tipo_habitacion: ['']
    });
  }

  buscar() {
    if (this.formulario.invalid) {
      alert('Por favor completa todos los campos');
      return;
    }

    const { ciudad, fecha_inicio, fecha_fin, personas, tipo_habitacion } = this.formulario.value;

    if (fecha_inicio >= fecha_fin) {
      alert('La fecha de fin debe ser posterior a la de inicio');
      return;
    }

    this.reservaService.buscarDisponibilidad(
      ciudad,
      fecha_inicio,
      fecha_fin,
      personas,
      tipo_habitacion
    ).subscribe({
      next: (data) => {
        this.resultados = data;
        if (data.length === 0) {
          alert('No hay habitaciones disponibles para los criterios seleccionados.');
        }
      },
      error: (err) => {
        console.error('Error al conectar con el backend', err);
        const backendMsg = err?.error?.detail || err?.error?.message || err?.message || 'Error de conexión. Asegúrate de que FastAPI esté corriendo en http://localhost:8000';
        alert(backendMsg);
      }
    });
  }
}
