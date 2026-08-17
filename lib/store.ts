'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type View = 'scroller' | 'grid' | 'list'

interface VaultStore {
  theme: 'dark' | 'light'
  view: View
  cat: string | null       // active category filter
  query: string
  seed: number
  openId: number | null    // detail deck open item
  favs: Set<number>
  viewed: Set<number>
  unlocked: boolean        // CC-03 will replace with entitlement
  setTheme: (t: 'dark' | 'light') => void
  setView: (v: View) => void
  setCat: (c: string | null) => void
  setQuery: (q: string) => void
  reroll: () => void
  setOpenId: (id: number | null) => void
  toggleFav: (id: number) => void
  markViewed: (id: number) => void
}

export const useVaultStore = create<VaultStore>()(
  persist(
    (set) => ({
      theme: 'dark',
      view: 'scroller',
      cat: null,
      query: '',
      seed: Math.random(),
      openId: null,
      favs: new Set(),
      viewed: new Set(),
      unlocked: false,
      setTheme: (theme) => set({ theme }),
      setView: (view) => set({ view }),
      setCat: (cat) => set({ cat }),
      setQuery: (query) => set({ query }),
      reroll: () => set({ seed: Math.random() }),
      setOpenId: (openId) => set({ openId }),
      toggleFav: (id) =>
        set((s) => {
          const favs = new Set(s.favs)
          favs.has(id) ? favs.delete(id) : favs.add(id)
          return { favs }
        }),
      markViewed: (id) =>
        set((s) => ({ viewed: new Set(s.viewed).add(id) })),
    }),
    {
      name: 'viewvault:favs',
      partialize: (s) => ({ favs: Array.from(s.favs) }),
      merge: (persisted: unknown, current) => ({
        ...current,
        favs: new Set((persisted as { favs?: number[] })?.favs ?? []),
      }),
    }
  )
)
