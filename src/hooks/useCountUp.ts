import { useEffect, useRef, useState } from 'react'

export function useCountUp(
  end: number,
  duration = 1200,
  enabled = true,
  decimals = 0,
): number {
  const [value, setValue] = useState(0)
  const frameRef = useRef<number>(0)
  const startTimeRef = useRef<number | null>(null)

  useEffect(() => {
    if (!enabled) {
      setValue(0)
      return
    }

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * end

      setValue(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.floor(current))

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }

    startTimeRef.current = null
    frameRef.current = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(frameRef.current)
  }, [end, duration, enabled, decimals])

  return value
}
