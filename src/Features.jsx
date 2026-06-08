const features = [
  { title: 'Lifestyle', desc: 'Curadoria de experiências exclusivas e rotinas sofisticadas.' },
  { title: 'Fashion', desc: 'Parcerias com marcas de luxo e visões de moda atemporais.' },
  { title: 'Travel', desc: 'Explorando os destinos mais refinados ao redor do globo.' },
];

export const Features = () => {
  return (
    <section id="services" className="section-premium">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span style={{ color: 'var(--accent)', fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase' }}>Versatilidade</span>
          <h2>Expertise & Publicidade</h2>
        </div>
        <div className="grid-3">
          {features.map((f, i) => (
            <div key={i} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '3rem' }}>
              <div style={{ 
                fontFamily: 'var(--heading)', 
                fontSize: '3rem', 
                color: 'var(--border)',
                marginBottom: '1.5rem'
              }}>
                {i + 1}
              </div>
              <h3 style={{ textTransform: 'uppercase', fontSize: '14px', letterSpacing: '0.2em', marginBottom: '1rem' }}>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;