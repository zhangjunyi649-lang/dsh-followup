import { readFile, access } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'))
const locale = JSON.parse(await readFile(resolve(root, 'locale/zh.json'), 'utf8'))

for (const file of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'README.md', 'README.zh.md']) {
  await access(resolve(root, file))
}
for (const file of ['index.js', 'client.js']) {
  execFileSync(process.execPath, ['--check', resolve(root, file)], { stdio: 'inherit' })
}
if (!pkg.name || !pkg.version || !pkg.dsh?.bundle?.patch || !pkg.dsh?.client?.platform) {
  throw new Error('package.json is missing bundle/client wiring')
}
if (!locale.meta?.title || !locale.meta?.description) throw new Error('locale metadata is incomplete')
console.log(`OK ${pkg.name}@${pkg.version}`)
