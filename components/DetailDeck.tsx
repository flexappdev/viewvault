'use client'
import { useEffect, useState, useRef } from 'react'
import { X, Lock, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Item } from '../types'
import { SpreadView } from './Spread'
import { useVaultStore } from '../lib/store'

interface Props {
  item: Item
  items: Item[]
  onClose: () => void
}

type Slide = 'story' | 'visual' | 'facts' | 'more' | 'paywall'

function getSlides(item: Item): Slide[] {
  if (item.free) return ['story', 'visual', 'facts', 'more']
  return ['visual', 'paywall']
}

export function DetailDeck({ item, items, onClose }: Props) {
  const { setOpenId, markViewed } = useVaultStore()
  const [slide, setSlide] = useState(0)
  const slides = getSlides(item)
  const touchStartX = useRef(0)
  const touchStartY = useRef(0)

  useEffect(() => {
    setSlide(0)
  }, [item.id])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') nextSlide()
      if (e.key === 'ArrowLeft') prevSlide()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  })

  function nextSlide() {
    if (slide < slides.length - 1) {
      setSlide(slide + 1)
    } else {
      // Continuous: open next item
      const idx = items.findIndex(i => i.id === item.id)
      const nextItem = items[(idx + 1) % items.length]
      if (nextItem) {
        setOpenId(nextItem.id)
        markViewed(nextItem.id)
      }
    }
  }

  function prevSlide() {
    if (slide > 0) setSlide(slide - 1)
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const dx = e.changedTouches[0].clientX - touchStartX.current
    const dy = e.changedTouches[0].clientY - touchStartY.current
    if (Math.abs(dy) > Math.abs(dx) && dy > 60) {
      onClose()
      return
    }
    if (Math.abs(dx) > 40) {
      if (dx < 0) nextSlide()
      else prevSlide()
    }
  }

  function handleTap(e: React.MouseEvent) {
    const x = e.clientX
    const w = window.innerWidth
    if (x < w * 0.2) prevSlide()
    else if (x > w * 0.8) nextSlide()
  }

  const currentSlide = slides[slide]
  const relItems = item.rel.map(id => items.find(i => i.id === id)).filter(Boolean) as Item[]

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'var(--bg)',
        display: 'flex', flexDirection: 'column',
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={handleTap}
    >
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 20px',
        borderBottom: '1px solid var(--border)',
      }}>
        <h3 style={{
          fontFamily: 'Instrument Serif, serif',
          fontSize: 18, color: 'var(--fg)',
          flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {item.t}
        </h3>
        <button
          onClick={(e) => { e.stopPropagation(); onClose() }}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted-fg)', marginLeft: 12 }}
        >
          <X size={22} />
        </button>
      </div>

      {/* Slide content */}
      <div style={{ flex: 1, overflow: 'auto', padding: '24px 20px' }}>
        {currentSlide === 'story' && (
          <div>
            <h1 style={{ fontFamily: 'Instrument Serif, serif', fontSize: 32, marginBottom: 8, color: 'var(--fg)' }}>{item.t}</h1>
            <p style={{ fontSize: 16, color: 'var(--muted-fg)', marginBottom: 20 }}>{item.s}</p>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--fg)' }}>{item.b}</p>
          </div>
        )}
        {currentSlide === 'visual' && (
          <div style={{ filter: item.free ? undefined : 'blur(8px)', opacity: item.free ? 1 : 0.4 }}>
            <SpreadView spread={item.v} />
          </div>
        )}
        {currentSlide === 'facts' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {item.facts.map((fact, i) => (
              <div key={i} style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '20px 24px',
                fontSize: 18, fontWeight: 600, color: 'var(--fg)',
              }}>
                {fact}
              </div>
            ))}
          </div>
        )}
        {currentSlide === 'more' && (
          <div>
            <p style={{ fontSize: 15, color: 'var(--primary)', fontStyle: 'italic', marginBottom: 24 }}>{item.hook}</p>
            <h4 style={{ fontSize: 14, color: 'var(--muted-fg)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Related
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {relItems.map(rel => (
                <div
                  key={rel.id}
                  onClick={(e) => { e.stopPropagation(); setOpenId(rel.id); markViewed(rel.id) }}
                  style={{
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)',
                    padding: '14px 16px',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--fg)' }}>{rel.t}</div>
                  <div style={{ fontSize: 13, color: 'var(--muted-fg)' }}>{rel.s}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        {currentSlide === 'paywall' && (
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', minHeight: 300, gap: 20, textAlign: 'center',
          }}>
            <Lock size={48} color="var(--primary)" />
            <h2 style={{ fontFamily: 'Instrument Serif, serif', fontSize: 28, color: 'var(--fg)' }}>
              Unlock ViewVault
            </h2>
            <p style={{ fontSize: 15, color: 'var(--muted-fg)', maxWidth: 300 }}>
              Get the full story, visual, and facts for all 100 videos.
            </p>
            <button style={{
              background: 'var(--primary)', color: 'var(--primary-fg)',
              border: 'none', borderRadius: 'var(--radius)',
              padding: '14px 32px', fontSize: 16, fontWeight: 600, cursor: 'pointer',
              width: '100%', maxWidth: 300,
            }}>
              $1 Day Pass
            </button>
            <button style={{
              background: 'var(--card)', color: 'var(--fg)',
              border: '1px solid var(--border)', borderRadius: 'var(--radius)',
              padding: '14px 32px', fontSize: 16, fontWeight: 600, cursor: 'pointer',
              width: '100%', maxWidth: 300,
            }}>
              ArtefaiPass £7/mo
            </button>
            <button style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--muted-fg)', fontSize: 14, textDecoration: 'underline',
            }}>
              Sign in
            </button>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{
        padding: '16px 20px',
        borderTop: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16,
      }}>
        <button
          onClick={(e) => { e.stopPropagation(); prevSlide() }}
          style={{
            background: 'var(--muted)', border: 'none', cursor: 'pointer',
            borderRadius: '50%', width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: slide === 0 ? 'var(--muted-fg)' : 'var(--fg)',
          }}
        >
          <ChevronLeft size={18} />
        </button>

        {/* Dots */}
        <div style={{ display: 'flex', gap: 8 }}>
          {slides.map((_, i) => (
            <div key={i} onClick={(e) => { e.stopPropagation(); setSlide(i) }} style={{
              width: i === slide ? 20 : 8, height: 8, borderRadius: 4,
              background: i === slide ? 'var(--primary)' : 'var(--border)',
              cursor: 'pointer', transition: 'all 0.2s',
            }} />
          ))}
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); nextSlide() }}
          style={{
            background: 'var(--muted)', border: 'none', cursor: 'pointer',
            borderRadius: '50%', width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--fg)',
          }}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  )
}
