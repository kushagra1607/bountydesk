'use client'

import { useEffect } from 'react'

type PostHogClient = {
  init: (key: string, opts: Record<string, unknown>) => void
  capture: (event: string, properties?: Record<string, unknown>) => void
  identify: (distinctId?: string, userProperties?: Record<string, unknown>) => void
}

let cachedClient: PostHogClient | null = null
let loadPromise: Promise<PostHogClient | null> | null = null

function loadPostHog(): Promise<PostHogClient | null> {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY
  if (!key) {
    return Promise.resolve(null)
  }
  if (cachedClient) return Promise.resolve(cachedClient)
  if (!loadPromise) {
    loadPromise = import('posthog-js')
      .then((mod) => {
        const client = mod.default as unknown as PostHogClient
        client.init(key, {
          api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
          person_profiles: 'identified_only',
          capture_pageview: true,
          capture_pageleave: true,
        })
        cachedClient = client
        return client
      })
      .catch(() => null)
  }
  return loadPromise
}

export function captureEvent(event: string, properties?: Record<string, unknown>) {
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return
  void loadPostHog().then((client) => client?.capture(event, properties))
}

export function identifyUser(distinctId: string, properties?: Record<string, unknown>) {
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return
  void loadPostHog().then((client) => client?.identify(distinctId, properties))
}

const INTERACTION_EVENTS = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return

    let triggered = false
    let timer: number | undefined
    let idleId: number | undefined

    const cleanup = () => {
      for (const evt of INTERACTION_EVENTS) {
        window.removeEventListener(evt, run)
      }
      if (idleId !== undefined) {
        const cancel = (
          window as Window & { cancelIdleCallback?: (id: number) => void }
        ).cancelIdleCallback
        cancel?.(idleId)
        idleId = undefined
      }
      if (timer !== undefined) {
        window.clearTimeout(timer)
        timer = undefined
      }
    }

    const run = () => {
      if (triggered) return
      triggered = true
      cleanup()
      void loadPostHog()
    }

    for (const evt of INTERACTION_EVENTS) {
      window.addEventListener(evt, run, { once: true, passive: true })
    }

    const ric = (
      window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      }
    ).requestIdleCallback
    if (typeof ric === 'function') {
      idleId = ric(run, { timeout: 3000 })
    } else {
      timer = window.setTimeout(run, 1500)
    }

    return cleanup
  }, [])

  return <>{children}</>
}
