// Markdown is the only source. This script never writes to docs/.
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
const root = fileURLToPath(new URL('../', import.meta.url))
const dir = path.join(root, 'docs/applicants')
const decode = s => s.replace(/&#(x[0-9a-f]+|\d+);/gi, (_, n) => String.fromCodePoint(n[0].toLowerCase() === 'x' ? parseInt(n.slice(1), 16) : Number(n))).replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&')
const parsed = []
for (const file of (await readdir(dir)).sort()) {
  if (!file.endsWith('.md') || file === 'index.md') continue
  const id = file.slice(0, -3)
  const raw = await readFile(path.join(dir, file), 'utf8')
  const fields = {}
  // Preserve the existing HTML-based Markdown pages as well as plain ## headings.
  const htmlSections = [...raw.matchAll(/<section class="original-field"[^>]*>[\s\S]*?<h2[^>]*>([\s\S]*?) <a [\s\S]*?<div class="original-value">([\s\S]*?)<\/div>[\s\S]*?<\/section>/g)]
  for (const m of htmlSections) fields[decode(m[1])] = decode(m[2])
  if (!htmlSections.length) {
    for (const m of raw.matchAll(/^## (.+)\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)) {
      fields[m[1].replace(/\r$/, '')] = m[2].replace(/^\r?\n/, '').replace(/\r?\n$/, '')
    }
  }
  const title = raw.match(/^title:\s*(.+)$/m)?.[1]?.replace(/^["']|["']$/g, '') || raw.match(/^# (.+)$/m)?.[1] || id
  parsed.push({ id, title, fields, searchText: Object.values(fields).join('\n') || raw })
}
const headers = [...new Map(parsed.flatMap(c => Object.keys(c.fields)).map(h => [h.replace(/\s/g, ''), h])).values()]
const canonical = new Map(headers.map(h => [h.replace(/\s/g, ''), h]))
const cases = parsed.map(c => {
  const fields = Object.fromEntries(headers.map(h => [h, '']))
  for (const [h, value] of Object.entries(c.fields)) fields[canonical.get(h.replace(/\s/g, '')) || h] = value
  return { ...c, fields }
})
await mkdir(path.join(root, 'data'), { recursive: true })
const target = path.join(root, 'data/cases-view.json')
const output = JSON.stringify({ headers, cases }, null, 2) + '\n'
let existing = ''
try { existing = await readFile(target, 'utf8') } catch {}
if (existing !== output) await writeFile(target, output)
console.log(`Indexed ${cases.length} Markdown cases; no Markdown files changed.`)
