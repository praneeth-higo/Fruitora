import { motion, useReducedMotion } from 'framer-motion'

const transition = {
  duration: 0.6,
  ease: [0.25, 0.1, 0.25, 1],
}

function Reveal({ children, className = '', delay = 0, y = 28 }) {
  const shouldReduceMotion = useReducedMotion()
  const MotionDiv = motion.div

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <MotionDiv
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ ...transition, delay }}
    >
      {children}
    </MotionDiv>
  )
}

export default Reveal
