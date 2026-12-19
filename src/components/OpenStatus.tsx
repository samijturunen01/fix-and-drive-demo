/**
 * Live service status in Finnish time. Computed only in the browser (never prerendered): the server
 * snapshot is "unknown", so hydration matches and the status appears right after it. Updates on
 * every full minute and when the tab becomes visible again (background tabs throttle timers).
 */
import { useMemo, useSyncExternalStore } from 'react'
import { openStatus, type OpenStatus as Status } from '../data/open-status'

const minuteNow = () => Math.floor(Date.now() / 60000)

function subscribe(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>
  const schedule = () => {
    timer = setTimeout(
      () => {
        onChange()
        schedule()
      },
      60000 - (Date.now() % 60000) + 50,
    )
  }
  const onVisible = () => {
    if (document.visibilityState === 'visible') onChange()
  }
  schedule()
  document.addEventListener('visibilitychange', onVisible)
  return () => {
    clearTimeout(timer)
    document.removeEventListener('visibilitychange', onVisible)
  }
}

export function useOpenStatus(): Status | null {
  const minute = useSyncExternalStore(subscribe, minuteNow, () => -1)
  return useMemo(() => (minute < 0 ? null : openStatus(new Date(minute * 60000))), [minute])
}

export function OpenStatusLine({ className = '', tone = 'dark' }: { className?: string; tone?: 'light' | 'dark' }) {
  const status = useOpenStatus()
  const open = status?.state === 'open'
  const dot = open ? 'bg-[#3ccf6e] shadow-[0_0_0_4px_rgb(60_207_110/0.25)]' : tone === 'dark' ? 'bg-white/50' : 'bg-ink/40'
  return (
    <p className={`flex min-h-[1.6em] items-center gap-2.5 ${className}`} aria-live="polite" data-open-status={status?.state ?? 'pending'}>
      {status && (
        <>
          <span className={`inline-block size-2.5 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
          <span>{status.text}</span>
        </>
      )}
    </p>
  )
}
