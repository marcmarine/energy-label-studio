import type { TemplateName } from 'energy-label'
import { useLocation } from 'preact-iso'
import { PRODUCT_ICONS, PRODUCTS, PRODUCTS_DISABLED } from '../lib/constants'
import { useEnergyLabelStore } from '../lib/useEnergyLabelStore'
import { cx, withSearchParams } from '../lib/utils'

export default function Navigation({ isCollapsed }: { isCollapsed: boolean }) {
  const storedTemplate = useEnergyLabelStore((state) => state.template)
  const { url } = useLocation()

  if (isCollapsed)
    return (
      <nav class="flex flex-col gap-1">
        {PRODUCTS.map((product) => (
          <a
            href={withSearchParams(`/${product.key}`, url)}
            class={cx(
              'button size-9 flex place-content-center',
              storedTemplate === product.key &&
                'bg-neutral-200/50 dark:bg-slate-700/20'
            )}
          >
            {PRODUCT_ICONS[product.key as TemplateName]}
          </a>
        ))}
      </nav>
    )

  return (
    <>
      <h2 class="mb-1 px-2 text-xs text-neutral-600 dark:text-slate-400">
        Products
      </h2>
      <nav class="flex flex-col -mx-2">
        {PRODUCTS.map((product) => (
          <a
            href={withSearchParams(`/${product.key}`, url)}
            class={cx(
              'button !px-4 !py-2 !rounded-none text-sm w-full text-left font-medium truncate',
              storedTemplate === product.key &&
                'bg-neutral-200/50 dark:bg-slate-700/20'
            )}
          >
            {product.name}
          </a>
        ))}
        <div class="mb-1 px-4 py-1">
          <span class="p-0.5 font-bold text-[10px] bg-neutral-200 dark:bg-slate-700/80 rounded-xs text-neutral-400/80 dark:text-slate-40 whitespace-nowrap">
            Coming soon
          </span>
        </div>
        {PRODUCTS_DISABLED.map((product) => (
          <a
            href={
              product.disabled
                ? undefined
                : withSearchParams(`/${product.value}`, url)
            }
            aria-disabled={product.disabled}
            class={cx(
              '!px-4 button text-sm w-full text-left font-medium truncate',
              storedTemplate === product.value &&
                'bg-neutral-200/50 dark:bg-slate-700/20',
              product.disabled &&
                'pointer-events-none text-neutral-400 dark:text-slate-600'
            )}
          >
            {product.name}
          </a>
        ))}
      </nav>
    </>
  )
}
