# 0.4.8

- **[feat]** Honor `@skip` / `@include` directives on operation selections
  (fields, fragment spreads, and inline fragments). The `if` argument is
  resolved against the operation mock's variables, so conditional fields are
  driven by the variable value, e.g.
  `build.GetUser({ variables: { hideEmail: true } })`.
- **[bugfix]** `extend type`, `extend input`, `extend interface`, `extend enum`,
  and `extend union` definitions are now folded into their base types instead of
  being ignored (extensions previously dropped fields/values, and extended enums
  threw during field generation).
- **[bugfix]** Operations whose name collides with a schema type now resolve the
  operation instead of the type, which previously produced an empty result and
  leaked the type's fields onto the mock.

# 0.4.7

- **[bugfix]** Merge sub-selections when a fragment spread and a direct field
  selection share a response key, instead of overwriting.
- **[bugfix]** Inline fragments on a union/interface member no longer leak their
  fields onto sibling members.

# 0.4.6

- **[feat]** Added `graphql-data-generator/browser` entry point for browser
  environments, without Node/Deno filesystem dependencies.
- **[feat]** Added `loadDocument` option on `init` for providing operation
  documents from any source (bundled strings, network requests, in-memory maps).
- **[feat]** `init` now accepts a pre-parsed `DocumentNode` for the `schema`
  parameter in addition to strings.
- **[bugfix]** init types now reject unknown operations, unknown transform
  properties, and excess return properties.
- **[bugfix]** Replaced global mutable document cache with a per-`init` instance
  cache.
- **[bugfix]** Fixed missing parentheses in codegen for non-exhaustive union
  arrays.

# 0.4.5

- **[bugfix]** Fixed codegen crash with recursive/circular input types.

# 0.4.4

- **[bugfix]** Fixed `data: null` type and behavior in operation patches (now
  correctly excludes data from result instead of setting it to null).

# 0.4.3

- **[feat]** Allow setting `data: null` in operation patches for error
  responses.
- **[bugfix]** Fixed aliased fields within union type inline fragments not being
  tracked in codegen `Types` export.
- **[feat]** Union/interface type resolution now respects default patch on the
  union/interface type itself.
- **[bugfix]** Fixed duplicate fragment definitions when the same fragment is
  imported by multiple operation files.

# 0.4.2

- **[bugfix]** Fixed handling duplicate key selections raising exceptions.
- **[bugfix]** Fixed default values for nullable variables not being used.
- **[bugfix]** Fixed clearing child inputs with `clear`.
- **[bugfix]** Pinned to `@apollo/client@3`.

# 0.4.1

- **[feat]** `Types` and `types` now include fragments.
- **[bugfix]** Fixed resolving an initial value for unions.
- **[bugfix]** Fixed default being ignored for unions and interfaces.
- **[bugfix]** Fixed union field merging when using fragments.

# 0.4.0

- **[Breaking]** Generated `types` const is now a map from typename to maximal
  selection set.
- **[Breaking]** Replaced second `offset` parameter of `waitForMocks` with an
  object that accepts an `offset` property.
- **[Breaking]** Operations with `watch` are no longer duplicated with an
  `optional` operation.
- **[Breaking]** Passed links to `MockedProvider` are place between error link
  and mock link.
- **[Breaking]** Removed `formatCode`. Users can use their own formatter.
- **[Breaking]** Replaced `fail` calls with throws to append a suppressed error.
- **[feat]** Added `timeout` to `waitForMocks`.
- **[feat]** Add type generation support for union and interface types.
- **[feat]** Added `omitOperationSuffix` to `codegen`.
- **[bugfix]** Generated types handles fragments in unions.
- **[bugfix]** Fixed require export path.
- **[bugfix]** Fixed caching of imports that also have imports.
- **[bugfix]** Fixed nulling out top-level fields on operations.
- **[bugfix]** Use `fail` instead of throwing in `waitForMocks`.
- **[bugfix]** Added back check to skip mock usage assertion if test is already
  failed.
- **[bugfix]** Fixed extra not being retained with custom transforms.
- **[bugfix]** `loadFiles`, used by codegen, sorts returned operations by path.
- **[bugfix]** Made `/jest` file compatible with `jest-circus`.
- **[bugfix]** Added support when automatic `__typename` is disabled.
- **[bugfix]** Added support for `Document`s in `refetchQueries`.

# 0.3.0

- **[Breaking]** Added a universal `patch` transform for built operations, which
  is now automatically applied to all operations.
- **[feat]** Introduced a new `MockedProvider` to improve error messaging for
  missing mocks and to assert on unused mocks. Also added configuration options:
  `skipCleanupAfterEach`, `failRefetchWarnings`, `allowMissingMocks`, and
  `waitForMocks`.
- **[feat]** Added a new `stack` property to `OperationMock`, automatically set
  during operation creation. Additionally, introduced `watch` and `optional`
  properties for the new `MockedProvider` component.
- **[feat]** Exposed `OperationMock` and `operation` as exports.
- **[feat]** Added a `clear` export to support setting nullable input fields to
  `undefined`.
- **[bugfix]** Implemented universal patch transforms for `variables` and
  `data`.
- **[bugfix]** Updated the generation of `package.json` to support Node.js 16.
- **[bugfix]** Wrapped the CLI in an immediately invoked function, eliminating
  the need for top-level async support.
- **[bugfix]** Improved handling of import statements in GraphQL files.
- **[bugfix]** Fixed an issue where default patches were not applied to deep
  objects.
- **[bugfix]** Enhanced stack capture functionality to include both where the
  mock is built and where the component is rendered.
- **[bugfix]** Improved the resolution of concrete types from interfaces.
- **[bugfix]** Enhanced field aliasing.
- **[bugfix]** Added direct `proxy` support for enums.

# 0.2.4

- **[feat]** `formatCode` is run on code generated from the plugin.
- **[feat]** Imported enums are split to many lines by default.
- **[bugfix]** Changed `formatCode` to not crash if `deno` is missing in MacOS.
- **[bugfix]** Fixed `repository.url` in npm `package.json`.

# 0.2.3

- **[bugfix]** Duplicate operations are skipped.
- **[bugfix]** Fixed array indexes greater than 9.
- **[bugfix]** `namingConvention` is now applied to inputs and is only applied
  when `typesFile` is set.

# 0.2.2

- **[feat]** Added `namingConvention` to CLI, `codegen`, and plugin.

# 0.2.1

- **[bugfix]** Switched to using literals instead of `OperationTypeNode` to
  improve backwards compatibility.

# 0.2.0

- **[Breaking]** Renamed `useEnums` to `enums` in the CLI and code generation.
  The `enums` option now supports the following values: `enums`, `literals`,
  `import`, and `none`. The default value is now `literals`.
- **[Breaking]** Changed the exports format.
- **[feat]** Added the `banner` argument to the CLI.
- **[feat]** Added plugin support for
  [`@graphql-codegen`](https://the-guild.dev/graphql/codegen/docs/getting-started).
- **[feat]** Added the `typesFile` argument to the CLI and `codegen`.
- **[feat]** Added pluck to support operations defined in non-GQL files.
- **[bugfix]** Fixed using a `__typename` union discriminator.
