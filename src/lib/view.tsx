import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { ARTIST_COLOUR } from '../art'
import type { Playable } from './catalog'

type ViewMeta = { colour: string; title: string; item?: Playable }
type ViewValue = ViewMeta & { setView: (meta: ViewMeta) => void }

const ViewContext = createContext<ViewValue | null>(null)

// The open page tells the top bar its colour, title and what its play button plays,
// so the bar can take them over once the header scrolls away.
export function ViewProvider({ children }: { children: ReactNode }) {
  const [meta, setView] = useState<ViewMeta>({ colour: ARTIST_COLOUR, title: 'Noah Le Veve' })
  return <ViewContext.Provider value={{ ...meta, setView }}>{children}</ViewContext.Provider>
}

export function useView() {
  const ctx = useContext(ViewContext)
  if (!ctx) throw new Error('useView must be used inside <ViewProvider>')
  return ctx
}

export function useViewMeta(colour: string, title: string, item?: Playable) {
  const { setView } = useView()
  const kind = item?.kind
  const id = item?.id
  useEffect(() => {
    setView({ colour, title, item: kind && id ? { kind, id } : undefined })
  }, [colour, title, kind, id, setView])
}
