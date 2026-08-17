'use client'
import { Lock } from 'lucide-react'
import type { Item } from '../types'
import { CATEGORIES } from '../lib/data'

interface Props {
  items: Item[]
  onOpen: (id: number) => void
}

export function ListView({ items, onOpen }: Props) {
  return (
    <div style={{
      overflowY: 'auto',
      height: 'calc(100dvh - 148px)',
    }}>
      {items.map((item, idx) => {
        const cat = CATEGORIES.find(c => c.id === item.c)
        return (
          <div key={item.id}>
            <div
              onClick={() => onOpen(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '14px 20px',
                cursor: 'pointer',
              }}
            >
              {/* Rank */}
              <span style={{
                fontSize: 13, color: 'var(--muted-fg)',
                minWidth: 32, textAlign: 'right', fontFamily: 'JetBrains Mono, monospace',
              }}>
                {String(idx + 1).padStart(2, '0')}
              </span>

              {/* Emoji */}
              <span style={{ fontSize: 20 }}>{cat?.emoji}</span>

              {/* Title & Subtitle */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 15, fontWeight: 600, color: 'var(--fg)',
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                }}>
                  {item.t}
                </div>
                <div style={{
                  fontSize: 13, color: 'var(--muted-fg)',
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                }}>
                  {item.s}
                </div>
              </div>

              {/* Lock */}
              {!item.free && <Lock size={16} color="var(--muted-fg)" />}
            </div>
            <div style={{ height: 1, background: 'var(--border)', margin: '0 20px' }} />
          </div>
        )
      })}
    </div>
  )
}
