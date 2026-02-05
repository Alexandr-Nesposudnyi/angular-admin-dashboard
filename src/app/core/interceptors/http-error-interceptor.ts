import { inject } from '@angular/core';
import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

import { NotificationsService } from '../../shared/services/notifications';

export const httpErrorInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) => {
  const notifications = inject(NotificationsService);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        const message =
          error.status === 0
            ? 'Network error. Please check the API server.'
            : `Request failed (${error.status}).`;

        notifications.error(message);
      } else {
        notifications.error('Unexpected error occurred.');
      }

      return throwError(() => error);
    })
  );
};