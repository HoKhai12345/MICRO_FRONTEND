// libs/shared/i18n/src/lib/loaders/unified-loader.ts
import { TranslateLoader } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

export class UnifiedTranslateLoader implements TranslateLoader {
  constructor(private http: HttpClient, private prefix: string) {}
  getTranslation(lang: string): Observable<any> {
    // Luôn trỏ về URL của Shell (localhost:4200 hoặc domain chính)
    // Trong production, prefix sẽ là đường dẫn tuyệt đối của CDN hoặc Host
    return this.http.get(`${this.prefix}/assets/i18n/${lang}.json`).pipe(
      catchError((err) => {
        console.error(
          `Lỗi khi tải bản dịch cho ngôn ngữ '${lang}' từ ${this.prefix}`,
          err
        );
        return of({});
      })
    );
  }
}
