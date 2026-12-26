import { motion } from 'framer-motion';

export default function PageHero({ eyebrow, title, accent, subtitle }) {
  return (
    <section className="page-hero">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
          <h1>
            {title} {accent && <span>{accent}</span>}
          </h1>
          {subtitle && <p>{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
