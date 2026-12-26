// Connects with the official MCP client and tries everything. Usage: npm run test:mcp -- [url]
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { tools, resources, prompts } from "../src/mcp-catalog.js";

const client = new Client({ name: "portfolio-test", version: "1.0.0" });
await client.connect(new StreamableHTTPClientTransport(new URL(process.argv[2] ?? "http://localhost:5173/mcp")));
const same = (what, a, b) => {
  if (a.sort().join() !== b.sort().join()) throw new Error(`${what} differ: ${a} / ${b}`);
  console.log(`${a.length} ${what}`);
};
same("tools", (await client.listTools()).tools.map((t) => t.name), tools.map((t) => t.name));
same("resources", (await client.listResources()).resources.map((r) => r.uri), resources.map((r) => r[0]));
same("prompts", (await client.listPrompts()).prompts.map((p) => p.name), prompts.map((p) => p.name));

const call = async (name, args = {}) => {
  const r = await client.callTool({ name, arguments: args });
  if (r.isError) throw new Error(`${name}: ${r.content[0].text}`);
  return JSON.parse(r.content[0].text);
};
for (const t of tools) console.log("ok", t.name, Object.keys(await call(t.name, t.input ? { [t.input.key]: t.input.sample } : {})).join(", "));
console.log("job match:", (await call("match_job_description", { description: tools.find((t) => t.name === "match_job_description").input.sample })).matched.map((m) => m.skill).join(", "));
console.log("unrelated job:", (await call("match_job_description", { description: "JavaScript and Kubernetes only" })).matched.length);
console.log("unknown skill:", (await call("find_evidence", { skill: "Kubernetes" })).message);
for (const [uri] of resources) JSON.parse((await client.readResource({ uri })).contents[0].text);
for (const p of prompts) await client.getPrompt({ name: p.name, arguments: p.arg ? { [p.arg]: "Backend engineer" } : {} });
console.log("ok resources and prompts");
await client.close();
