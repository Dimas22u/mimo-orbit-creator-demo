# MiMo Orbit Creator Copilot

A GitHub-ready demo project for the **Xiaomi MiMo Orbit 100T Token Creator Incentive Program**. It demonstrates a practical AI creator workflow powered by a MiMo-compatible Chat Completions API.

## Why this project fits the MiMo Orbit program

This project is designed as proof that the applicant actively uses AI to create real outputs:

- AI-assisted project briefs and startup ideas
- Technical README and documentation drafts
- Landing page copy and launch material
- Image prompt packs for visual generation workflows
- Voice/video script drafts for creator content

The project can run without an API key in mock mode, but it is ready to connect to Xiaomi MiMo API with environment variables.

## Demo features

- Modern React + Vite single-page app
- MiMo-compatible `/chat/completions` adapter
- Mock generation mode for public demos
- Clear UI for topic, audience, tone, and output type
- Documentation written for grant/application review
- Responsible API-key notes and production proxy guidance

## Quick start

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Optional MiMo API configuration

Create `.env.local`:

```bash
VITE_MIMO_API_BASE=https://api.xiaomimimo.com/v1
VITE_MIMO_MODEL=mimo-v2.5
```

Then paste your MiMo API key into the UI for local testing.

> Security note: for production, do not expose API keys in frontend apps. Use a backend proxy or serverless function.

## Suggested application description

> I built **MiMo Orbit Creator Copilot**, an AI-native creator workspace that helps developers and content creators transform raw ideas into project briefs, technical documentation, landing page copy, image prompt packs, and video/voice scripts. The project is built with React and a MiMo-compatible Chat Completions adapter, so it can connect directly to Xiaomi MiMo API models. This repository demonstrates my real usage of AI for creation, development, documentation, and multimodal content workflows.

## Suggested proof material

Submit the GitHub repository URL and mention:

- The app includes a working demo UI
- It uses a MiMo-compatible API adapter
- It supports multiple creator workflows
- It has production-minded security notes
- It is designed for future multimodal expansion

## Roadmap

- Backend proxy for secure API calls
- Prompt library export/import
- Image generation prompt preview
- Voice script mode with TTS provider adapter
- Team workspace and saved projects

## License

MIT
