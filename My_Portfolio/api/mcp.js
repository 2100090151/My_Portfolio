// Deepak's portfolio as a read-only MCP server, served at /mcp.
// It answers from src/content.js, the same file the website uses.
import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import {
  siteUrl, intro, links, job, agentic, projects, featured, studies, skills, evidence, education, certifications, more, interests, cricketFan,
} from "../src/content.js";
import { tools, resources, prompts } from "../src/mcp-catalog.js";

const allProjects = [
  ...[featured, ...projects].map(({ links: urls, ...p }) => ({ ...p, links: Object.fromEntries(urls) })),
  ...studies.map(({ name, text, method, accuracy, data: dataset, credit, url }) => ({
    name,
    text: `University machine learning study. ${text}`,
    stack: ["Machine Learning", method],
    ...(accuracy && { accuracy: `${accuracy}%` }),
    ...(dataset && { dataset }),
    ...(credit && { credit }),
    links: { Code: url },
  })),
];
const allSkills = skills.flatMap(([, list]) => list);
const named = (pairs, a, b) => pairs.map(([x, y]) => ({ [a]: x, [b]: y }));

// Whole words only, so that "Java" does not match "JavaScript".
const words = (s) => s.toLowerCase().split(/[^a-z0-9+#]+/).filter(Boolean);
const hasPhrase = (text, phrase) => ` ${words(text).join(" ")} `.includes(` ${words(phrase).join(" ")} `);
const ALIASES = {
  RAG: ["retrieval augmented generation"], MCP: ["model context protocol"], "AI Agents": ["agentic", "agentic ai", "ai agent"],
  PostgreSQL: ["postgres"], "REST API Design": ["rest api", "rest apis", "restful"], "Oracle Database": ["oracle db", "oracle"],
  "Unit Testing": ["unit tests"], Microservices: ["microservice"], Shell: ["bash", "shell scripting"], Saga: ["sagas"],
  "Gemini API": ["gemini"], React: ["reactjs", "react js"], "Circuit Breakers": ["circuit breaker"],
};
const mentions = (text, skill) => [skill, ...(ALIASES[skill] ?? [])].some((p) => hasPhrase(text, p));
const projectText = (p) => [p.name, p.text, ...p.stack].join(" ");
const proof = (skill) => ({
  skill,
  usedIn: evidence[skill] ?? ["Listed on his resume. Ask Deepak for an example."],
});

const data = {
  profile: () => ({
    name: "Durga Sai Deepak Yelleti", summary: intro, role: job.title, company: job.company,
    education: education.map(([degree, where, note]) => ({ degree, where, note })),
    certifications: certifications.map(([, n, by]) => `${n} (${by})`), leadership: more.map(([r, w]) => `${r}, ${w}`), interests, cricket: Object.fromEntries(cricketFan), website: siteUrl,
  }),
  experience: () => ({
    current: { title: job.title, company: job.company, dates: job.dates, note: job.note, built: named(job.built, "name", "about") },
    earlier: { ...job.earlier, points: job.earlier.points.map((p) => p.join(" ")) },
  }),
  "agentic-ai": () => ({
    summary: agentic.summary,
    agents: agentic.agents.map(([name, where, about]) => ({ name, where, about })),
    practices: named(agentic.practices, "practice", "detail"),
  }),
  projects: () => ({ count: allProjects.length, projects: allProjects }),
  skills: () => Object.fromEntries(skills),
};

const run = {
  get_profile: data.profile,
  get_experience: data.experience,
  get_agentic_ai: data["agentic-ai"],
  get_skills: data.skills,
  get_contact: () => ({ ...links, resume: siteUrl + links.resume }),
  explain_agent_workflow: () => ({
    agent: featured.name, framework: "LangGraph", about: featured.text,
    steps: agentic.workflow.map(([step, does], i) => ({ order: i + 1, step, does })),
    liveApp: featured.links[0][1],
  }),
  search_projects: ({ query }) => {
    const wanted = words(query ?? "");
    const found = allProjects.filter((p) => {
      const have = new Set(words(projectText(p)));
      return wanted.every((w) => have.has(w));
    });
    return found.length
      ? { count: found.length, projects: found }
      : { count: 0, message: `No project matches "${query}".`, available: allProjects.map((p) => p.name) };
  },
  get_project: ({ name }) =>
    allProjects.find((p) => p.name.toLowerCase() === name.toLowerCase()) ??
    allProjects.find((p) => hasPhrase(p.name, name)) ??
    { message: `No project is called "${name}".`, available: allProjects.map((p) => p.name) },
  find_evidence: ({ skill }) => {
    const hit = allSkills.find((s) => words(s).join(" ") === words(skill).join(" ")) ?? allSkills.find((s) => mentions(skill, s));
    return hit
      ? { ...proof(hit), projects: allProjects.filter((p) => mentions(projectText(p), hit)).map((p) => p.name) }
      : { message: `"${skill}" isn't listed on this portfolio.`, listedSkills: allSkills };
  },
  match_job_description: ({ description }) => {
    const hits = allSkills.filter((s) => mentions(description, s));
    return {
      matched: hits.map(proof),
      note: `Found ${hits.length} of Deepak's listed skills in this description. This is a keyword match, not a score: any other requirement in the description isn't covered by this portfolio, so ask him about it.`,
    };
  },
};

const promptText = {
  screen_for_role: ({ role }) => `Use this portfolio's tools to assess Deepak Yelleti for this role:\n\n${role}\n\nStart with match_job_description, then check get_experience and find_evidence. List the strong matches with proof, the requirements the portfolio does not show, and what to ask him. Be fair and don't guess.`,
  interview_questions: ({ focus }) => `Use this portfolio's tools to write 8 interview questions for Deepak Yelleti${focus ? ` about ${focus}` : ""}. Base each one on something he built, and say what a strong answer would cover.`,
  agentic_ai_deep_dive: () => "Call get_agentic_ai and explain_agent_workflow, then explain Deepak Yelleti's agent work to an engineer: the design, how failures are handled, where a person stays in control, and open questions worth asking him.",
  recruiter_summary: () => "Call get_profile, get_experience and get_contact, then write a factual summary of Deepak Yelleti in under 120 words for a hiring team. Use only what the tools return.",
};

const handler = createMcpHandler(
  (server) => {
    for (const { name, title, description, input } of tools) {
      let shape = {};
      if (input) {
        let field = z.string().trim().max(input.max);
        field = input.optional ? field.optional() : field.min(1);
        shape = { [input.key]: field.describe(input.label) };
      }
      server.registerTool(
        name,
        { title, description, inputSchema: z.object(shape), annotations: { readOnlyHint: true, openWorldHint: false } },
        async (args) => ({ content: [{ type: "text", text: JSON.stringify(run[name](args), null, 2) }] }),
      );
    }
    for (const [uri, title] of resources) {
      const key = uri.replace("portfolio://", "");
      server.registerResource(key, uri, { title, mimeType: "application/json" }, async () => ({
        contents: [{ uri, mimeType: "application/json", text: JSON.stringify(data[key](), null, 2) }],
      }));
    }
    for (const { name, title, description, arg } of prompts) {
      const field = z.string().trim().max(6000);
      const shape = arg ? { [arg]: arg === "focus" ? field.optional() : field.min(1) } : {};
      server.registerPrompt(name, { title, description, argsSchema: z.object(shape) }, async (args) => ({
        messages: [{ role: "user", content: { type: "text", text: promptText[name](args ?? {}) } }],
      }));
    }
  },
  { serverInfo: { name: "deepak-yelleti-portfolio", version: "2.0.0" } },
);

export { handler as GET, handler as POST, handler as DELETE };
