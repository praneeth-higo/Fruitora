import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

function useMotionAccess() {
  const prefersReducedMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const updateMobile = () => {
      setIsMobile(mediaQuery.matches)
    }

    updateMobile()
    mediaQuery.addEventListener('change', updateMobile)

    return () => mediaQuery.removeEventListener('change', updateMobile)
  }, [])

  return {
    prefersReducedMotion,
    canAnimate: !prefersReducedMotion,
    canParallax: !prefersReducedMotion && !isMobile,
    isMobile,
  }
}

export default useMotionAccess
