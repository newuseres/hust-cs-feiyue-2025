import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('../', import.meta.url))
const data = JSON.parse(await readFile(path.join(root, 'data/cases-view.json'), 'utf8'))
assert.equal(new Set(data.cases.map(c => c.id)).size, data.cases.length)
assert.ok(!data.headers.some(h => /^(Timestamp|Username)$|您的姓名|您的学号/.test(h)), 'Dedicated private column found')
for (const c of data.cases) {
  assert.ok(Object.values(c.fields).every(v => typeof v === 'string'))
  await readFile(path.join(root, `docs/applicants/${c.id}.md`), 'utf8')
}
console.log(`Checked ${data.cases.length} Markdown cases; IDs unique, source pages present, dedicated private columns excluded. Prose/contact text is intentionally preserved.`)
