import { InjectionToken } from '@angular/core';

/**
 * Expert pattern: InjectionToken + a typed config object.
 * Lets you swap implementations per environment (test/staging/prod)
 * via `providers: [{ provide: APP_CONFIG, useValue: { ... } }]`
 * without touching any component that injects it.
 */
export interface AppConfig {
  apiBaseUrl: string;
  appName: string;
  enableLogging: boolean;
}

export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');

export const defaultAppConfig: AppConfig = {
  apiBaseUrl: 'https://jsonplaceholder.typicode.com',
  appName: 'Learn Angular',
  enableLogging: true,
};
