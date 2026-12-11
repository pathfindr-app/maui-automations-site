# Stay Automatic (`stayautomatic.com`) — Project Rules & Agent Operating Contract

Every AI agent editing, reviewing, or proposing changes in this repository MUST follow these rules without exception. Breaking any rule below is an automatic rejection.

---

## 1. Zero AI Slop (Hard Bans)

The entire pitch of Stay Automatic is that we do **not** hand businesses generic, one-prompt AI output. Our own website MUST embody that standard.

- **NEVER use em dashes (`—` / `&mdash;`) anywhere in user-facing copy, titles, metadata, or UI text.** Em dashes are a classic AI writing tell. Use plain periods, commas, colons, or parentheses instead.
- **NEVER use italic serif emphasis (`<em>` / `font-style: italic`) inside headings (`<h1>`, `<h2>`, `<h3>`) or pull-quotes to emphasize words.** That split-roman/italic headline pattern ("One place to run *every part* of your business") screams AI landing-page template.
- **NEVER use double-slash dividers (`//`) in eyebrows, page numbers, section headers, or labels** (e.g., `00 //`, `01 // MEET MERLIN`, `MERLIN // DOSSIER 01`).
- **NEVER invent pseudo-editorial filler jargon or buzzword labels** the user never asked for (e.g., `"Studio Dossiers"`, `"Craft meets Merlin"`, `"Future-Proof AI Stack"`, `"Deterministic Workflows"`). Speak like a real human creative director and builder talking to a real business owner.
- **NEVER spam generic SaaS pillboxes (`border-radius: 999px` badges, tag chips, pill buttons, floating pills).** Use intentional, cohesive visual structure, typography, whitespace, and real bespoke assets/icons instead.
- **NEVER produce cheap, first-token template layouts.** If you catch yourself reaching for a generic dark-mode SaaS template pattern, stop, call it out honestly to the user, research real design references, and propose concrete examples for approval before coding.

---

## 2. Brand, Positioning & Naming Rules

- **System Name:** Call our system **Merlin**—and present it as **our own system that we built** for clients. Do **NOT** leak internal tooling names like `"Hermes"` or `"HermesStack"` into customer-facing copy.
- **Core Pitch (Hero & Top of Page):**
  - Clear, plain, normie-facing language—never dump developer/AI jargon ("train models", "deterministic", "harness", "agent-to-agent") up top.
  - Core promise: One central home we build around **Merlin** that connects every part of your business—your **website manager**, **financial infrastructure**, **marketing** (photography, social media, brand assets), **inventory**, **staff scheduling**, and any other workflow we can create or automate for you, all connected together.
  - Do **NOT** say "connects your website updates" (you don't "connect updates"—you have a **website manager**).
  - Do **NOT** over-specify Square/Stripe in the top hero copy; say **financial infrastructure** or **check finances** (save concrete integration logos like Square, Stripe, QuickBooks for the integration detail view).
- **Creative & Production Positioning (Add-On / Differentiator):**
  - Position our creative capability as a **distinct service / add-on** that separates us from typical agencies and AI wrappers: we are an actual working **photographer, motion designer, and CGI artist**—a full-stack creative marketer who builds **real visual assets**, never outsourcing to generic UGC or faking a client's real products with AI stock.
  - Comparison framing must be dead simple and scannable: **"What generic AI gives you"** vs. **"What we provide instead"**.
- **Direct Partnership:** Small client roster, direct personal support—weave it naturally without dedicating a bloated repetitive section to it.

---

## 3. Conciseness, Narrative Flow & Mobile-First Rules

- **Eliminate Redundancy & Endless Scrolling:**
  - Every section must earn its vertical height and have ONE clear job in the story. Never repeat the same pitch across 3–4 different sections.
  - Visitors must NEVER scroll wondering "why am I looking at this?" or "is this a demo or Stay Automatic's own copy?"
- **Clear Demo vs. Explanation Boundary:**
  - Whenever showing a sample client build, phone video, or interactive UI preview, make it visually unmistakable that it is a **live/interactive example**—separate from Stay Automatic's own explanatory copy.
- **Mobile-First Verification (`390×844`):**
  - Mobile is NOT an afterthought. Every button, header, interactive preview, tab bar, and section MUST feel purpose-built on a `390px` phone screen before deployment.
  - Never ship tall desktop sidebars stacked above mobile content, multi-row broken folder tabs, cramped single-column KPI stacks, or awkward button wrapping on mobile.

---

## 4. Technical & Workflow Mandates

- **Blender Rendering — Google Colab GPU ONLY:**
  - NEVER render Blender animations locally on the user's Mac. Always render via Google Colab GPU (`scripts/colab_cycles_render.ipynb`).
- **Research & Approval Before Major Redesigns:**
  - Before executing a visual or structural overhaul, research real-world non-AI design references, bring concrete visual options and a tight structural outline to the user, and get approval first.
- **Mandatory Rules & Ruthless QA Gate Before Shipping:**
  - Run `npm test` (which includes `test/rules-audit.test.mjs`), run the **`brand-rules-auditor`** subagent (`.agents/agents/brand-rules-auditor.md`), AND run the ruthless **`qa-manager`** subagent (`.agents/agents/qa-manager.md`) on every UI or copy change before declaring work complete or deploying to `gh-pages`.
  - Never self-approve or skip `qa-manager`. Fix every clunky sentence, note-parroted phrase, negative signal (`risk`, `glitch`, `bug`, `bloated`, arbitrary SaaS dollar anchors like `$200/mo`), and wordy regression until `qa-manager` returns an honest `PASS`.
  - Keep `public/CNAME`, `.nojekyll`, `/food-trucks`, and `/maui-compass` untouched on `gh-pages`.
