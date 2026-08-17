'use client'
import { useVaultStore } from '../lib/store'
import type { Category } from '../types'

interface Props {
  categories: Category[]
}

export function Landing({ categories }: Props) {
  const { setCat } = useVaultStore()

  return (
    <div style={{
      minHeight: 'calc(100dvh - 148px)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px', textAlign: 'center',
    }}>
      {/* Monogram */}
      <div style={{
        width: 80, height: 80, background: 'var(--primary)',
        borderRadius: 20, fontSize: 32, fontWeight: 700,
        color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 24,
      }}>
        VV
      </div>

      {/* Title */}
      <h1 style={{
        fontFamily: 'Instrument Serif, serif',
        fontSize: 'clamp(36px, 8vw, 64px)',
        color: 'var(--fg)', marginBottom: 12,
      }}>
        ViewVault
      </h1>

      {/* Tagline */}
      <p style={{
        fontSize: 18, color: 'var(--muted-fg)',
        maxWidth: 360, lineHeight: 1.5, marginBottom: 32,
      }}>
        The 100 biggest videos in YouTube history
      </p>

      {/* CTA */}
      <button
        onClick={() => setCat(null)}
        style={{
          background: 'var(--primary)', color: 'var(--primary-fg)',
          border: 'none', borderRadius: 'var(--radius)',
          padding: '14px 32px', fontSize: 16, fontWeight: 600,
          cursor: 'pointer', marginBottom: 40,
        }}
      >
        Browse the archive
      </button>

      {/* Category chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setCat(cat.id)}
            style={{
              background: 'var(--card)', border: '1px solid var(--border)',
              borderRadius: 20, padding: '6px 14px', fontSize: 14,
              color: 'var(--muted-fg)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>
    </div>
  )
}
