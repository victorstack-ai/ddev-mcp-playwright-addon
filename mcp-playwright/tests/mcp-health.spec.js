import { test, expect } from "@playwright/test";
import { resolveMcpBaseUrl } from "../lib/target-url.js";

test("MCP health endpoint returns a healthy response", async ({ request }) => {
  const baseUrl = resolveMcpBaseUrl(process.env);
  const response = await request.get(`${baseUrl}/health`);
  expect(response.ok()).toBeTruthy();
});
