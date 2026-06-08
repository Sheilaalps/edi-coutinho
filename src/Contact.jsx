export const Contact = () => {
  return (
    <section id="contact" className="section-premium" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
        <span style={{ color: 'var(--accent)', fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase' }}>Colaborações</span>
        <h2 style={{ fontStyle: 'italic', marginBottom: '4rem' }}>Vamos elevar sua marca?</h2>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-inputs-responsive" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input type="text" placeholder="Seu Nome" />
            <input type="email" placeholder="Seu E-mail" />
          </div>
          <textarea placeholder="Como podemos colaborar?" rows={5}></textarea>
          <button className="btn-premium" style={{ padding: '1.5rem', marginTop: '1rem' }}>Enviar Proposta</button>
        </form>
        <div style={{ marginTop: '5rem', display: 'flex', justifyContent: 'center', gap: '3rem' }}>
          {['Instagram', 'TikTok', 'Media Kit'].map(social => (
            <a key={social} href="#" style={{ color: '#a8a29e', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.2em', textDecoration: 'none' }}>{social}</a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;