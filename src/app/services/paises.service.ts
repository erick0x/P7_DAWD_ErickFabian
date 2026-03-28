import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaisesService {

  private apiUrl = 'https://restcountries.com/v3.1';

  constructor(private http: HttpClient) {}

  getPaises(): Observable<any> {
    return this.http.get(
      `${this.apiUrl}/all?fields=name,capital,flags,currencies`
    );
  }

  getPais(nombre: string): Observable<any> {
    const encoded = encodeURIComponent(nombre.trim());
    return this.http.get(
      `${this.apiUrl}/name/${encoded}?fullText=true&fields=name,capital,flags,currencies`
    );
  }
}
