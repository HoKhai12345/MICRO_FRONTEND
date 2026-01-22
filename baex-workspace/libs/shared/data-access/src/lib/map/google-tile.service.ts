import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GoogleTileService {
  private http = inject(HttpClient);
  private apiKey = 'AIzaSyAvzxEtqi9VLc7z-l-8D5fdC4NQv7gGJME';

  getGoogleTileSession(): Observable<any> {
    const url = `/google-tiles/v1/createSession?key=${this.apiKey}`;
    const body = {
      mapType: 'satellite',
      language: 'vi-VN',
      region: 'VN',
    };
    return this.http.post(url, body);
  }
}
