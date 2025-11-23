/// <reference types="@cloudflare/workers-types" />

declare namespace NodeJS {
  interface Global {
    KV: KVNamespace;
  }
}
