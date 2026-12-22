import { defineConfig } from "vitest/config";

// The database tests load the whole catalogue into a local Postgres; as the
// catalogue grows the default 5 s limit became flaky.
export default defineConfig({ test: { testTimeout: 120000, hookTimeout: 180000 } });
