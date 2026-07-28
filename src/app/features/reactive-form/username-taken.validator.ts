import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Custom synchronous validator factory. Returns a ValidatorFn closure
 * so it can be parameterized (here: a list of names that are "taken").
 */
export function usernameTakenValidator(taken: readonly string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value ?? '').toLowerCase().trim();
    return taken.includes(value) ? { usernameTaken: true } : null;
  };
}
