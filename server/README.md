# Chat proxy

Optional. Adds a short AI-written note to the "Plan my trip" recommendation. The site works without it.

Deploy this folder as a Node web service (for example on Render: build command empty, start command `npm start`). Set environment variables in the host's dashboard, never in code:

- `ANTHROPIC_API_KEY` (required)
- `ALLOWED_ORIGIN` the site's address, e.g. `https://your-name.github.io`
- `MODEL` optional

Then set `CHAT_API` in `index.html` to `https://<your-service>/chat`. The proxy limits each visitor to 20 requests per 10 minutes and only accepts the ten known trip ids.
