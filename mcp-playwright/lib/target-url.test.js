import assert from "assert";
import { resolveMcpBaseUrl } from "./target-url.js";

assert.strictEqual(resolveMcpBaseUrl({}), "http://web:3100");
assert.strictEqual(resolveMcpBaseUrl({ MCP_BASE_URL: "http://web:3101/" }), "http://web:3101");
console.log("target-url tests passed");
