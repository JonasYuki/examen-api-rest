import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8000/api/';

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('access_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    });
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}token/`, credentials);
  }

  // --- GENERIC CRUD ---
  getAll(resource: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}${resource}/`, { headers: this.getAuthHeaders() });
  }

  create(resource: string, data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}${resource}/`, data, { headers: this.getAuthHeaders() });
  }

  delete(resource: string, id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${resource}/${id}/`, { headers: this.getAuthHeaders() });
  }

  patch(resource: string, id: number, data: any): Observable<any> {
    return this.http.patch(`${this.apiUrl}${resource}/${id}/`, data, { headers: this.getAuthHeaders() });
  }

  // Endpoint d'agrégation : Moyenne d'un étudiant
  getMoyenneEtudiant(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}etudiants/${id}/moyenne/`, { headers: this.getAuthHeaders() });
  }
}
