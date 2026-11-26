import { readdir, rename, rmdir } from 'node:fs/promises'
import { join } from 'node:path'
import preact from '@preact/preset-vite'
import { defineConfig, type Plugin } from 'vite'
// Relative path because the package exports don't expose package.json
import energyLabelPackage from './node_modules/energy-label/package.json' with {
  type: 'json'
}

// GitHub Pages redirects /smartphones to /smartphones/ for smartphones/index.html,
// but serves smartphones.html directly
function flattenPrerenderedRoutes(): Plugin {
  return {
    name: 'flatten-prerendered-routes',
    apply: 'build',
    enforce: 'post',
    async writeBundle({ dir = 'dist' }, bundle) {
      for (const fileName of Object.keys(bundle)) {
        const route = /^(.+)\/index\.html$/.exec(fileName)?.[1]
        if (!route) continue

        await rename(join(dir, fileName), join(dir, `${route}.html`))
        if (!(await readdir(join(dir, route))).length) {
          await rmdir(join(dir, route))
        }
      }
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    preact({
      prerender: { enabled: true, renderTarget: '#app' }
    }),
    flattenPrerenderedRoutes()
  ],
  define: {
    __ENERGY_LABEL_VERSION__: JSON.stringify(energyLabelPackage.version)
  }
})
