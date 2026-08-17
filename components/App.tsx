'use client'
import { useEffect } from 'react'
import { useVaultStore } from '../lib/store'
import { ITEMS, CATEGORIES } from '../lib/data'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollCard } from './ScrollCard'
import { GridView } from './GridView'
import { ListView } from './ListView'
import { DetailDeck } from './DetailDeck'
import type { Item } from '../types'

export default function App() {
  const { theme, view, cat, query, seed, openId, setOpenId, markViewed } = useVaultStore()

  // Apply theme to html element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Filter + sort items
  let visible: Item[] = ITEMS
  if (cat) visible = visible.filter(i => i.c === cat)
  if (query) {
    const q = query.toLowerCase()
    visible = visible.filter(i => i.t.toLowerCase().includes(q) || i.s.toLowerCase().includes(q))
  }
  // Shuffle by seed
  visible = [...visible].sort((a, b) => {
    const ha = Math.sin(seed * a.id) * 10000
    const hb = Math.sin(seed * b.id) * 10000
    return ha - hb
  })

  const openItem = openId != null ? ITEMS.find(i => i.id === openId) ?? null : null

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <Header categories={CATEGORIES} />
      <main style={{ flex: 1, overflow: 'hidden' }}>
        {view === 'scroller' && (
          <div style={{ height: 'calc(100dvh - 148px)', overflowY: 'scroll', scrollSnapType: 'y mandatory' }}>
            {visible.map(item => (
              <div key={item.id} style={{ scrollSnapAlign: 'start' }}>
                <ScrollCard
                  item={item}
                  isActive={false}
                  onOpen={() => { setOpenId(item.id); markViewed(item.id) }}
                />
              </div>
            ))}
          </div>
        )}
        {view === 'grid' && <GridView items={visible} onOpen={(id) => { setOpenId(id); markViewed(id) }} />}
        {view === 'list' && <ListView items={visible} onOpen={(id) => { setOpenId(id); markViewed(id) }} />}
      </main>
      <Footer />
      {openItem && (
        <DetailDeck item={openItem} items={ITEMS} onClose={() => setOpenId(null)} />
      )}
    </div>
  )
}
