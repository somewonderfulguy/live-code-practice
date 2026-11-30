import { createRequire } from 'node:module'
import { dirname, extname, isAbsolute, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readdir, rm, writeFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'

const folder = dirname(fileURLToPath(import.meta.url))
const repo = resolve(folder, '../..')
const groups = ['data-transformations', 'algorithms', 'data-structures', 'async', 'patterns', 'utilities', 'react']
const [mode = 'reference', selector] = process.argv.slice(2)
const registry = new Map()

for (const group of groups) {
  const location = join(folder, group, 'checks.mjs')
  if (!existsSync(location)) continue
  const { default: checks } = await import(pathToFileURL(location).href)
  for (const [name, entry] of Object.entries(checks)) {
    registry.set(`${group}/${name}`, {
      ...entry, name, registry: location,
      practice: join(folder, group, entry.file ?? `${name}.ts`),
      reference: join(folder, group, entry.reference ?? `${name}.resolved.ts`),
    })
  }
}
const typeNames = (await readdir(join(folder, 'typescript/checks')))
  .filter((name) => name.endsWith('.check.ts')).map((name) => name.replace('.check.ts', ''))
const names = [...registry.keys(), ...typeNames.map((name) => `typescript/${name}`)]

function usage() {
  console.log('Focused practice checks (from the repository root):')
  console.log('  node src/practice/check.mjs reference [group[/exercise]]')
  console.log('  node src/practice/check.mjs practice <group/exercise>')
  console.log('  node src/practice/check.mjs --help')
  console.log('\nPractice mode checks only your selected exercise. Reference mode checks the answer key.')
  console.log(names.map((name) => `  ${name}`).join('\n'))
}

if (mode === '--help' || mode === '-h') {
  usage()
} else if (!['practice', 'reference'].includes(mode) || process.argv.length > 4 ||
  (mode === 'practice' && (!selector || !names.includes(selector))) ||
  (selector && !names.some((name) => name === selector || name.startsWith(`${selector}/`)))) {
  usage()
  process.exitCode = 2
} else {
  let temporary
  const scratch = join(repo, 'node_modules/.tmp')
  try {
    const require = createRequire(import.meta.url)
    const ts = require('typescript')
    const selected = [...registry].filter(([name]) => !selector || name === selector || name.startsWith(`${selector}/`))
    let passed = 0
    if (selected.length) {
      await mkdir(scratch, { recursive: true })
      temporary = await mkdtemp(join(scratch, 'practice-'))
      await writeFile(join(temporary, 'package.json'), '{"type":"module"}\n')
      const options = {
        target: ts.ScriptTarget.ES2023,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        jsx: ts.JsxEmit.ReactJSX,
        lib: ['lib.es2023.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
        types: ['node', 'react', 'react-dom'],
        strict: true,
        noUncheckedIndexedAccess: true,
        exactOptionalPropertyTypes: true,
        skipLibCheck: true,
        esModuleInterop: true,
        noEmitOnError: true,
        rootDir: folder,
        outDir: temporary,
      }
      const files = selected.map(([, entry]) => entry[mode])
      const program = ts.createProgram(files, options)
      const diagnostics = ts.getPreEmitDiagnostics(program)
      if (diagnostics.length) {
        console.error(ts.formatDiagnosticsWithColorAndContext(diagnostics, {
          getCanonicalFileName: (name) => name,
          getCurrentDirectory: () => repo,
          getNewLine: () => '\n',
        }))
        throw new Error(`${mode}: type checks failed.`)
      }
      const emitted = program.emit()
      if (emitted.emitSkipped) throw new Error('TypeScript skipped emitting the selected exercises.')
      console.log(`${mode}: strict type checks passed (${selected.length} exercises).`)
      for (const [name, entry] of selected) {
        const source = relative(folder, entry[mode])
        const output = join(temporary, source.slice(0, -extname(source).length) + '.js')
        const result = spawnSync(process.execPath, [join(folder, '_checks/worker.mjs'), entry.registry, entry.name, output], {
          cwd: repo, encoding: 'utf8', timeout: 10_000, maxBuffer: 2 * 1024 * 1024,
        })
        if (result.status === 0 && !result.error) {
          passed += 1
          console.log(`PASS ${name}`)
        } else {
          if (result.stdout) console.error(result.stdout.trimEnd())
          if (result.stderr) console.error(result.stderr.trimEnd())
          console.error(`FAIL ${name}${result.error ? `: ${result.error.message}` : ''}`)
          process.exitCode = 1
        }
      }
    }
    const selectedTypes = typeNames.filter((name) => !selector || selector === 'typescript' || selector === `typescript/${name}`)
    if (selectedTypes.length) {
      const args = [join(folder, 'typescript/check.mjs'), mode]
      if (selectedTypes.length === 1) args.push(selectedTypes[0])
      const result = spawnSync(process.execPath, args, { cwd: repo, encoding: 'utf8', timeout: 60_000 })
      if (result.stdout) console.log(result.stdout.trimEnd())
      if (result.stderr) console.error(result.stderr.trimEnd())
      if (result.status === 0 && !result.error) passed += selectedTypes.length
      else process.exitCode = 1
    }
    console.log(`${mode}: ${passed}/${selected.length + selectedTypes.length} exercises passed.`)
    if (process.exitCode && mode === 'practice') {
      console.error('Unfinished starters are expected to fail. Implement this exercise, then rerun its practice check.')
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  } finally {
    if (temporary) {
      const child = relative(scratch, temporary)
      if (child && !child.startsWith('..') && !isAbsolute(child)) {
        await rm(temporary, { recursive: true, force: true })
      }
    }
  }
}
