import { useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

/**
 * Hero banner: the starry-night moon & sunflower artwork (public/banner.webp).
 * The image is portrait, so it is cropped to a wide strip centred on the moon/sunflower.
 * It drifts very slowly and shifts gently toward the pointer; static for "reduce motion".
 */
export default function Banner() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [loaded, setLoaded] = useState(false)

  // pointer parallax: -0.5..0.5 → small pixel offsets
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(useTransform(px, [-0.5, 0.5], [14, -14]), { stiffness: 60, damping: 20 })
  const y = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 60, damping: 20 })

  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div className="banner" ref={ref} onPointerMove={move} onPointerLeave={leave}>
      <motion.div className="banner-art" style={reduce ? undefined : { x, y }}>
        <img
          src="/banner.webp"
          alt=""
          decoding="async"
          fetchPriority="high"
          onLoad={() => setLoaded(true)}
          className={`${loaded ? 'is-loaded' : ''} ${reduce ? '' : 'drift'}`}
        />
      </motion.div>
      <span className="banner-shade" aria-hidden="true" />
      <p className="banner-caption">
        <span>~/hosur</span> $ building production web platforms<i className="caret" />
      </p>
    </div>
  )
}
