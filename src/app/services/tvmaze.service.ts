import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TvmazeService {

  private baseUrl = 'https://api.tvmaze.com';

  constructor(private http: HttpClient) {}

  getShow(): Observable<any> {
    return this.http.get(`${this.baseUrl}/shows/40540`);
  }

  getSeasons(): Observable<any> {
    return this.http.get(`${this.baseUrl}/shows/40540/seasons`);
  }
  getEpisodes(): Observable<any> {
    return this.http.get(`${this.baseUrl}/shows/40540/episodes`);
  }

  getCrew(): Observable<any> {
    return this.http.get(`${this.baseUrl}/shows/40540/crew`);
  }
}
