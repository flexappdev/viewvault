'use client'
import { Lock } from 'lucide-react'
import type { Item } from '../types'
import { CATEGORIES } from '../lib/data'
import { SpreadView } from './Spread'

interface Props {
  item: Item
  onOpen: () => void
  isActive: boolean
}

export function ScrollCard({ item, onOpen, isActive }: Props) {
  const cat = CATEGORIES.find(c => c.id === item.c)

  return (
    <div
      onClick={onOpen}
      style={{
        height: 'calc(100dvh - 148px)',
        background: 'var(--card)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Background art */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.15,
        filter: 'blur(2px)', pointerEvents: 'none',
      }}>
        <SpreadView spread={item.v} />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%', padding: '20px 24px' }}>
        {/* Category chip */}
        <div style={{ marginBottom: 12 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'var(--muted)', borderRadius: 20, padding: '4px 12px',
            fontSize: 13, color: 'var(--muted-fg)',
          }}>
            {cat?.emoji} {cat?.label}
          </span>
        </div>

        {/* Title */}
        <h2 style={{
          fontFamily: 'Instrument Serif, serif',
          fontSize: 'clamp(28px, 6vw, 48px)',
          lineHeight: 1.1,
          color: 'var(--fg)',
          marginBottom: 12,
        }}>
          {item.t}
        </h2>

        {/* Subtitle */}
        <p style={{ fontSize: 16, color: 'var(--muted-fg)', marginBottom: 8 }}>
          {item.s}
        </p>

        {/* Hook */}
        <p style={{ fontSize: 14, color: 'var(--muted-fg)', fontStyle: 'italic', flex: 1 }}>
          {item.hook}
        </p>

        {/* Lock overlay */}
        {!item.free && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            background: 'rgba(12,10,9,0.6)',
            backdropFilter: 'blur(4px)',
            zIndex: 2,
          }}>
            <Lock size={40} color="var(--primary)" />
            <p style={{ marginTop: 8, color: 'var(--muted-fg)', fontSize: 14 }}>Tap to unlock</p>
          </div>
        )}

        {/* CTA */}
        <div style={{ textAlign: 'center', paddingBottom: 8, paddingTop: 8, zIndex: 3, position: 'relative' }}>
          <span style={{ color: 'var(--primary)', fontSize: 14, fontWeight: 600 }}>
            Tap for more →
          </span>
        </div>
      </div>
    </div>
  )
}
