import { init as _init } from "./init.ts";
import { defaultLoader } from "./defaultLoader.ts";

export const init: typeof _init = (
  schema,
  queries,
  mutations,
  subscriptions,
  types,
  inputs,
  scalars,
  options,
) =>
  _init(schema, queries, mutations, subscriptions, types, inputs, scalars, {
    loadDocument: defaultLoader,
    ...options,
  });

export type { DeepPartial, OperationMock, Patch } from "./types.ts";

export { codegen } from "./codegen.ts";
export { clear, operation, proxy } from "./proxy.ts";
export { toObject } from "./util.ts";
