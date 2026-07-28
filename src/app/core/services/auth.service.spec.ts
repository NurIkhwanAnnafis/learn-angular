import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('starts logged out', () => {
    expect(service.isLoggedIn()).toBe(false);
    expect(service.greeting()).toBe('Not signed in');
  });

  it('updates signals on login', () => {
    service.login('alice');

    expect(service.isLoggedIn()).toBe(true);
    expect(service.username()).toBe('alice');
    expect(service.greeting()).toBe('Signed in as alice');
  });

  it('clears state on logout', () => {
    service.login('alice');
    service.logout();

    expect(service.isLoggedIn()).toBe(false);
    expect(service.username()).toBeNull();
  });
});
