---
trigger: always_on
description: Hard anti-AI-slop, Merlin branding, conciseness, mobile-first, and research-first rules for Stay Automatic (stayautomatic.com).
---

# Stay Automatic — Always-On Enforcement Rules

1. **ZERO em dashes (`—` / `&mdash;`) anywhere:** Never use em dashes in copy, titles, metadata, quotes, or UI text. Use clean periods, commas, or colons.
2. **ZERO italic emphasis in headlines or quotes:** Never put `<em>` or `font-style: italic` inside `<h1>`, `<h2>`, `<h3>`, or quotes to highlight words.
2. **ZERO double-slash dividers (`//`):** Never use `00 //`, `01 //`, `NAME // LABEL`, or slash-separated AI eyebrow templates.
3. **ZERO invented filler jargon:** Never write phrases like `"Studio Dossiers"`, `"Craft meets Merlin"`, `"Deterministic"`, `"Hermes"`, or `"HermesStack"` in user-facing copy.
4. **System name is Merlin (built by us):** Present Merlin as our own system—do not leak Hermes branding into client-facing UI.
5. **ZERO pillbox spam:** Do not default to `border-radius: 999px` badges, tag pills, or bubble buttons.
6. **Be radically concise—zero redundancy:** Never repeat the same features in multiple sections. Cut anything that inflates mobile scroll length without moving the pitch forward.
7. **Clear creative add-on positioning:** Present real photography, motion design, and CGI as a full-stack creative marketing add-on (never outsourced UGC or fake AI product images), framed simply as "what generic AI gives you" vs. "what we provide instead."
8. **Mobile-first (`390×844`):** Every interactive preview, header, CTA, and layout must be designed and visually verified for mobile before shipping.
9. **Research & propose before redesigning:** Bring concrete real-world examples and get user approval before executing major redesigns. If something feels like cheap AI output, stop and call it out directly.
10. **Mandatory Audit & Ruthless QA Gate:** Always run `npm test` (including `test/rules-audit.test.mjs`), invoke `brand-rules-auditor`, AND invoke the ruthless `qa-manager` subagent (`.agents/agents/qa-manager.md`) to tear apart wordiness, note-parroting, negative signals (`risk`, `glitch`, `bug`, `bloated`, arbitrary SaaS dollar figures), and clunky copy before shipping any UI or copy change.
