# <img src="public/logo.svg" height="24" /> Sentinel

![Beta](https://img.shields.io/badge/status-beta-orange)
![License](https://img.shields.io/badge/license-MIT-blue)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)

> **Beta** — Sentinel is currently in beta. Core features are live and we're actively building toward the full product.

**AI-powered code review that understands your stack.**

Sentinel brings expert-level code review feedback directly into your workflow — on every pull request and inside your IDE. Unlike generic linters, Sentinel is context-aware: it knows the difference between a React component and an Express API route, catches architectural issues, and surfaces actionable feedback with severity levels.

---

## Features

- **Automated PR reviews** — Instant inline comments on GitHub pull requests with severity levels (Critical, High, Medium, Low)
- **VS Code extension** — Real-time feedback as you code, without context switching
- **70+ built-in skills** — Stack-aware rules for React, Node.js, Express, API design, security, and database optimization
- **Multi-provider AI** — Groq, OpenAI, and Claude — selected based on your plan and latency requirements
- **Diff-aware analysis** — Only flags issues on changed lines; no noise from existing code
- **Confidence filtering** — Issues below 70% confidence are suppressed automatically

---

## How It Works

1. Install the Sentinel GitHub App on your repository
2. Open a pull request — Sentinel reviews the diff and posts inline comments
3. Or install the VS Code extension and get feedback while you write code

Sentinel detects your stack from file paths and imports, selects the relevant skill rules, and constructs a context-aware prompt. Reviews are diff-scoped, cost-controlled, and deduplicated.

---

## Roadmap

### Phase 1 — Foundation (shipped)
- GitHub App with webhook-based PR reviews
- VS Code extension with real-time file reviews
- 70+ skill rules across frontend and backend categories
- Multi-provider AI with plan-based model selection
- GitHub OAuth and usage tracking

### Phase 2 — Pro & Payments
- Pro plan with billing and subscription management
- Unlimited reviews, full skill access, and priority AI models
- Per-repo configuration via `.sentinel/config.yml`

### Phase 3 — Intelligence & Auto-Fix
- Content-based skill detection (beyond filename heuristics)
- One-click auto-fix for common patterns (Promise.all, error boundaries, etc.)
- Performance impact predictions in review comments

### Phase 4 — Platform & Collaboration
- Web dashboard with code health scores over time
- Team activity and historical trend analysis
- GitHub Actions / GitLab CI integration
- Slack and Discord notifications

### Phase 5 — Advanced AI
- Multi-file refactoring suggestions
- Pattern learning from your codebase history
- Security vulnerability detection
- Natural language queries about your codebase

### Phase 6 — Enterprise & Scale
- Self-hosted deployment option
- SSO / SAML
- IDE plugins (IntelliJ, Vim, Sublime Text)
- SLA guarantees and dedicated support

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export)
- **UI:** React 19, Tailwind CSS v4, shadcn/ui, Lucide icons
- **Language:** TypeScript
- **Deployment:** Vercel

---

## License

MIT
