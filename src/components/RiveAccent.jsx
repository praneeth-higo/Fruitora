import { useMemo } from 'react'
import { useRive, Fit, Layout, Alignment } from '@rive-app/react-canvas'
import useMotionAccess from '../hooks/useMotionAccess'

function RiveAccent({ className = '' }) {
  const { canAnimate } = useMotionAccess()
  const src = import.meta.env.VITE_RIVE_AMBIENT_URL

  const riveParams = useMemo(() => {
    if (!canAnimate || !src) {
      return null
    }

    return {
      src,
      autoplay: true,
      layout: new Layout({
        fit: Fit.Contain,
        alignment: Alignment.Center,
      }),
    }
  }, [canAnimate, src])

  const { RiveComponent } = useRive(riveParams, {
    shouldResizeCanvasToContainer: true,
  })

  if (!src || !RiveComponent) {
    return null
  }

  return <RiveComponent className={className} aria-label="Decorative ambient animation" />
}

export default RiveAccent
