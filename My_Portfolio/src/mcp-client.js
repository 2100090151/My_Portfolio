// Calls a tool on this site's own MCP server.
export async function callTool(name, args) {
  const res = await fetch("/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const raw = await res.text();
  const line = raw.split("\n").find((l) => l.startsWith("data:") && l.includes('"result"'));
  const { result } = JSON.parse(line ? line.slice(5) : raw);
  if (!result || result.isError) throw new Error("Tool failed");
  return JSON.parse(result.content[0].text);
}
