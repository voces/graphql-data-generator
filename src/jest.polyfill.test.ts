// Want this imported before apollo/client
import "npm:graphql-tag";
import { afterEach } from "jsr:@std/testing/bdd";

// deno-lint-ignore no-explicit-any
globalThis.afterEach = afterEach as any;

// deno-lint-ignore no-explicit-any
(globalThis as any).expect = {
  getState: () => ({
    assertionCalls: 0,
    numPassingAsserts: 0,
    suppressedErrors: [],
  }),
};

if (!globalThis.jest) globalThis.jest = {} as typeof jest;
if (!globalThis.jest.fn) {
  // deno-lint-ignore no-explicit-any
  globalThis.jest.fn = (<T, Y extends any[]>(impl: (...args: Y) => T) => {
    const mock: { calls: Y[] } = { calls: [] };
    return Object.assign(
      (...args: Y) => {
        mock.calls.push(args);
        return impl(...args);
      },
      { mock },
    );
  }) as typeof jest["fn"];
}
