# Learn Angular

A hands-on Angular 19 workspace (standalone components, no NgModules) built as a
learning path from **basic → intermediate → advanced → expert**. Every nav
item in the running app is a self-contained example of one concept, with
comments in the code explaining *why*, not just *what*.

## Run it

```bash
npm install   # already done if you just generated this project
ng serve      # http://localhost:4200
ng test       # unit tests (Karma + ChromeHeadless)
ng build      # production build, verifies everything compiles
```

## Project layout

```
src/app/
  core/            singletons: DI tokens, guards, interceptors, auth service
  shared/          reusable, presentational building blocks (pipe, directive, card)
  features/        one folder per routed example (see table below)
  app.routes.ts     every route is lazy-loaded via loadComponent()
  app.config.ts     app-wide providers (router, HttpClient + interceptor, DI token)
  app.component.*   the shell: sidebar nav + <router-outlet>
```

## Learning path

| Level | Route | File(s) | Concepts |
|---|---|---|---|
| Basic | `/home` | `features/home` | interpolation `{{ }}`, property/event binding, class/style binding, the new `@if`/`@for` control-flow syntax |
| Basic → Intermediate | `/todo` | `features/todo` | `signal()`, `computed()`, two-way binding with `[(ngModel)]`, using a custom pipe + directive |
| Intermediate | `/users` | `features/users` | `HttpClient`, a functional **resolver** (data ready before the route renders), manual loading/error state, `finalize` |
| Intermediate | `/profile-form` | `features/reactive-form` | Reactive Forms, built-in validators, a custom `ValidatorFn` factory |
| Advanced | `/counter-store` | `features/store-demo` | hand-rolled **signal store** pattern (private writable signal, public readonly view, `effect()` for persistence) |
| Advanced | `/search` | `features/search` | RxJS pipeline: `debounceTime` → `distinctUntilChanged` → `switchMap`, bridged to a signal with `toSignal()` |
| Advanced | `/defer-demo` | `features/defer-demo` | `@defer` / `@placeholder` / `@loading` / `@error` deferred (lazy-in-template) loading |
| Expert | `/auth/login`, `/auth/protected` | `features/auth-demo`, `core/guards` | functional `CanActivateFn` guard, functional `HttpInterceptorFn`, `InjectionToken` + `provide` pattern (`core/tokens`) |

Read them roughly in table order — later examples reuse concepts (signals,
standalone imports, `inject()`) introduced earlier.

## Patterns & tools used throughout

- **Standalone components everywhere** — no `NgModule`. Each component lists
  its own `imports: [...]`, which is also what makes per-route code-splitting
  (`loadComponent`) trivial.
- **Signals as the default state primitive** — `signal()`/`computed()`/`effect()`
  instead of manually managed `BehaviorSubject`s, with RxJS reserved for what
  it's actually good at: async event streams (HTTP, user input timing).
- **`inject()` over constructor injection** in functional guards/interceptors/
  resolvers, since those aren't classes.
- **Functional router hooks** (`CanActivateFn`, `ResolveFn`) and functional
  **HTTP interceptors** (`HttpInterceptorFn`) — the class-based versions
  (`CanActivate`, `Resolve<T>`, `HttpInterceptor`) still work but are legacy.
- **`InjectionToken` + `provide` pattern** (`core/tokens/app-config.token.ts`)
  for swappable, environment-specific config instead of hardcoded values.
- **OnPush change detection** on every component — safe because state is
  either a signal (auto-tracked) or an `@Input`, never mutated in place.
- **Smart/dumb split**: `features/*` components own state and logic;
  `shared/components/card` is purely presentational and only takes inputs +
  projects content (`<ng-content>`).
- **`toSignal()`** to consume an RxJS pipeline from a signal-based template
  without `| async`.

## Where to go next (beyond this repo)

- **NgRx** or **NgRx SignalStore** once app state outgrows a single service —
  the `CounterStoreService` here is the pattern those libraries formalize.
- **Angular SSR / hydration** (`ng add @angular/ssr`) for server rendering.
- **Standalone APIs for testing** — `TestBed.configureTestingModule({ imports: [MyStandaloneComponent] })`,
  as used in `app.component.spec.ts`, `todo.component.spec.ts`, `auth.service.spec.ts`.
- **`provideExperimentalZonelessChangeDetection()`** if you want to explore
  Angular without Zone.js entirely (signals make this increasingly viable).

## Angular CLI reference

```bash
ng generate component features/my-feature   # scaffold a new component
ng generate --help                           # full schematics list
```

Full CLI docs: https://angular.dev/tools/cli
