export const About = () => {
  return (
    <section id="about" className="section-premium" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', backgroundColor: '#fdfdfd' }}>
      <div className="container grid-2-responsive" style={{ alignItems: 'center' }}>
        <div style={{ order: 2 }}>
          <h2 style={{ marginBottom: '2rem' }}>
            Mais que números, <br />
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>conexões reais.</span>
          </h2>
          <p style={{ marginBottom: '1.5rem', lineHeight: '1.8' }}>
            Há mais de 5 anos construindo uma comunidade baseada em confiança e estética refinada. Edi acredita que a verdadeira influência nasce da transparência e do bom gosto compartilhado.
          </p>
          <p style={{ lineHeight: '1.8' }}>
            Especialista em criar narrativas visuais que conectam marcas globais a audiências engajadas, mantendo sempre o equilíbrio entre o luxo e a simplicidade.
          </p>
        </div>
        <div style={{ order: 1, backgroundColor: 'var(--border)', aspectRatio: '1/1', overflow: 'hidden', border: '1px solid var(--border)' }}>
            <img src="/edi.png" alt="Edi Profissional" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>
    </section>
  );
};

export default About;