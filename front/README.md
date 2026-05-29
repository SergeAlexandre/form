# Angular Dynamic Forms

This frontend is an Angular application that renders release forms from YAML schemas.

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Structure

- `src/app/app.component.*` contains the launcher and YAML schemas.
- `src/app/dynamic-form` owns form state and required-field validation.
- `src/app/dynamic-form-field` renders fields recursively, including nested objects and CEL conditions.
- `src/app/misc.ts` contains nested value helpers and default data creation.

The app supports `string`, `boolean`, `integer`, `number`, and nested `object` fields.
