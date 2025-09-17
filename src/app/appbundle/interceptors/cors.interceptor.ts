import { HttpInterceptorFn } from '@angular/common/http';

export const corsInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.method === 'OPTIONS') {
    return next(req);
  }

  if (req.url.includes('localhost:9091')) {
    const corsReq = req.clone({
      setHeaders: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
    return next(corsReq);
  }

  return next(req);
}; 