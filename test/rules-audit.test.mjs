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
    '.agents/agents/qa-manager.md',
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
    /\bDeterministic\b/i,
    /\bfuture-proof\b/i,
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

function stripComments(source, isHtml = false) {
  if (isHtml) {
    return source.replace(/<!--[\s\S]*?-->/g, '')
  }
  let out = ''
  let i = 0
  let quote = null
  while (i < source.length) {
    const ch = source[i]
    const next = source[i + 1]
    if (quote) {
      out += ch
      if (ch === '\\' && i + 1 < source.length) {
        out += next
        i += 2
        continue
      }
      if (ch === quote) quote = null
      i += 1
      continue
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch
      out += ch
      i += 1
      continue
    }
    if (ch === '{' && source.slice(i, i + 3) === '{/*') {
      const end = source.indexOf('*/}', i + 3)
      if (end === -1) break
      out += ' '
      i = end + 3
      continue
    }
    if (ch === '/' && next === '*') {
      const end = source.indexOf('*/', i + 2)
      if (end === -1) break
      out += ' '
      i = end + 2
      continue
    }
    if (ch === '/' && next === '/') {
      const end = source.indexOf('\n', i + 2)
      if (end === -1) break
      out += '\n'
      i = end + 1
      continue
    }
    out += ch
    i += 1
  }
  return out
}

function skipJsxOpenTag(source, startIdx) {
  let i = startIdx
  let braceDepth = 0
  let quote = null
  while (i < source.length) {
    const ch = source[i]
    if (quote) {
      if (ch === '\\') {
        i += 2
        continue
      }
      if (ch === quote) quote = null
      i += 1
      continue
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch
      i += 1
      continue
    }
    if (ch === '{') {
      braceDepth += 1
      i += 1
      continue
    }
    if (ch === '}') {
      braceDepth = Math.max(0, braceDepth - 1)
      i += 1
      continue
    }
    if (ch === '>' && braceDepth === 0) {
      return i
    }
    i += 1
  }
  return -1
}

function extractUiCopySegments(source, isHtml = false) {
  const cleaned = stripComments(source, isHtml)
  const segments = []

  if (isHtml) {
    for (const m of cleaned.matchAll(/<title[^>]*>([\s\S]*?)<\/title>/gi)) {
      const text = m[1].replace(/\s+/g, ' ').trim()
      if (text) segments.push(text)
    }
    for (const m of cleaned.matchAll(/<meta\b[^>]*\bcontent="([^"]+)"[^>]*>/gi)) {
      const text = m[1].replace(/\s+/g, ' ').trim()
      if (text && /\s/.test(text)) segments.push(text)
    }
    return segments
  }

  // 1) Rendered JSX text inside copy-bearing HTML elements (ignoring JS {...} expressions & nested tags)
  const copyTagRe = /<(p|h[1-6]|li|span|strong|small|blockquote|button|a|b|figcaption|label|td|th|dt|dd)(?=[\s>/])/g
  let match
  while ((match = copyTagRe.exec(cleaned)) !== null) {
    const tag = match[1]
    const openEnd = skipJsxOpenTag(cleaned, match.index + tag.length + 1)
    if (openEnd === -1) continue
    if (cleaned[openEnd - 1] === '/') continue

    let i = openEnd + 1
    let depth = 1
    let braceDepth = 0
    let textBuf = ''

    while (i < cleaned.length && depth > 0) {
      const ch = cleaned[i]
      if (braceDepth > 0) {
        if (ch === "'" || ch === '"' || ch === '`') {
          const q = ch
          i += 1
          while (i < cleaned.length) {
            if (cleaned[i] === '\\') {
              i += 2
              continue
            }
            if (cleaned[i] === q) {
              i += 1
              break
            }
            i += 1
          }
          continue
        }
        if (ch === '{') braceDepth += 1
        else if (ch === '}') braceDepth -= 1
        i += 1
        continue
      }
      if (ch === '{') {
        braceDepth = 1
        textBuf += ' '
        i += 1
        continue
      }
      if (ch === '<') {
        if (cleaned.slice(i, i + tag.length + 3) === `</${tag}>`) {
          depth -= 1
          i += tag.length + 3
          continue
        }
        const nestedOpen = cleaned.slice(i).match(new RegExp(`^<${tag}(?=[\\s>/])`))
        if (nestedOpen) {
          const endIdx = skipJsxOpenTag(cleaned, i + tag.length + 1)
          if (endIdx === -1) break
          if (cleaned[endIdx - 1] !== '/') depth += 1
          textBuf += ' '
          i = endIdx + 1
          continue
        }
        const anyTagEnd = skipJsxOpenTag(cleaned, i + 1)
        if (anyTagEnd === -1) break
        textBuf += ' '
        i = anyTagEnd + 1
        continue
      }
      textBuf += ch
      i += 1
    }

    const normalized = textBuf.replace(/\s+/g, ' ').trim()
    if (normalized) segments.push(normalized)
  }

  // 2) Natural-language string literals (data arrays, quotes, aria-labels, placeholders)
  let i = 0
  while (i < cleaned.length) {
    const ch = cleaned[i]
    if (ch === "'" || ch === '"') {
      const quote = ch
      const before = cleaned.slice(Math.max(0, i - 24), i)
      const skipAttr = /(?:import\s+[\s\S]*from\s*|className=|href=|src=|viewBox=|d=|type=|role=|id=)$/.test(
        before,
      )
      i += 1
      let buf = ''
      while (i < cleaned.length) {
        if (cleaned[i] === '\\' && i + 1 < cleaned.length) {
          buf += cleaned[i + 1]
          i += 2
          continue
        }
        if (cleaned[i] === quote) {
          i += 1
          break
        }
        buf += cleaned[i]
        i += 1
      }
      const normalized = buf.replace(/\s+/g, ' ').trim()
      if (!skipAttr && normalized && /\s/.test(normalized)) {
        segments.push(normalized)
      }
      continue
    }
    i += 1
  }

  return segments
}

test('No forbidden framing ("runs alongside", "runs in parallel", "risky replacement", "glitch") in index.html or src/', async () => {
  const files = [path.join(ROOT, 'index.html'), ...(await walkFiles(SRC_DIR, ['.tsx']))]
  const banned = [
    /\bruns?\s+(alongside|in\s+parallel)\b/i,
    /\bparallel\s+setup\b/i,
    /\brisky\s+(replacement|rip-and-replace)\b/i,
    /\brip-and-replace\b/i,
    /\bglitch\b/i,
    /\bbloated\b/i,
    /\bpaying out the nose\b/i,
    /\bbarely use\b/i,
    /\bveteran team members\b/i,
    /\balt-tabbing\b/i,
    /\bhands on the keyboard\b/i,
  ]
  const violations = []

  for (const file of files) {
    const isHtml = file.endsWith('.html')
    const raw = await fs.readFile(file, 'utf8')
    const cleaned = stripComments(raw, isHtml).replace(/\s+/g, ' ')
    for (const re of banned) {
      const m = cleaned.match(re)
      if (m) {
        violations.push(`${path.relative(ROOT, file)} matched ${re}: "${m[0]}"`)
      }
    }
  }
  assert.deepEqual(violations, [], `Forbidden framing found in UI copy:\n${violations.join('\n')}`)
})

test('No "if-then" conditional phrasing in rendered UI copy across index.html and src/', async () => {
  const files = [path.join(ROOT, 'index.html'), ...(await walkFiles(SRC_DIR, ['.tsx']))]
  const conditionalPatterns = [
    /(?:^|[.!?]\s+|["'\u201C\u2018])If\s+[A-Za-z]/,
    /,\s+if\s+[A-Za-z]/i,
    /\bif\s+[^.!?;\n]{1,100}\bthen\b/i,
  ]
  const violations = []

  for (const file of files) {
    const isHtml = file.endsWith('.html')
    const raw = await fs.readFile(file, 'utf8')
    const segments = extractUiCopySegments(raw, isHtml)
    const seen = new Set()
    for (const seg of segments) {
      for (const re of conditionalPatterns) {
        if (re.test(seg) && !seen.has(seg)) {
          seen.add(seg)
          violations.push(`${path.relative(ROOT, file)} matched ${re}: "${seg}"`)
        }
      }
    }
  }
  assert.deepEqual(
    violations,
    [],
    `Conditional "if-then" phrasing found in UI copy:\n${violations.join('\n')}`,
  )
})

test('No fake scarcity or capacity-cap phrases in index.html or non-AboutPage TSX files', async () => {
  const allTsx = getTsxUiFiles(await walkFiles(SRC_DIR, ['.tsx']))
  // NOTE: src/pages/AboutPage.tsx is intentionally excluded ONLY from this scarcity/fluff check
  // because the user explicitly asked to leave AboutPage.tsx untouched for now.
  const files = [
    path.join(ROOT, 'index.html'),
    ...allTsx.filter((f) => path.relative(ROOT, f) !== path.join('src', 'pages', 'AboutPage.tsx')),
  ]
  const banned = [
    /\bsmall\s+roster\b/i,
    /\bfew\s+more\s+partners\b/i,
    /\bthousands\s+of\s+generic\s+accounts\b/i,
    /\bbuilt\s+my\s+life\s+around\b/i,
  ]
  const violations = []

  for (const file of files) {
    const isHtml = file.endsWith('.html')
    const raw = await fs.readFile(file, 'utf8')
    const cleaned = stripComments(raw, isHtml).replace(/\s+/g, ' ')
    for (const re of banned) {
      const m = cleaned.match(re)
      if (m) {
        violations.push(`${path.relative(ROOT, file)} matched ${re}: "${m[0]}"`)
      }
    }
  }
  assert.deepEqual(
    violations,
    [],
    `Banned fake scarcity / capacity-cap phrases found:\n${violations.join('\n')}`,
  )
})

test('No <em> tags anywhere in TSX UI files (italic emphasis ban)', async () => {
  const files = getTsxUiFiles(await walkFiles(SRC_DIR, ['.tsx']))
  const violations = []
  const emTagRe = /<em(?:\s[^>]*)?>/gi

  for (const file of files) {
    const cleaned = stripComments(await fs.readFile(file, 'utf8'), false)
    const matches = cleaned.match(emTagRe)
    if (matches) {
      violations.push(`${path.relative(ROOT, file)}: ${matches.length} <em> tag(s) found`)
    }
  }
  assert.deepEqual(violations, [], `Banned <em> tags found in TSX UI files:\n${violations.join('\n')}`)
})
