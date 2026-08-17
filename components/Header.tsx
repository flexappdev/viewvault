'use client'
import { useState } from 'react'
import { Rows3, LayoutGrid, List, Sun, Moon, Search, X } from 'lucide-react'
import { useVaultStore } from '../lib/store'
import { ga } from '../lib/analytics'
import type { Category } from '../types'

interface Props {
  categories: Category[]
}

export function Header({ categories }: Props) {
  const { theme, view, query, viewed, setTheme, setView, setQuery, reroll, seed } = useVaultStore()
  const [searchOpen, setSearchOpen] = useState(false)

  function handleReroll() {
    reroll()
    ga('reroll', { seed })
  }

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'var(--bg)', borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '0 16px', height: 52,
      }}>
        {/* Monogram */}
        <button
          onClick={handleReroll}
          style={{
            background: 'var(--primary)', color: 'white',
            border: 'none', borderRadius: 8,
            width: 36, height: 36, fontSize: 14, fontWeight: 700,
            cursor: 'pointer', flexShrink: 0,
          }}
        >
          VV
        </button>

        {/* Title */}
        <span style={{
          fontFamily: 'Instrument Serif, serif',
          fontSize: 18, color: 'var(--fg)',
          flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          ViewVault
        </span>

        {/* Viewed pill */}
        {viewed.size > 0 && (
          <span style={{
            background: 'var(--muted)', borderRadius: 12,
            padding: '2px 10px', fontSize: 12, color: 'var(--muted-fg)',
            flexShrink: 0,
          }}>
            {viewed.size} seen
          </span>
        )}

        {/* Search toggle */}
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: searchOpen ? 'var(--primary)' : 'var(--muted-fg)',
            display: 'flex', alignItems: 'center',
          }}
        >
          {searchOpen ? <X size={18} /> : <Search size={18} />}
        </button>

        {/* View switcher */}
        <div style={{ display: 'flex', gap: 4 }}>
          {([
            { v: 'scroller' as const, Icon: Rows3 },
            { v: 'grid' as const, Icon: LayoutGrid },
            { v: 'list' as const, Icon: List },
          ]).map(({ v, Icon }) => (
            <button
              key={v}
              onClick={() => setView(v)}
              style={{
                background: view === v ? 'var(--primary)' : 'none',
                border: 'none', cursor: 'pointer', borderRadius: 6,
                padding: '4px 6px',
                color: view === v ? 'white' : 'var(--muted-fg)',
                display: 'flex', alignItems: 'center',
              }}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>

        {/* Theme toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--muted-fg)', display: 'flex', alignItems: 'center',
          }}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div style={{ padding: '0 16px 12px' }}>
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search videos…"
            style={{
              width: '100%', background: 'var(--muted)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '8px 14px', fontSize: 15, color: 'var(--fg)',
              outline: 'none',
            }}
          />
        </div>
      )}
    </header>
  )
}
