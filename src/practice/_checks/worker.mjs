import { pathToFileURL } from 'node:url'

const [registryPath, name, implementationPath] = process.argv.slice(2)
try {
  const { default: registry } = await import(pathToFileURL(registryPath).href)
  const implementation = await import(pathToFileURL(implementationPath).href)
  await registry[name].test(implementation)
} catch (error) {
  console.error(error)
  process.exitCode = 1
}
