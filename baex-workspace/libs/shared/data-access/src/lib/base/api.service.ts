import { inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export abstract class ApiService {
    protected http = inject(HttpClient);

    // Bạn có thể lấy baseUrl từ environment
    protected abstract readonly baseUrl: string;

    protected get<T>(path: string, params: HttpParams = new HttpParams(), baseUrl: string = this.baseUrl): Observable<T> {
        const url = this.createUrl(baseUrl, path);
        return this.http.get<T>(url, { params, withCredentials: true });
    }

    protected post<T>(path: string, body: object = {}, baseUrl: string = this.baseUrl): Observable<T> {
        const url = this.createUrl(baseUrl, path);
        return this.http.post<T>(url, body, { withCredentials: true });
    }

    protected put<T>(path: string, body: object = {}, baseUrl: string = this.baseUrl): Observable<T> {
        const url = this.createUrl(baseUrl, path);
        return this.http.put<T>(url, body, { withCredentials: true });
    }

    protected delete<T>(path: string, baseUrl: string = this.baseUrl): Observable<T> {
        const url = this.createUrl(baseUrl, path);
        return this.http.delete<T>(url, { withCredentials: true });
    }

    private createUrl(baseUrl: string, path: string): string {
        return `${baseUrl}/${path}`.replace(/([^:]\/)\/+/g, "$1");
    }
}
