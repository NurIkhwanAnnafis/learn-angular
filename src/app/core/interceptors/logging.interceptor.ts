import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { APP_CONFIG } from '../tokens/app-config.token';

/**
 * Functional interceptor (Angular 15+). Replaces the old class-based
 * `HttpInterceptor` — registered via `provideHttpClient(withInterceptors([...]))`.
 * Logs outgoing requests and how long they took, gated by AppConfig.
 */
export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const config = inject(APP_CONFIG);
  const start = performance.now();

  if (config.enableLogging) {
    console.log(`[HTTP] → ${req.method} ${req.url}`);
  }

  return next(req).pipe(
    tap({
      next: () => {
        if (config.enableLogging) {
          const ms = Math.round(performance.now() - start);
          console.log(`[HTTP] ← ${req.method} ${req.url} (${ms}ms)`);
        }
      },
      error: (err) => {
        if (config.enableLogging) {
          console.error(`[HTTP] ✖ ${req.method} ${req.url}`, err);
        }
      },
    })
  );
};
