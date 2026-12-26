# Deepak Yelleti: portfolio

Built with React and Vite. Live at https://my-portfolio-2100090151s-projects.vercel.app/

    npm install
    npm run dev

- All text (job, projects, skills, education) is in `src/content.js`.
- `api/mcp.js` is an MCP server at `/mcp`. It reads the same `src/content.js`, so it updates with the site.
  `npm run dev` serves it too. Test it with `npm run test:mcp` while the dev server is running.
- `public/calm-loop.mp3` is an original 48-second loop made for this site. It plays only when a visitor presses the music button.
- The resume is `public/Deepak_Yelleti_Resume.pdf`. Replace that file, keeping its name, to update it.
- `vercel.json` sets the build and keeps the old /about, /project and /resume links working.
