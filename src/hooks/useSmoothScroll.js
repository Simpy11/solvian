import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap.js'

export function useSmoothScroll() {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis = null

    const updateLenis = (time) => lenis?.raf(time * 1000)

    const stop = () => {
      if (!lenis) return
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      lenis = null
    }

    const syncMotionPreference = () => {
      if (motionPreference.matches) {
        stop()
        return
      }

      if (lenis) return
      lenis = new Lenis({ autoRaf: false })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(updateLenis)
      gsap.ticker.lagSmoothing(0)
    }

    syncMotionPreference()
    motionPreference.addEventListener('change', syncMotionPreference)

    return () => {
      motionPreference.removeEventListener('change', syncMotionPreference)
      stop()
    }
  }, [])
}
