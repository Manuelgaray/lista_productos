# Gestion de Salas de Reunion (Angular MVC)

Aplicacion SPA en Angular que aplica el patron MVC para gestionar salas de reunion y reservas en memoria.

## Reglas de negocio implementadas

- La capacidad de una sala debe ser mayor a 0.
- Una sala en mantenimiento siempre queda como no disponible.
- La hora de inicio de una reserva debe ser menor que la hora de fin.
- Las reservas solo se permiten en horario laboral: 08:00 a 18:00.
- No se permite reservar salas no disponibles.
- No se permiten reservas solapadas para la misma sala y fecha.

## Estructura MVC usada

- **Modelo**: `src/app/models/sala.model.ts`, `src/app/models/reserva.model.ts`
- **Controlador/Servicio**: `src/services/reserva.service.ts`
- **Vista + Interaccion**: `src/app/app.html`, `src/app/app.ts`

---

## Proyecto Angular (base)

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
