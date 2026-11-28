import { useState } from 'react'
import { Icon } from './Icon'

export function PreviewBadge() {
  const [minimized, setMinimized] = useState(false)

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className="fixed bottom-6 left-6 z-40 flex items-center gap-2 rounded-sm border border-[var(--yellow)]/60 bg-[#141414]/95 px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[var(--yellow)] shadow-lg backdrop-blur-md hover:border-[var(--yellow)]"
      >
        <span className="h-2 w-2 rounded-full bg-[var(--yellow)]" />
        Vista previa
      </button>
    )
  }

  return (
    <aside
      aria-label="Aviso de vista previa"
      className="fixed bottom-6 left-6 z-40 flex max-w-[calc(100vw-108px)] items-center gap-3 rounded-sm border border-[var(--yellow)]/50 bg-[#141414]/95 px-3.5 py-2.5 text-left shadow-xl backdrop-blur-md"
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--yellow)]" />
      <div className="leading-tight">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[var(--yellow)]">
          Propuesta comercial · Demo
        </p>
        <p className="mt-0.5 text-[10px] font-medium text-neutral-300">
          Vista previa por <strong className="font-bold text-white">Lucas Rojas</strong>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setMinimized(true)}
        aria-label="Minimizar etiqueta de vista previa"
        className="ml-1 rounded-sm p-1 text-neutral-400 hover:bg-white/5 hover:text-white"
      >
        <Icon name="x" size={14} />
      </button>
    </aside>
  )
}