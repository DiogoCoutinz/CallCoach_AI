import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-emerald-600 to-emerald-800 py-8">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-white/90 text-sm mb-2">
            © 2025 CallCoach AI — Treina. Melhora. Fecha.
          </p>
          <div className="flex items-center justify-center gap-2 text-white/70 text-xs">
            <span>Feito com</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
              className="text-red-400"
            >
              ♥
            </motion.span>
            <span>em Portugal</span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer

