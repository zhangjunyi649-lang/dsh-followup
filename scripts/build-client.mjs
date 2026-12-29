import { build } from 'esbuild'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const result = await build({
  absWorkingDir: root,
  entryPoints: ['src/client.jsx'],
  bundle: true,
  format: 'iife',
  globalName: '__dshFollowupClientFactory',
  platform: 'browser',
  target: 'es2022',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  write: false,
  legalComments: 'none',
})

const bundle = result.outputFiles[0].text
const wrapper = [
  'window.__ModuleLoader__.load({',
  '  id: "@zhangjunyi649-lang/dsh-followup",',
  '  factory(require) {',
  '    const React = require("react");',
  bundle.trimEnd(),
  '    return __dshFollowupClientFactory.createPlugin(React);',
  '  },',
  '});',
  '',
].join('\n')

await mkdir(resolve(root, '.build'), { recursive: true })
await writeFile(resolve(root, 'client.js'), wrapper, 'utf8')

// Keep a readable copy out of the deliverable for debugging the bundle wrapper.
await writeFile(resolve(root, '.build', 'client.iife.js'), bundle, 'utf8')
console.log(`Built client.js (${wrapper.length} bytes)`)
