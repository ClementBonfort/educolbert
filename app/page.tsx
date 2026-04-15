'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const cartes = [
  {
    titre: 'Cours adaptés',
    description: 'Des modules structurés pour progresser à ton rythme, des fondamentaux aux cas avancés.',
  },
  {
    titre: 'Prépare tes entretiens',
    description: 'Questions techniques par métier, flash cards et réponses types pour décrocher le poste.',
  },
  {
    titre: 'Outils interactifs',
    description: 'DCF, WACC, LBO — des calculateurs pédagogiques qui t\'expliquent chaque étape.',
  },
];

function SectionCarte({ carte, index }: { carte: typeof cartes[0]; index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0.8, 0.85, 1.08, 0.85, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0.3, 0.6, 1, 0.6, 0.3]);
  const x = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.7, 1],
    index === 0 ? ['-60px', '-30px', '0px', '-30px', '-60px'] :
    index === 2 ? ['60px', '30px', '0px', '30px', '60px'] :
    ['0px', '0px', '0px', '0px', '0px']
  );

  return (
    <div ref={ref} style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div style={{
        scale,
        opacity,
        x,
        backgroundColor: 'rgba(201, 168, 76, 0.6)',
        borderRadius: '20px',
        padding: '48px 32px',
        width: '360px',
        minHeight: '400px',
        cursor: 'pointer',
        border: '0.5px solid rgba(201, 168, 76, 0.3)',
      }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#c9a84c', marginBottom: '16px' }}>
          {carte.titre}
        </h2>
        <p style={{ fontSize: '15px', color: '#f0ede6', lineHeight: '1.7', opacity: 0.8 }}>
          {carte.description}
        </p>
      </motion.div>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroOpacity = useTransform(heroScroll, [0, 1], [1, 0]);
  const heroY = useTransform(heroScroll, [0, 1], ['0px', '-60px']);

  return (
    <main style={{
      backgroundColor: '#111110',
      color: '#f0ede6',
      fontFamily: 'sans-serif',
    }}>
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 32px',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: 'rgba(17, 17, 16, 0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '0.5px solid #2a2a28',
      }}>
        <span style={{ color: '#c9a84c', fontSize: '18px', fontWeight: '700', letterSpacing: '0.04em' }}>
          EDUCOLBERT
        </span>
        <div style={{
          display: 'flex',
          gap: '8px',
          backgroundColor: 'rgba(26, 26, 24, 0.6)',
          border: '0.5px solid #2a2a28',
          borderRadius: '99px',
          padding: '6px 8px',
        }}>
          {['Accueil', 'Modules', 'Entretien', 'Calculateur'].map((item) => (
            <a key={item} style={{
              color: '#888780',
              fontSize: '13px',
              textDecoration: 'none',
              cursor: 'pointer',
              padding: '6px 16px',
              borderRadius: '99px',
            }}>
              {item}
            </a>
          ))}
        </div>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: '#c9a84c',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#111110',
          fontWeight: '700',
          fontSize: '14px',
          cursor: 'pointer',
        }}>
          CB
        </div>
      </nav>

      <motion.div
        ref={heroRef}
        style={{ opacity: heroOpacity, y: heroY }}
      >
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '80px',
          gap: '48px',
        }}>
          <h1 style={{ fontSize: '40px', fontWeight: '700', color: '#c9a84c', textAlign: 'center' }}>
            La finance d'entreprise accessible à tous
          </h1>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
            maxWidth: '960px',
            width: '100%',
            padding: '0 32px',
          }}>
            {cartes.map((carte) => (
              <div key={carte.titre} style={{
                backgroundColor: 'rgba(201, 168, 76, 0.6)',
                borderRadius: '20px',
                padding: '32px 24px',
                minHeight: '320px',
                border: '0.5px solid rgba(201, 168, 76, 0.3)',
              }}>
                <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#c9a84c', marginBottom: '12px' }}>
                  {carte.titre}
                </h2>
                <p style={{ fontSize: '14px', color: '#f0ede6', lineHeight: '1.6', opacity: 0.8 }}>
                  {carte.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div style={{ backgroundColor: '#111110' }}>
        {cartes.map((carte, index) => (
          <SectionCarte key={carte.titre} carte={carte} index={index} />
        ))}
      </div>

      <footer style={{
        borderTop: '0.5px solid #2a2a28',
        padding: '40px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '24px',
      }}>
        <div>
          <span style={{ color: '#c9a84c', fontSize: '16px', fontWeight: '700' }}>EDUCOLBERT</span>
          <p style={{ color: '#888780', fontSize: '12px', marginTop: '8px', maxWidth: '240px', lineHeight: '1.6' }}>
            La plateforme de corporate finance pour étudiants en école de commerce.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
          <div>
            <p style={{ color: '#f0ede6', fontSize: '13px', fontWeight: '500', marginBottom: '12px' }}>Plateforme</p>
            {['Modules', 'Entretiens', 'Calculateurs'].map(l => (
              <p key={l} style={{ color: '#888780', fontSize: '12px', marginBottom: '8px', cursor: 'pointer' }}>{l}</p>
            ))}
          </div>
          <div>
            <p style={{ color: '#f0ede6', fontSize: '13px', fontWeight: '500', marginBottom: '12px' }}>Légal</p>
            {['Mentions légales', 'Politique de confidentialité', 'CGU', 'Cookies'].map(l => (
              <p key={l} style={{ color: '#888780', fontSize: '12px', marginBottom: '8px', cursor: 'pointer' }}>{l}</p>
            ))}
          </div>
        </div>
        <p style={{ color: '#444441', fontSize: '12px', width: '100%', textAlign: 'center', marginTop: '24px' }}>
          © 2025 EduColbert — Tous droits réservés
        </p>
      </footer>
    </main>
  );
}