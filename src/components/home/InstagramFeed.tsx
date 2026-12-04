import { useId, useRef } from 'react';
import { ArrowRight, Instagram, ShieldCheck } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import './InstagramFeed.css';

const PROFILE_URL = 'https://www.instagram.com/carpluscwb/';
const EMBED_URL = 'https://www.instagram.com/carpluscwb/embed';

export function InstagramFeed() {
  const headingId = useId();
  const contentRef = useRef<HTMLDivElement>(null);
  const inView = useInView(contentRef, { once: true, amount: 0.15 });
  const reducedMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: { opacity: 1, y: 0 },
    animate: inView && !reducedMotion
      ? { opacity: [0, 1], y: [30, 0] }
      : { opacity: 1, y: 0 },
    transition: inView && !reducedMotion
      ? { duration: 0.8, ease: 'easeOut' as const, delay }
      : { duration: 0 },
  });

  return (
    <section id="instagram-carplus" className="cp-ig" aria-labelledby={headingId}>
      <span aria-hidden="true" className="cp-ig__light cp-ig__light--yellow" />
      <span aria-hidden="true" className="cp-ig__light cp-ig__light--orange" />
      <span aria-hidden="true" className="cp-ig__light cp-ig__light--red" />
      <div ref={contentRef} className="relative z-10 mx-auto max-w-[900px] text-center">
        <motion.div {...reveal(0)}>
          <span className="cp-ig__badge"><Instagram size={16} aria-hidden="true" /> Social Real @carpluscwb</span>
          <h3 id={headingId} className="cp-ig__title">Siga-nos no Instagram • <span>@carpluscwb</span></h3>
          <p className="cp-ig__intro">Acompanhe os bastidores, novos veículos no pátio e histórias reais de clientes que venderam com a Carplus. O dia a dia da nossa loja em Curitiba, direto no seu feed.</p>
        </motion.div>
        <motion.div {...reveal(0.15)}>
          <div className="cp-ig__card">
            <iframe src={EMBED_URL} title="Feed oficial do Instagram da Carplus Curitiba (@carpluscwb)" width="100%" scrolling="no" loading="lazy" />
          </div>
        </motion.div>
        <motion.div {...reveal(0.3)} className="cp-ig__actions">
          <a className="cp-ig__follow" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
            <Instagram size={19} aria-hidden="true" />
            <span>Seguir no Instagram Oficial</span>
            <ArrowRight size={17} aria-hidden="true" className="cp-ig__arrow" />
          </a>
          <span className="cp-ig__trust"><ShieldCheck size={19} aria-hidden="true" /> Comunidade 100% Organizada de Curitiba</span>
        </motion.div>
      </div>
    </section>
  );
}
