export function ga(event: string, params: Record<string, unknown> = {}) {
  if (process.env.NODE_ENV === 'development') {
    console.debug('[ga]', event, params)
    return
  }
  if (typeof window === 'undefined' || !process.env.NEXT_PUBLIC_GA_ID) return
  // @ts-expect-error gtag injected by GA script
  window.gtag?.('event', event, params)
}
