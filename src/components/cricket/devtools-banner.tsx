'use client'

import { useEffect } from 'react'

export function DevtoolsBanner() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // 1. Clean APL 2026 announcement in console (No CSS box glitches)
    const runCleanBanner = () => {
      try {
        const print = new Function(`
          try {
            console.clear();
            console.log(
              '%cAPL 2026',
              'font-size: 54px; font-weight: 900; color: #7A1426; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; letter-spacing: 2px;'
            );
            console.log(
              '%cAlliance Premier League • Official Scoring Portal',
              'font-size: 14px; font-weight: 600; color: #6B7280; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin-top: 4px;'
            );
          } catch {}
        `)
        print()
      } catch {}
    }

    runCleanBanner()
  }, [])

  return null
}
