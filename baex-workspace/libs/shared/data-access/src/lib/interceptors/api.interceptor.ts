import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LanguageService } from '@baexpress/i18n';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {

  const langService = inject(LanguageService);

  // Clone request để thêm headers
  const authReq = req.clone({
    setHeaders: {
      'Accept-Language': langService.currentLang(),
      'Content-Type': 'application/json'
    }
  });

  return next(authReq);
};
