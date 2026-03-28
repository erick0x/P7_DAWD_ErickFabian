import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OrganizacionService {

  private apiUrl = 'http://localhost:5000/guardar';

  constructor(private http: HttpClient) {}

  guardar(data: any) {
    return this.http.post(this.apiUrl, data);
  }
}