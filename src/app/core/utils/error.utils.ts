import { HttpErrorResponse } from '@angular/common/http';

export function getErrorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    const apiMessage = error.error?.message;
    return typeof apiMessage === 'string' ? apiMessage : error.message;
  }

  return error instanceof Error ? error.message : 'An unexpected error occurred.';
}
