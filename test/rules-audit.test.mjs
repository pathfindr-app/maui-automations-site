import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC_DIR = path.join(ROOT, 'src')

async function walkFiles(dir, exts) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const out = []
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      out.push(...(await walkFiles(full, exts)))
    } else if (exts.some((ext) => e.name.endsWith(ext))) {
      out.push(full)
    }
  }
  return out
}

function getTsxUiFiles(files) {
  return files.filter((f) => f.endsWith('.tsx'))
}

test('AGENTS.md, always-on rule, and brand-rules-auditor agent spec exist', async () => {
  for (const rel of [
    'AGENTS.md',
    '.agents/rules/stay-automatic-anti-slop.md',
    '.agents/agents/brand-rules-auditor.md',
  ]) {
    const content = await fs.readFile(path.join(ROOT, rel), 'utf8')
    assert.ok(content.length > 200, `${rel} must be present and non-trivial`)
  }
})

test('No em dashes (— / &mdash;) anywhere in index.html or src/ (AI writing ban)', async () => {
  const files = [path.join(ROOT, 'index.html'), ...(await walkFiles(SRC_DIR, ['.tsx', '.ts', '.css']))]
  const violations = []
  for (const file of files) {
    const lines = (await fs.readFile(file, 'utf8')).split('\n')
    lines.forEach((line, idx) => {
      if (line.includes('\u2014') || /&mdash;/i.test(line)) {
        violations.push(`${path.relative(ROOT, file)}:${idx + 1}: ${line.trim()}`)
      }
    })
  }
  assert.deepEqual(violations, [], `Banned em dashes found:\n${violations.join('\n')}`)
})

test('No italic <em> emphasis inside h1/h2/h3 headings (AI slop ban)', async () => {
  const files = getTsxUiFiles(await walkFiles(SRC_DIR, ['.tsx']))
  const violations = []
  const headingEmRe = /<h[1-3][^>]*>[\s\S]*?<em\b[\s\S]*?<\/h[1-3]>/gi

  for (const file of files) {
    const src = await fs.readFile(file, 'utf8')
    const matches = src.match(headingEmRe)
    if (matches) {
      violations.push(`${path.relative(ROOT, file)}: ${matches.length} heading(s) contain <em>`)
    }
  }
  assert.deepEqual(violations, [], `Banned italic emphasis in headings:\n${violations.join('\n')}`)
})

test('No double-slash (//) eyebrow or label dividers in UI copy (AI slop ban)', async () => {
  const files = getTsxUiFiles(await walkFiles(SRC_DIR, ['.tsx']))
  const violations = []
  // Match JSX text or string literals containing " // " (excluding URLs like https:// or single-line JS comments)
  for (const file of files) {
    const lines = (await fs.readFile(file, 'utf8')).split('\n')
    lines.forEach((line, idx) => {
      const trimmed = line.trim()
      if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) return
      const withoutUrls = line.replace(/https?:\/\/\S+/g, '')
      if (/\s\/\/\s/.test(withoutUrls)) {
        violations.push(`${path.relative(ROOT, file)}:${idx + 1}: ${trimmed}`)
      }
    })
  }
  assert.deepEqual(violations, [], `Banned "//" dividers in UI copy:\n${violations.join('\n')}`)
})

test('No banned filler jargon or leaked internal Hermes branding in UI copy', async () => {
  const files = getTsxUiFiles(await walkFiles(SRC_DIR, ['.tsx']))
  const banned = [
    /\bStudio Dossiers?\b/i,
    /\bDossier\s*\d*/i,
    /\bCraft meets\b/i,
    /\bHermesStack\b/i,
    /\bHermes\b/i,
    /\bAI harness\b/i,
    /\bconnects? your website updates\b/i,
  ]
  const violations = []
  for (const file of files) {
    const lines = (await fs.readFile(file, 'utf8')).split('\n')
    lines.forEach((line, idx) => {
      const trimmed = line.trim()
      if (
        trimmed.startsWith('//') ||
        trimmed.startsWith('/*') ||
        trimmed.startsWith('*') ||
        trimmed.startsWith('import ') ||
        trimmed.startsWith('export function ') ||
        trimmed.includes('id="hermes-stack"') ||
        trimmed.includes('hermes-agent.svg')
      ) {
        return
      }
      for (const re of banned) {
        if (re.test(line)) {
          violations.push(`${path.relative(ROOT, file)}:${idx + 1} matched ${re}: ${trimmed}`)
        }
      }
    })
  }
  assert.deepEqual(violations, [], `Banned jargon/internal names found:\n${violations.join('\n')}`)
})
