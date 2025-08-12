
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ResultadoBusqueda } from '../models/resultado.interface';

@Injectable({
  providedIn: 'root'
})
export class ReservaService {
  private apiUrl = 'http://localhost:8000/api/disponibilidad';

  constructor(private http: HttpClient) {}

  buscarDisponibilidad(
    ciudad: string,
    fecha_inicio: string,
    fecha_fin: string,
    personas: number,
    tipo_habitacion: string | null
  ): Observable<ResultadoBusqueda[]> {
    const body = {
      ciudad,
      fecha_inicio,
      fecha_fin,
      personas,
      tipo_habitacion: tipo_habitacion || null
    };
    return this.http.post<ResultadoBusqueda[]>(this.apiUrl, body);
  }
}
