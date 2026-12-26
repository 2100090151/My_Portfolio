// Names and descriptions shared by the MCP server and the explorer on the page.
export const tools = [
  { name: "get_agentic_ai", title: "Agentic AI Work", description: "The AI agents Deepak has built and the engineering practices behind them." },
  { name: "explain_agent_workflow", title: "Explain an Agent", description: "How the ReplyDesk LangGraph agent works, step by step." },
  { name: "match_job_description", title: "Match a Job", description: "Compare a job description with Deepak's listed skills and show where he used each one.", input: { key: "description", label: "Job Description", max: 6000, long: true, sample: "Backend engineer with Python, FastAPI and PostgreSQL. Experience with LangGraph or RAG is a plus. Docker and Java welcome." } },
  { name: "find_evidence", title: "Find Proof of a Skill", description: "Where Deepak has used one skill, with the matching projects.", input: { key: "skill", label: "Skill", max: 60, sample: "LangGraph" } },
  { name: "search_projects", title: "Search Projects", description: "List Deepak's projects, or only those matching a word such as Python, Java or LangGraph.", input: { key: "query", label: "Technology or Topic", max: 80, optional: true, sample: "Java" } },
  { name: "get_project", title: "Project Details", description: "Full details of one project, by name.", input: { key: "name", label: "Project Name", max: 100, sample: "ReplyDesk" } },
  { name: "get_experience", title: "Work Experience", description: "Deepak's roles at Oracle: what he built and the results." },
  { name: "get_skills", title: "Skills", description: "Deepak's technical skills, grouped by area." },
  { name: "get_profile", title: "Profile", description: "Who Deepak Yelleti is, his current role, education and certifications." },
  { name: "get_contact", title: "Contact Details", description: "How to reach Deepak, with links to his resume and public profiles." },
];

export const resources = [
  ["portfolio://profile", "Profile"],
  ["portfolio://experience", "Work Experience"],
  ["portfolio://agentic-ai", "Agentic AI Work"],
  ["portfolio://projects", "Projects"],
  ["portfolio://skills", "Skills"],
];

export const prompts = [
  { name: "screen_for_role", title: "Screen for a Role", description: "Assess Deepak fairly against a role you describe.", arg: "role" },
  { name: "interview_questions", title: "Write Interview Questions", description: "Questions based on what Deepak has actually built.", arg: "focus" },
  { name: "agentic_ai_deep_dive", title: "Agentic AI Deep Dive", description: "A technical walkthrough of his agent work." },
  { name: "recruiter_summary", title: "Recruiter Summary", description: "A short, factual summary to share with a hiring team." },
];
