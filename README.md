# Resume AI Copilot

An AI-powered resume copilot built on Claude. Paste a resume and a job description and get:

- **JD analysis** — parsed role summary, core responsibilities, required and nice-to-have skills
- **Skill-gap detection** — matched, missing, and transferable skills
- **ATS scoring** — estimated keyword/format match score plus an overall fit score
- **Personalized recommendations** — concrete, JD-specific actions with rationale
- **Bullet redlines** — weak resume bullets rewritten stronger, side-by-side
- **Recruiter simulation** — a simulated recruiter screen: verdict, fit score, strengths, concerns, likely screening questions, and candidate insights

## Stack

- Backend: Node.js + Express, calling the Anthropic Messages API
- Frontend: plain HTML/CSS/JS (no build step)

## Setup

```bash
npm install
cp .env.example .env
# add your ANTHROPIC_API_KEY to .env
npm start
```

Then open `http://localhost:3000`.

## Project structure

```
resume-ai-copilot/
├── server.js                  # Express entry point
├── src/
│   ├── lib/claude.js          # Anthropic API wrapper
│   ├── prompts.js             # Prompt templates for analysis + recruiter sim
│   └── routes/
│       ├── analyze.js         # POST /api/analyze
│       └── recruiterSim.js    # POST /api/recruiter-simulation
└── public/                    # Frontend (index.html, styles.css, app.js)
```

## API

### `POST /api/analyze`
Body: `{ "resume": "...", "jobDescription": "..." }`
Returns ATS score, fit score, JD summary, skill gap, mismatch flags, recommendations, and bullet rewrites.

### `POST /api/recruiter-simulation`
Body: `{ "resume": "...", "jobDescription": "..." }`
Returns a simulated recruiter verdict, fit score, strengths, concerns, likely screen questions, and candidate insights.

## Notes

- The Anthropic API key stays server-side; the frontend never talks to Anthropic directly.
- Swap `CLAUDE_MODEL` in `.env` to change models.
