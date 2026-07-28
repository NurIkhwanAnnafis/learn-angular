import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { usernameTakenValidator } from './username-taken.validator';

/**
 * INTERMEDIATE demo: Reactive Forms.
 *  - FormBuilder.group with built-in validators (required, email, minLength)
 *  - a custom validator (usernameTakenValidator)
 *  - reading validation state in the template via controls.<name>.errors
 */
@Component({
  selector: 'app-profile-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './profile-form.component.html',
  styleUrl: './profile-form.component.scss',
})
export class ProfileFormComponent {
  protected readonly submitted = signal(false);

  private readonly fb = new FormBuilder();

  protected readonly form = this.fb.group({
    username: [
      '',
      [Validators.required, Validators.minLength(3)],
      // async validators would go here as a third array
    ],
    email: ['', [Validators.required, Validators.email]],
    bio: ['', [Validators.maxLength(140)]],
  });

  constructor() {
    this.form.controls.username.addValidators(
      usernameTakenValidator(['admin', 'root', 'test'])
    );
  }

  submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log('Submitted profile:', this.form.getRawValue());
  }
}
