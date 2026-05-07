import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Brain, Wand2, FileText, Image, Mic, Sparkles, Code2, ShieldCheck } from 'lucide-react';
import './styles.css';

const API_BASE = import.meta.env.VITE_MIMO_API_BASE || 'https://api.xiaomimimo.com/v1';
const MODEL = import.meta.env.VITE_MIMO_MODEL || 'mimo-v2.5';

function buildPrompt({ mode, topic, tone, audience }) {
  return `You are MiMo Creator Copilot. Create a ${mode} about "${topic}" for ${audience}. Tone: ${tone}. Include practical details, examples, and a concise final checklist.`;
}

async function callMimo({ apiKey, prompt }) {
  const response = await fetch(`${API_BASE}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: 'You are a precise, creative AI production assistant.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7
    })
  });
  if (!response.ok) throw new Error(`MiMo API error: ${response.status}`);
  const data = await response.json();
  return data.choices?.[0]?.message?.content || 'No content returned.';
}

function mockOutput({ mode, topic, tone, audience }) {
  return `# ${mode}: ${topic}\n\nAudience: ${audience}\nTone: ${tone}\n\n## Concept\nA polished AI-assisted deliverable about ${topic}, generated with a MiMo-compatible workflow.\n\n## Draft\n1. Define the core problem and user context.\n2. Generate structured ideas, references, and production steps.\n3. Refine into a publish-ready asset.\n4. Export notes for GitHub, social posts, or product docs.\n\n## Final checklist\n- Clear goal\n- Practical examples\n- Measurable output\n- Reusable prompt workflow`;
}

function App() {
  const [topic, setTopic] = useState('AI-powered content workflow for indie builders');
  const [mode, setMode] = useState('Project brief');
  const [tone, setTone] = useState('clear, energetic, professional');
  const [audience, setAudience] = useState('developers, creators, and startup teams');
  const [apiKey, setApiKey] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const prompt = useMemo(() => buildPrompt({ mode, topic, tone, audience }), [mode, topic, tone, audience]);

  async function generate() {
    setLoading(true);
    try {
      setOutput(apiKey ? await callMimo({ apiKey, prompt }) : mockOutput({ mode, topic, tone, audience }));
    } catch (error) {
      setOutput(`Generation failed: ${error.message}\n\nFallback prompt:\n${prompt}`);
    } finally {
      setLoading(false);
    }
  }

  return <main>
    <section className="hero">
      <div className="badge"><Sparkles size={16}/> Xiaomi MiMo Orbit Creator Demo</div>
      <h1>Creator Copilot for AI-native projects</h1>
      <p>Generate project briefs, launch copy, technical docs, voice scripts, and visual prompts through a MiMo-compatible API workflow.</p>
      <div className="heroGrid">
        <Feature icon={<Brain/>} title="Reasoning-first" text="Turns messy ideas into structured production plans." />
        <Feature icon={<Image/>} title="Multimodal-ready" text="Prompt templates for image, voice, and text workflows." />
        <Feature icon={<Code2/>} title="Developer friendly" text="Open source Vite app with API adapter and mock mode." />
      </div>
    </section>

    <section className="panel">
      <div className="form">
        <label>Topic<input value={topic} onChange={e => setTopic(e.target.value)} /></label>
        <label>Output type<select value={mode} onChange={e => setMode(e.target.value)}><option>Project brief</option><option>Product landing page</option><option>Technical README</option><option>Video script</option><option>Image prompt pack</option></select></label>
        <label>Tone<input value={tone} onChange={e => setTone(e.target.value)} /></label>
        <label>Audience<input value={audience} onChange={e => setAudience(e.target.value)} /></label>
        <label>MiMo API Key <span>(optional; mock mode works without key)</span><input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="sk-..." /></label>
        <button onClick={generate} disabled={loading}><Wand2 size={18}/>{loading ? 'Generating...' : 'Generate with MiMo workflow'}</button>
      </div>
      <div className="output"><div className="outputHeader"><FileText size={18}/> Generated Output</div><pre>{output || prompt}</pre></div>
    </section>

    <section className="proof">
      <Feature icon={<Mic/>} title="Creator proof" text="Shows real AI usage for text, image prompt, and voice script production." />
      <Feature icon={<ShieldCheck/>} title="Responsible design" text="Keeps API key client-side for demo only and documents production proxy recommendations." />
      <Feature icon={<Sparkles/>} title="Orbit-ready" text="Built specifically as evidence material for Xiaomi MiMo 100T creator incentive application." />
    </section>
  </main>;
}

function Feature({ icon, title, text }) { return <article className="feature">{icon}<h3>{title}</h3><p>{text}</p></article>; }

createRoot(document.getElementById('root')).render(<App />);
