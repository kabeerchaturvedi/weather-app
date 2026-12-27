# WeatherApp

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 11.2.0.

## Setup

You need Node.js 14 (this Angular 11 project does not build on Node.js 22) and your own [weatherstack](https://weatherstack.com/dashboard) access key.

1. Install the dependencies and create your `.env` file:

   ```bash
   npm install
   cp .env.example .env
   ```

2. Put your key in `.env`:

   ```
   WEATHERSTACK_ACCESS_KEY=your_weatherstack_access_key_here
   ```

Angular does not read `.env` files, so `scripts/set-env.js` copies the key into `src/environments/api-keys.ts` before `npm start`, `npm run build`, `npm test` and `npm run e2e`. Use these commands instead of calling `ng` directly. Git ignores both files.

The key ends up in the built JavaScript, so anyone who opens a deployed copy can read it.

## Development server

Run `npm start` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `npm run build` to build the project. The build artifacts will be stored in the `dist/` directory. Use `npm run build -- --prod` for a production build.

## Running unit tests

Run `npm test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `npm run e2e` to execute the end-to-end tests via [Protractor](http://www.protractortest.org/).

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
