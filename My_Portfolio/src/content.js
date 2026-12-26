// Everything the site says lives here. Edit this file to update the portfolio.

export const siteUrl = "https://my-portfolio-2100090151s-projects.vercel.app";

export const intro =
  "Backend software engineer at Oracle India. Builds agentic AI systems with LangGraph, RAG and MCP, and REST APIs and services in Java (Spring Boot) and Python (FastAPI, Django).";

export const links = {
  email: "deepakyelleti2003@gmail.com",
  resume: "/Deepak_Yelleti_Resume.pdf",
  github: "https://github.com/2100090151",
  linkedin: "https://www.linkedin.com/in/durga-sai-deepak-yelleti-87441b289/",
  kaggle: "https://www.kaggle.com/deepak992019",
  instagram: "https://www.instagram.com/im_deepak_2003/",
  leetcode: "https://leetcode.com/u/2100090151_Deepak/",
};

export const job = {
  title: "Advanced Services Engineer 1",
  company: "Oracle India, CSS Global SaaS & Apps",
  dates: "June 2026 to Present",
  note: "Promoted Within Nine Months",
  built: [
    ["Operations Platform", "Co-developed an internal platform in a two-person team. I own its Python backend."],
    ["AI Assistant", "Answers engineers' questions from internal documents, using RAG and LangGraph."],
    ["Slack Assistant", "Answers questions right inside team channels, with Python, GPT and the Slack API."],
    ["Automatic Health Checks", "Spot problems and send email alerts, replacing checks done by hand."],
  ],
  earlier: {
    title: "Associate Engineer",
    dates: "September 2025 to June 2026",
    points: [
      ["15+", "Recurring Tasks Automated With Python and Shell"],
      ["99.9%", "Uptime on Customer-Facing Database Services"],
    ],
    text: "I also resolved production incidents and wrote the runbooks for fixing them.",
  },
};

export const featured = {
  name: "ReplyDesk",
  dates: "December 2026",
  text: "An AI email agent that reads new Gmail messages, finds the facts in your own documents and drafts a reply. Nothing is sent until you approve it.",
  stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "React", "TypeScript", "Docker"],
  links: [["Open ReplyDesk", "https://replydesk-e1xd.onrender.com/"]],
};

export const agentic = {
  summary:
    "I build agents that look things up, check their own work and know when to stop. Three of them are in use or deployed today.",
  agents: [
    ["Engineering Assistant", "Oracle", "Answers engineers' questions from internal documents and runbooks, using RAG and LangGraph."],
    ["ReplyDesk", "Personal Project", "Reads Gmail, drafts replies from the user's documents and waits for approval before sending."],
    ["Slack Assistant", "Oracle", "Answers engineers' questions inside team channels with Python, GPT and the Slack API."],
  ],
  // The ReplyDesk graph, in order. The page animates it and the MCP server explains it.
  workflow: [
    ["Sort", "Decides whether the email needs a reply."],
    ["Retrieve", "Searches the user's own documents."],
    ["Grade", "Judges whether the passages answer the question. Weak results go back for another search, up to 3 times."],
    ["Draft", "Writes a reply from the passages that passed."],
    ["Fact-Check", "Compares the draft with its sources."],
    ["Approve", "Pauses until a person edits or approves the draft."],
  ],
  practices: [
    ["Grounded Answers", "Replies come from retrieved documents, not from the model's memory."],
    ["Limited Retries", "A weak search is retried up to three times, so the agent can't loop forever."],
    ["Human Approval", "The agent drafts. A person decides what gets sent."],
    ["State That Survives", "Paused drafts are saved in PostgreSQL and resume after a server restart."],
    ["Secure Access", "Google OAuth 2.0 with PKCE, and encrypted tokens."],
    ["Automated Tests", "16 backend tests cover ReplyDesk."],
  ],
};

export const projects = [
  {
    name: "Distributed Systems Reference Implementation",
    dates: "Ongoing",
    text: "Small working modules in Java and Python, with notes: sharding, consistent hashing, quorum replication, CQRS, sagas, circuit breakers, rate limiting and more.",
    stack: ["Java", "Python"],
    links: [
      ["Code on GitHub", "https://github.com/2100090151/System_Design"],
      ["DSA Practice Repo", "https://github.com/2100090151/DSA-Python-Java"],
    ],
  },
  {
    name: "Neural Insights",
    dates: "October 2025 to Present",
    text: "A chatbot that classifies text and answers in context. A BERT model handles classification at 92% accuracy, Gemini writes the responses, and Flask serves it from a container.",
    stack: ["Python", "BERT", "Gemini", "Flask", "Docker"],
    links: [["Code on GitHub", "https://github.com/2100090151/Neural-Insights"]],
  },
  {
    name: "Portfolio MCP Server",
    text: "This site is also a Model Context Protocol server. AI assistants connect to it to explore my experience, projects, skills and agentic AI work through read-only tools, resources and prompts.",
    stack: ["MCP", "Node.js", "Vercel Functions"],
    links: [["Code on GitHub", "https://github.com/2100090151/My_Portfolio"]],
  },
  {
    name: "Pet Park",
    dates: "July to December 2023",
    text: "A Java full-stack store for pet accessories. I led a team of four, designed the REST backend on a relational database, and ran code reviews and API testing.",
    stack: ["Java", "REST APIs", "SQL"],
    links: [["Code on GitHub", "https://github.com/2100090151/Pet_Park_JFSD"]],
  },
  {
    name: "My Home",
    dates: "December 2022 to May 2023",
    text: "A property listing and management site. I built the Django backend, the authentication and the database schema.",
    stack: ["Python", "Django", "PostgreSQL", "SQLite"],
    links: [["Code on GitHub", "https://github.com/2100090151/MY-Home"]],
  },
];

export const studies = [
  { name: "Heart Disease From ECG Images", question: "Can a Model Read an ECG?", accuracy: 95.8, art: "ecg",
    text: "A convolutional network that looks for heart disease in ECG images.", method: "CNN", data: "Cardiovascular ECG Images",
    credit: "Adapted from a public Kaggle notebook by Rewan Hisham Sultan.", url: "https://www.kaggle.com/code/deepak992019/heart-disease-cnn" },
  { name: "Lung Cancer Detection", question: "Can It Spot Lung Cancer?", accuracy: 95.1, art: "lungs",
    text: "A deep learning model trained to detect lung cancer in medical images.", method: "CNN", data: "Medical Images",
    url: "https://www.kaggle.com/code/deepak992019/dl-lung-cancer" },
  { name: "Plant Nutrient Deficiencies", question: "Can It Tell When a Plant Is Unwell?", accuracy: 97, art: "leaf",
    text: "Three networks compared on leaf photos to find signs of poor plant health.", method: "CNN, VGG-16 and VGG-19", data: "New Plant Diseases Dataset",
    url: "https://www.kaggle.com/code/deepak992019/deep-learning-project" },
  { name: "Breast Cancer Imaging", text: "A CNN for breast cancer images.", method: "CNN", url: "https://www.kaggle.com/code/deepak992019/breast-cancer-cnn" },
  { name: "Colon Cancer Detection", text: "Deep learning on medical images to detect colon cancer.", method: "Deep Learning", url: "https://www.kaggle.com/code/deepak992019/dl-colon-cancer" },
  { name: "Lymphoma Detection", text: "Deep learning on medical images to detect lymphoma.", method: "Deep Learning", url: "https://www.kaggle.com/code/deepak992019/dl-lymphoma-cancer" },
  { name: "Twitter Sentiment With TensorFlow", text: "Classic classifiers and neural networks compared on about 32,000 tweets.", method: "TF-IDF, CNN and TensorFlow", url: "https://github.com/2100090151/Sentiment-Insights" },
];

// The short version for recruiters.
export const snapshot = [
  ["3", "AI Agents Built"],
  ["15+", "Recurring Tasks Automated"],
  ["99.9%", "Uptime on Services I Supported"],
  ["9.48", "CGPA out of 10"],
];

export const skills = [
  ["Languages", ["Java", "Python", "SQL", "Shell", "C"]],
  ["Agentic AI", ["LangGraph", "RAG", "MCP", "AI Agents", "GPT", "Gemini API", "BERT", "spaCy"]],
  ["Backend", ["Spring Boot", "FastAPI", "Django", "REST API Design", "Microservices", "Unit Testing"]],
  ["Databases", ["Oracle Database", "PostgreSQL", "MySQL", "Schema Design", "Indexing", "Query Optimization", "Performance Tuning"]],
  ["Distributed Systems", ["Sharding", "Consistent Hashing", "Replication", "CQRS", "Saga", "Rate Limiting", "Circuit Breakers"]],
  ["Tools", ["Git", "GitHub Actions", "CI/CD", "Docker", "Linux", "Oracle APEX", "Slack API"]],
  ["Frontend", ["React", "TypeScript"]],
];

// Where each skill was used. The MCP server uses this to back up its answers.
export const evidence = {
  Python: ["Python backend of an internal operations platform at Oracle", "ReplyDesk backend", "Automated 15+ recurring tasks at Oracle"],
  Java: ["Distributed Systems Reference Implementation", "Pet Park backend"],
  LangGraph: ["Engineering assistant at Oracle", "ReplyDesk agent workflow"],
  RAG: ["Engineering assistant at Oracle, over internal documents", "ReplyDesk document search with graded passages"],
  MCP: ["This portfolio's own MCP server"],
  "AI Agents": ["Engineering assistant at Oracle", "ReplyDesk", "Slack assistant at Oracle"],
  GPT: ["Slack assistant at Oracle"],
  "Gemini API": ["Neural Insights"],
  BERT: ["Neural Insights text classifier, 92% accuracy"],
  FastAPI: ["ReplyDesk"],
  Django: ["My Home property site"],
  PostgreSQL: ["ReplyDesk agent state", "My Home"],
  "Oracle Database": ["Kept customer-facing services at 99.9% uptime", "Performance tuning, patching, backup and recovery"],
  "Oracle APEX": ["Dashboards for an internal operations platform at Oracle"],
  "Slack API": ["Slack assistant at Oracle"],
  Docker: ["ReplyDesk", "Neural Insights"],
  React: ["ReplyDesk", "This portfolio"],
  TypeScript: ["ReplyDesk"],
  Shell: ["Automated 15+ recurring tasks at Oracle"],
  SQL: ["Pet Park backend queries", "My Home database", "Oracle Database work"],
  "Schema Design": ["My Home database schema"],
  Indexing: ["My Home database"],
  "Query Optimization": ["Pet Park and My Home backends"],
  "Performance Tuning": ["Customer-facing Oracle database services"],
  Git: ["Every public project on my GitHub"],
  "REST API Design": ["Pet Park", "ReplyDesk"],
  "Unit Testing": ["16 automated backend tests in ReplyDesk"],
  "Consistent Hashing": ["Distributed Systems Reference Implementation"],
  Sharding: ["Distributed Systems Reference Implementation"],
  Replication: ["Distributed Systems Reference Implementation"],
  CQRS: ["Distributed Systems Reference Implementation"],
  Saga: ["Distributed Systems Reference Implementation"],
  "Rate Limiting": ["Distributed Systems Reference Implementation"],
  "Circuit Breakers": ["Distributed Systems Reference Implementation"],
};

export const education = [
  ["B.Tech, Computer Science and Information Technology", "KL University, 2021 to 2025", "CGPA 9.48/10. Specialised in AI and Intelligent Process Automation."],
];

export const certifications = [
  ["OCI", "Oracle Cloud Infrastructure Architect Associate", "Oracle"],
  ["TF", "TensorFlow Developer", "TensorFlow"],
  ["AZ-900", "Azure Fundamentals", "Microsoft"],
  ["AI-900", "Azure AI Fundamentals", "Microsoft"],
];

export const more = [
  ["President", "EFIT, the CSIT Student Body at KL University"],
  ["Sergeant at Arms", "The Rotaract Club of KL University"],
  ["Chief Core Member", "College Fests Samarthya, Samyak and Surabhi"],
  ["Hackathon Participant", "JPMorgan Chase Code for Good, 2023"],
  ["Conference Presenter", "Paper at the 6th ICMPET Conference, 2024"],
];

export const interests = ["Vlogging", "Cricket and Sports", "Dance", "Music", "Video Games"];

export const cricketFan = [
  ["Favourite Player", "MS Dhoni"],
  ["Country", "India"],
  ["IPL Team", "Chennai Super Kings"],
];


export const linkedinCard = {
  headline: "Advanced Services Engineer 1 at Oracle | Software Engineer: Python, Java, SQL | GenAI: RAG, LangGraph, AI Agents | FastAPI, Spring Boot, Docker | OCI and Azure Certified",
  banner: ["Backend and GenAI Engineer", "Building AI Agents That Are Safe to Ship"],
  place: "Bengaluru, Karnataka, India",
  network: "1,300+ Followers, 500+ Connections",
};

export const githubCard = {
  user: "2100090151",
  about: "Java and Python projects, system design notes, and AI and machine learning work.",
  repos: [
    ["System_Design", "Java", "System design notes with working samples"],
    ["DSA-Python-Java", "Java", "Data structures and algorithms practice"],
    ["Neural-Insights", "Python", "Chatbot with BERT and Gemini"],
    ["My_Portfolio", "JavaScript", "This site and its MCP server"],
  ],
};

export const dhoni = {
  steps: [
    ["Love for the Game", "Long before the trophies, he simply loved playing cricket."],
    ["The Ticket Collector", "He worked as a railway ticket collector at Kharagpur and kept playing alongside the job."],
    ["Years of Hard Work", "He kept training until his chance came. Then he captained India to the 2007 T20 World Cup, the 2011 World Cup and the 2013 Champions Trophy."],
    ["Focus on the Process", "He cares about doing the small things right. He doesn't chase the result, and that keeps him calm under pressure."],
  ],
  quotes: [
    { text: "I have always believed that process is more important than results.", by: "MS Dhoni, at his Dubai academy launch, reported by Scroll", url: "https://scroll.in/field/857578/scroll_in" },
    { text: "If you don't really have a dream, you can't really push yourself; you don't really know what the target is.", by: "Widely credited to MS Dhoni" },
    { text: "Face the failure, until the failure fails to face you.", by: "Widely credited to MS Dhoni" },
  ],
  belief: "Focus on the Process, and the Results Will Come",
  mine: "I try to work the same way. I understand the problem, build it carefully, test it, and make it a little better every day. When the process is right, the result takes care of itself.",
};
