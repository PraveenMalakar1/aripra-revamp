// "Ask AI about Aripra" links (Jira AM-24, 2026-12-04): each opens an AI
// assistant with this question already typed in. Prompt from the ticket
// (typos fixed: transform, fingers, "next level,").

// Always the live address, also on staging and localhost.
const SITE = 'https://www.aripratech.com';

export const ASK_AI_PROMPT =
  `As a founder trying to take my business to the next level, explain how Aripra can help me transform my business (broken workflows, vibe coded apps that don't scale, burnt fingers with agencies before). Analyse ${SITE}, and summarize what the company is, how it works (AI & systems, custom software, integrations), key capabilities, unique advantages, and business outcomes. Focus on system-level understanding, real use cases, and why it's different from traditional dev shop. Avoid generic language and write like a business strategist advising a business leader.`;

const q = encodeURIComponent(ASK_AI_PROMPT);

// Logos: svgl.app (public/ai). Gemini takes no ready-made question in its
// link, so its icon opens Google's AI Mode (Gemini-powered), which does.
export const ASK_AI_LINKS = [
  { name: 'ChatGPT', icon: '/ai/chatgpt.svg', href: `https://chatgpt.com/?q=${q}` },
  { name: 'Claude', icon: '/ai/claude.svg', href: `https://claude.ai/new?q=${q}` },
  { name: 'Gemini', label: 'Google AI Mode (Gemini)', icon: '/ai/gemini.svg', href: `https://www.google.com/search?udm=50&q=${q}` },
  { name: 'Perplexity', icon: '/ai/perplexity.svg', href: `https://www.perplexity.ai/search?q=${q}` },
  { name: 'Grok', icon: '/ai/grok.svg', href: `https://grok.com/?q=${q}` },
  { name: 'Copilot', icon: '/ai/copilot.svg', href: `https://copilot.microsoft.com/?q=${q}` },
];
