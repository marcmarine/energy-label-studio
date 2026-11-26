import '@fontsource-variable/geist'
import '@fontsource-variable/plus-jakarta-sans'
import { render } from 'preact'
import { prerender as ssr } from 'preact-iso'
import { App } from './app'
import './index.css'
import { getHeadElements, getPageMeta } from './lib/seo'
import { useEnergyLabelStore } from './lib/useEnergyLabelStore'
import { getTemplateFromPath, initializeSettings } from './lib/utils'

if (typeof window !== 'undefined') {
  initializeSettings()

  // Not hydrate(): saved state can differ from the prerendered HTML
  render(<App />, document.getElementById('app') as HTMLElement)
}

export async function prerender({ url }: { url: string }) {
  // Layout sets it in an effect, which doesn't run when prerendering
  const template = getTemplateFromPath(url)
  if (template) useEnergyLabelStore.getState().setTemplate(template)

  const { html, links } = await ssr(<App />)
  const meta = getPageMeta(url)

  return {
    html,
    links,
    head: { title: meta.title, elements: new Set(getHeadElements(meta)) }
  }
}
