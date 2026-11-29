import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs';

export const SLOW_REQUEST_MS = 2000;

export const timingInterceptor: HttpInterceptorFn = (req, next) => {
  const start = performance.now();
  return next(req).pipe(
    finalize(() => {
      const ms = Math.round(performance.now() - start);
      console.log(`⏱ ${req.method} ${req.urlWithParams} — ${ms}ms`);
      if (ms > SLOW_REQUEST_MS) {
        console.warn(`⚠️ SLOW REQUEST ${req.method} ${req.urlWithParams} — ${ms}ms`);
      }
    }),
  );
};
