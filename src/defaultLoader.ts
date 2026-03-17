/**
 * Default document loader for Node.js and Deno environments.
 * In browser environments, this module loads successfully but the exported
 * function throws a helpful error if called without Node/Deno APIs available.
 */

import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import nodeProcess from "node:process";
import { DocumentNode, Kind, parse } from "npm:graphql";
import { gqlPluckFromCodeStringSync } from "npm:@graphql-tools/graphql-tag-pluck";

import type { DocumentInput } from "./init.ts";

/** Check if input is already a DocumentNode. */
const isDocumentNode = (input: unknown): input is DocumentNode =>
  typeof input === "object" && input !== null && "kind" in input &&
  (input as { kind: unknown }).kind === Kind.DOCUMENT;

// deno-lint-ignore no-explicit-any
const isDeno = typeof (globalThis as any).Deno?.version?.deno === "string";
const isNode = typeof globalThis.process?.versions?.node === "string";

let _impl: ((path: string) => DocumentInput) | undefined;

if (isDeno || isNode) {
  // deno-lint-ignore no-explicit-any
  const cwd = (globalThis as any).Deno?.cwd?.() ?? nodeProcess.cwd();
  globalThis.require ??= createRequire(cwd);

  const files: Record<string, string> = {};

  const loadFile = (path: string): string => {
    if (files[path]) return files[path];
    const raw = readFileSync(path, "utf-8");
    const imports = Array.from(
      raw.matchAll(/#import "(.*)"/gm),
      ([, importPath]) =>
        loadFile(
          require.resolve(
            importPath.startsWith(".")
              ? resolve(cwd, dirname(path), importPath)
              : importPath,
            { paths: [cwd] },
          ),
        ),
    );
    if (!imports.length) return files[path] = raw;

    return files[path] = [raw, ...imports].join("\n\n");
  };

  const cache: Record<string, DocumentNode | Record<string, DocumentNode>> = {};

  _impl = (path: string): DocumentInput => {
    const existing = cache[path];
    if (existing) {
      if (isDocumentNode(existing)) return existing;
      return loadFile(path);
    }

    try {
      const doc: unknown = require(
        require.resolve(path, { paths: [cwd] }),
      );
      if (isDocumentNode(doc)) {
        cache[path] = doc;
        return doc;
      }
    } catch {
      // Otherwise load it manually
    }

    const fileContent = loadFile(path);
    try {
      const sources = gqlPluckFromCodeStringSync(path, fileContent);
      cache[path] = Object.fromEntries(sources.map((s) => {
        const document = parse(s);
        const firstOp = document.definitions.find((d) =>
          d.kind === Kind.OPERATION_DEFINITION
        );
        if (!firstOp) {
          throw new Error(`Could not find an operation in ${path}`);
        }

        return [firstOp.name?.value, document];
      }));
    } catch {
      cache[path] = parse(fileContent);
    }

    return loadFile(path);
  };
}

/**
 * Default document loader for Node.js and Deno environments.
 * Loads GraphQL documents from the filesystem with support for:
 * - Direct .gql/.graphql files
 * - #import directives
 * - GraphQL tag plucking from JS/TS files
 * - require() with GraphQL loaders
 *
 * In browser environments, throws an error directing users to pass
 * a custom `loadDocument` option to `init`.
 *
 * @param path - Path to the GraphQL operation file
 * @returns The document content as a string or pre-parsed DocumentNode
 */
export const defaultLoader = (path: string): DocumentInput => {
  if (!_impl) {
    throw new Error(
      "defaultLoader requires Node.js or Deno file system APIs. " +
        "In browser environments, pass a custom `loadDocument` option to `init`.",
    );
  }
  return _impl(path);
};
