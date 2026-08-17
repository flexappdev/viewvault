'use client'
import { useState } from 'react'
import { House, Shuffle, Info } from 'lucide-react'
import { useVaultStore } from '../lib/store'
import { ITEMS } from '../lib/data'
import { About } from './About'

export function Footer() {
  const { setCat, setQuery, setOpenId, markViewed } = useVaultStore()
  const [showAbout, setShowAbout] = useState(false)

  function handleRandom() {
    const item = ITEMS[Math.floor(Math.random() * ITEMS.length)]
    setOpenId(item.id)
    markViewed(item.id)
  }

  const tabs = [
    {
      label: 'Home', Icon: House,
      action: () => { setCat(null); setQuery('') },
    },
    { label: 'Random', Icon: Shuffle, action: handleRandom },
    { label: 'About', Icon: Info, action: () => setShowAbout(true) },
  ]

  return (
    <>
      <footer style={{
        position: 'sticky', bottom: 0, zIndex: 50,
        background: 'var(--bg)', borderTop: '1px solid var(--border)',
        height: 56,
        display: 'flex', alignItems: 'center',
      }}>
        {tabs.map(({ label, Icon, action }) => (
          <button
            key={label}
            onClick={action}
            style={{
              flex: 1, background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
              color: 'var(--muted-fg)', padding: '6px 0',
            }}
          >
            <Icon size={20} />
            <span style={{ fontSize: 11 }}>{label}</span>
          </button>
        ))}
      </footer>
      {showAbout && <About onClose={() => setShowAbout(false)} />}
    </>
  )
}
