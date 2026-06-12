# My NestJS Template

## Set up

- Create and edit `.env` file base on `.env.example`
- Run `npm install` to install dependencies
- Run `npm run db:generate` and `npm run db:migrate` to generate and run database migration
- Run `npm run start:dev` to start in watch mode

## Project structure

### Overview

- `@db`: located at `src/db`, contains entities and other files relating to database.
- `@modules`: located at `src/modules`, contains modules that prepresents the features of the project.
- `@utils`: located at `src/utils`, contains utilities.
- `@errors`: located at `src/errors`, contains error definitions.
- `@providers`: located at `src/providers`, contains 3rd party services like AWS, Google, etc.

### `@db`

Inside `@db` module, we have the following files:

- `datasource.ts`: creates the Drizzle client and PostgreSQL connection pool.
- `database.module.ts`: NestJS module that exports the Drizzle database provider.

Guide for creating schema (example: `Sample` schema):

1. Create your `sample.schema.ts` file inside the `schema` folder:

```ts
export const sampleTable = pgTable("sample", {
  // Your column definitions
})
```

2. Export schema in `index.ts`:

```ts
export * from './sample.schema'
```

3. Re-run migration to apply change to database:

```shell
npm run db:generate
npm run db:migrate
```

### `@modules`

The `@modules` module is the root folder of all the main feature modules in our project. Example for creating a new feature module (`Sample` module):

1. Create a module folder name `sample`

```
@modules
  | sample
    | Your files here...
```

2. Create module file and service file: `sample.module.ts`, `sample.service.ts`

```ts
// sample.service.ts
@Injectable()
export class SampleService {
  // your code...
}
```

```ts
// sample.module.ts
@Module({
  providers: [SampleService],
})
export class SampleModule {}
```

3. Export them in `index.ts` file:

```ts
export * from './sample.module'
export * from './sample.service'
```

4. Other folders and files convention:
   - `dto`: contains request/response DTOs
   - `errors`: contains module error
   - Other related files like `pipe`, `filter`, `guard`, etc.

### `@utils`

`@utils` module provides utilities to out project. These are some important files:

- `env.ts`: provides `Env` constants, edit this file whenever an environment variable change.
- `validation.pipe.ts`: provides global data transform & validation.
- `iaa-exception.filter.ts`: provides global error catching and filtering.
- `api-response.dto.ts`: provides a standardizing response DTO for app. Usage example:

```ts
@Get()
getSomething() {
  return new ApiResponseDto(something, pagination, mesasge);
}
```

### `@errors`

`@errors` module provides top-level error definition. Every error should inherit `ApiError`, which is located at `api-error.ts`. Usage example:

```ts
// sample.error.ts
export class SampleError extends ApiError<DataType> {
  constructor(data: DataType) {
    super({
      code: 'sample_err',
      message: 'Sample Error!',
      detail: data,
    })
  }
}
```

You can provide module scope error by creating an `errors` folder at your module and provide error definitions inside that folder.

```
@modules
  | sample
    | errors
      | your-error-name.error.ts
      | index.ts
    | sample.module.ts
    | ...
```

When throwing error, it is catched by the exception filter.

### `@providers`

`@providers` module adds a buffer layer to 3rd party services which enable us to customize their SDKs or APIs for easy usage. The structure of our provider is almost the same as the `@modules` module, except we will have a provider module and provider's service modules inside of it.

```
@providers
  | aws
    | modules
      | s3
        | s3.module.ts
        | s3.service.ts
        | index.ts
    | aws.module.ts
    | aws.service.ts
    | index.ts
```
