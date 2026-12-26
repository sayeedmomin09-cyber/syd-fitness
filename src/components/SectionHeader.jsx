import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, title, accent, subtitle }) {
  return (
    <motion.div
      className="section-header"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
      <h2 className="section-title">
        {title} {accent && <span>{accent}</span>}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </motion.div>
  );
}
