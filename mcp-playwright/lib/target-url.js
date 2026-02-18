export function resolveMcpBaseUrl(env = process.env) {
  const raw = env.MCP_BASE_URL || "http://web:3100";
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}
