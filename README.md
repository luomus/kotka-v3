# KotkaV3

This is the new Angular and Nestjs-based version of Kotka CMS.

Start the development server with docker-compose using `docker compose up` in the root of the project.

## Testing

### Unit tests
```
npm run test:all // test all
npm run test kotka-api // test single project
```

### End-to-end tests

Before running the tests, you should put CYPRESS_TEST_EMAIL and CYPRESS_TEST_PASSWORD to the .env file or .env.e2e file if you are running the tests with docker. There are two ways to run e2e tests:

1. While the application is running, run
   ```
   npm run e2e
   ```
   or
   ```
   npm run e2e:watch
   ```

3. Run the tests with docker-compose:
    ```
    docker compose -f ./docker-compose.e2e.yml --env-file .env.e2e up 
    ```

### Updating dependencies

Nx can update many of the dependencies. Please refer to the nx docs for more detailed instructions.

```
npx nx migrate latest
npm install
npx nx migrate --run-migrations
```

## Useful commands
```
npx nx g lib --directory <folder> --name <lib name> // create lib
npx nx g rm <lib name> // remove lib
npx nx g mv --projectName <lib name> --newProjectName <new name> --destination <folder> --importPath <ts import path> // move or rename lib
```
### Examples

Generate angular library
```
npx nx g @nx/angular:library --directory libs/kotka-ui/label-designer --name ui-label-designer --prefix kui --importPath @kotka/ui/label-designer
```

## Developing label-designer with Kotka

The label-designer library is developed in the [laji repository](https://github.com/luomus/laji). You can link its local build into Kotka following these steps:

1. Install the dependencies in both repositories.
2. In the laji repository, build the library in watch mode and leave it running:
   ```sh
   npm run build:label-designer:watch
   ```
3. In this repository, link the local build of the library:
   ```sh
   npm link --no-save /path/to/laji/dist/label-designer
   ```
4. Start Kotka in local development mode (only the frontend runs locally, backend services will be started with docker compose):
   ```sh
   npm run start:local
   ```
