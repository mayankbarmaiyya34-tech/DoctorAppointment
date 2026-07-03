import { motion } from 'framer-motion'

export default function AnimatedButton({ children, className = '', as: Component = 'button', ...props }) {
  return (
    <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="button-wrap">
      <Component className={`btn ${className}`} {...props}>
        {children}
      </Component>
    </motion.div>
  )
}




