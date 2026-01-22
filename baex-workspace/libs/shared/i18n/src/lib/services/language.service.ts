// libs/shared/i18n/src/lib/services/language.service.ts
import { inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LanguageService {
    private translate = inject(TranslateService);
    currentLang = signal(localStorage.getItem('lang') || 'vi');

    constructor() {
        // Constructor hiện tại trống để ngăn chặn sự phụ thuộc vòng
    }

    /**
     * Khởi tạo dịch vụ ngôn ngữ.
     * Đặt ngôn ngữ mặc định và tải tệp dịch cho ngôn ngữ hiện tại.
     * Điều này nên được gọi trong quá trình khởi tạo ứng dụng (ví dụ: sử dụng APP_INITIALIZER).
     */
    init(): Observable<any> {
        const lang = this.currentLang();
        this.translate.setDefaultLang(lang);
        return this.translate.use(lang);
    }

    changeLang(lang: 'vi' | 'en') {
        this.translate.use(lang);
        this.currentLang.set(lang);
        localStorage.setItem('lang', lang);
    }
}
