'use client'
import { Lock } from 'lucide-react'
import type { Item } from '../types'
import { CATEGORIES } from '../lib/data'
import { SpreadView } from './Spread'

interface Props {
  items: Item[]
  onOpen: (id: number) => void
}

export function GridView({ items, onOpen }: Props) {
  return (
    <div style={{
      padding: '16px',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
      gap: '12px',
      overflowY: 'auto',
      height: 'calc(100dvh - 148px)',
    }}>
      {items.map(item => {
        const cat = CATEGORIES.find(c => c.id === item.c)
        return (
          <div
            key={item.id}
            onClick={() => onOpen(item.id)}
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
              cursor: 'pointer',
              position: 'relative',
              transition: 'border-color 0.15s',
            }}
          >
            {/* Thumbnail */}
            <div style={{ position: 'relative', background: 'var(--muted)' }}>
              <div style={{ opacity: 0.5 }}>
                <SpreadView spread={item.v} />
              </div>
              {!item.free && (
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(12,10,9,0.5)',
                }}>
                  <Lock size={20} color="var(--primary)" />
                </div>
              )}
            </div>

            {/* Info */}
            <div style={{ padding: '8px 10px' }}>
              <div style={{ fontSize: 11, color: 'var(--muted-fg)', marginBottom: 4 }}>
                {cat?.emoji} {cat?.label}
              </div>
              <div style={{
                fontSize: 13, fontWeight: 600,
                color: 'var(--fg)',
                lineHeight: 1.3,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}>
                {item.t}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
