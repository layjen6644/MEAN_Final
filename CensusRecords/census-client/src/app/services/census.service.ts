import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Census } from '../models/census';

@Injectable({
  providedIn: 'root'
})
export class CensusService {
  private apiUrl = 'http://localhost:8000/api/census';
  constructor(private http: HttpClient) { }

  getCensus(): Observable<Census[]> {
    return this.http.get<Census[]>(this.apiUrl);
  }

  getCensusById(id: string): Observable<Census> {
    return this.http.get<Census>(`${this.apiUrl}/${id}`);
  }

  addCensus(census: Census): Observable<Census> {
    return this.http.post<Census>(this.apiUrl, census);
  }

  updateCensus(id: string, census: Census): Observable<Census> {
    return this.http.put<Census>(`${this.apiUrl}/${id}`, census);
  }

  deleteCensus(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
