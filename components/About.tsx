'use client'
import { X } from 'lucide-react'
import { META } from '../lib/data'

interface Props {
  onClose: () => void
}

export function About({ onClose }: Props) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'var(--bg)', overflow: 'auto',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 20px', borderBottom: '1px solid var(--border)',
      }}>
        <h2 style={{ fontFamily: 'Instrument Serif, serif', fontSize: 22, color: 'var(--fg)' }}>
          About ViewVault
        </h2>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted-fg)' }}>
          <X size={22} />
        </button>
      </div>

      <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <section>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg)', marginBottom: 8 }}>What is ViewVault?</h3>
          <p style={{ fontSize: 15, color: 'var(--muted-fg)', lineHeight: 1.6 }}>
            A curated directory of the 100 most-watched videos in YouTube history — with context, data, and insight for each.
          </p>
        </section>

        <section>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg)', marginBottom: 8 }}>Source</h3>
          <p style={{ fontSize: 15, color: 'var(--muted-fg)', lineHeight: 1.6 }}>
            {META.source}
          </p>
        </section>

        <section>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg)', marginBottom: 8 }}>Pricing</h3>
          <p style={{ fontSize: 15, color: 'var(--muted-fg)', lineHeight: 1.6 }}>
            The first video in each category is free. Full access is available for ${META.pricing.day} (day pass) or via the ArtefaiPass at £{META.pricing.passMonthly}/month.
          </p>
        </section>

        <section>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg)', marginBottom: 8 }}>ArtefaiPass</h3>
          <p style={{ fontSize: 15, color: 'var(--muted-fg)', lineHeight: 1.6 }}>
            A single subscription that unlocks ViewVault and every other app in the Artefai fleet. £7/month.
          </p>
        </section>
      </div>
    </div>
  )
}
