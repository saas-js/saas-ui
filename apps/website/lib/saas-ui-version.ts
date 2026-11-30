import pkg from '../../../packages/saas-ui-react/package.json'

/**
 * Current @saas-ui/react version line, e.g. `3.0.x` or `3.1.x-rc`.
 * Read from the workspace package so the version menu follows releases.
 */
export const saasUiVersion = (() => {
  const [, major, minor, pre] =
    pkg.version.match(/^(\d+)\.(\d+)\.\d+(?:-([a-z]+))?/) ?? []
  if (!major) return pkg.version
  return `${major}.${minor}.x${pre ? `-${pre}` : ''}`
})()
