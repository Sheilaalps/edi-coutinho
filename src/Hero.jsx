export const Hero = () => {
  return (
    <section style={{ 
      position: 'relative', 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'flex-end', 
      justifyContent: 'flex-start',
      textAlign: 'left',
      padding: '0 2rem 2vh 2rem',
      backgroundColor: 'transparent',
      zIndex: 0
    }}>
      {/* Background Container */}
      <div className="video-bg-container">
        {/* Vídeo Local - APENAS MOBILE */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          className="video-bg-content mobile-only"
        >
          <source src="/ediele.mp4" type="video/mp4" />
        </video>

        {/* Imagem Estática Premium - APENAS DESKTOP */}
        <img
          src="/banner.jpeg"
          alt="Edi Digital Presence Background" 
          className="video-bg-content desktop-only"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <div className="container" style={{ 
        position: 'relative', 
        zIndex: 2, 
        marginLeft: '0',
        animation: 'revealUp 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards'
      }}>
        {/* Subtle Blue Blur Decorative Element */}
        <div style={{
          position: 'absolute',
          width: '140%',
          height: '80vh',
          background: 'radial-gradient(circle at 20% 100%, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0) 70%)',
          filter: 'blur(100px)',
          bottom: '-25vh',
          left: '-20%',
          zIndex: -1,
          pointerEvents: 'none'
        }} />

        <span style={{ 
          color: '#242323', 
          fontSize: '11px', 
          letterSpacing: '0.6em', 
          textTransform: 'uppercase', 
          display: 'block', 
          marginBottom: '1rem' 
        }}>
          Glow up, Moda Comfy 
          & Rotina Fitness
        </span>
        <h1 style={{ 
          color: '#444444', 
          marginBottom: '2rem' 
        }}>
          A estética do seu <br /> 
          <span style={{ fontStyle: 'italic' }}>legado digital.</span>
        </h1>
        <p style={{ 
          maxWidth: '500px', 
          margin: '0 0 3rem 0', 
          fontSize: '1.1rem', 
          color: 'var(--text)',
          lineHeight: '1.8'
        }}>
          Conectando marcas premium a audiências engajadas através de uma narrativa visual sofisticada e autêntica.
        </p>
        <div style={{ 
          width: '40px', 
          height: '1px', 
          background: 'var(--text-h)', 
          margin: '0', 
          opacity: 0.6 
        }}></div>
      </div>
    </section>
  );
};

export default Hero;