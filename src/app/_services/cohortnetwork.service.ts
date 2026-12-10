import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root',
})
export class CohortnetworkService {
  authToken: any;

  constructor(
    private http: HttpClient,
    private storageService: StorageService,
  ) {}

  private getAuthToken(): string {
    const user = this.storageService.getUser();
    if (typeof user === 'string' && user.trim() !== '') {
      return user.trim();
    }
    if (user && typeof user === 'object') {
      const token = user.token || user.accessToken || user.authToken || '';
      if (token) {
        return String(token).trim();
      }
    }
    const localToken = localStorage.getItem('authToken');
    if (localToken) {
      return localToken.trim();
    }
    return '';
  }

  getData(url: any) {
    return this.http.get<HttpResponse<any>>(url);
  }

  postWithAuth(url: any, param?: any): Observable<HttpResponse<any>> {
    const token = this.getAuthToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
    if (
      token === 'Token Expired' ||
      headers.get('Authorization') === 'Bearer Token Expired'
    ) {
      window.location.href = 'https://ums.lpu.in/lpuums/LoginNew.aspx';
    }
    return this.http.post<HttpResponse<any>>(url, param, { headers });
  }

  getRoadmap(url: string): Observable<HttpResponse<any>> {
    const token = this.getAuthToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
    if (
      token === 'Token Expired' ||
      headers.get('Authorization') === 'Bearer Token Expired'
    ) {
      window.location.href = 'https://ums.lpu.in/lpuums/LoginNew.aspx';
    }
    return this.http.get<HttpResponse<any>>(url, { headers });
  }

  getRoadmaps(url: string): Observable<HttpResponse<any>> {
    const token = this.getAuthToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.get(url, {
      headers,
      observe: 'response',
      responseType: 'text',
    });
  }

  getWithRefreshToken(url: string): Observable<HttpResponse<any>> {
    const authToken = this.storageService.getToken();
    const token =
      typeof authToken === 'string'
        ? authToken
        : authToken?.token || authToken || '';
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    if (headers.get('Authorization') === 'Bearer Token Expired') {
      window.location.href = 'https://ums.lpu.in/lpuums/LoginNew.aspx';
    }
    return this.http.get<HttpResponse<any>>(url, { headers });
  }

  postWitRefreshToken(url: any, param?: any): Observable<HttpResponse<any>> {
    const authToken = this.storageService.getToken();
    const token =
      typeof authToken === 'string'
        ? authToken
        : authToken?.token || authToken || '';
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
    if (headers.get('Authorization') === 'Bearer Token Expired') {
      window.location.href = 'https://ums.lpu.in/lpuums/LoginNew.aspx';
    }
    return this.http.post<HttpResponse<any>>(url, param, { headers });
  }

  postWithAuthAlumni(url: any, param?: any): Observable<HttpResponse<Blob>> {
    const token = this.getAuthToken();
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    if (
      token === 'Token Expired' ||
      headers.get('Authorization') === 'Bearer Token Expired'
    ) {
      window.location.href = 'https://ums.lpu.in/lpuums/LoginNew.aspx';
    }
    return this.http.post(url, param, {
      headers,
      observe: 'response',
      responseType: 'blob',
    });
  }

  postFormDataWithAuth(url: string, formData: FormData): Observable<any> {
    const token = this.getAuthToken();
    const headers = new HttpHeaders({
      Authorization: 'Bearer ' + token,
    });
    if (
      token === 'Token Expired' ||
      headers.get('Authorization') === 'Bearer Token Expired'
    ) {
      window.location.href = 'https://ums.lpu.in/lpuums/LoginNew.aspx';
    }
    return this.http.post(url, formData, { headers });
  }
}
