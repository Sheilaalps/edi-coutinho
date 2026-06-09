import { useState, useEffect } from 'react';

export const About = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Links do Instagram convertidos para o formato de Embed
  const instaVideos = [
    { id: 1, src: 'https://www.instagram.com/reel/DY28tqWMc5Y/embed/?autoplay=1' }, 
    { id: 2, src: 'https://www.instagram.com/reel/DYIwAqYuNIY/embed/?autoplay=1' },
    { id: 3, src: 'https://www.instagram.com/reel/DWpPhsyjfTw/embed/?autoplay=1' },
  ];

  // Lógica de Autoplay: Muda o slide a cada 5 segundos
  useEffect(() => {
    if (isPaused) return; // Pausa a transição se o usuário estiver interagindo

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % instaVideos.length);
    }, 5000); // 5000ms = 5s

    return () => clearInterval(timer); // Limpa o timer ao desmontar o componente
  }, [instaVideos.length, isPaused]);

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

        {/* Carrossel de Vídeos no lugar da Imagem Estática */}
        <div 
          style={{ order: 1, backgroundColor: 'var(--border)', aspectRatio: '1/1', overflow: 'hidden', border: '1px solid var(--border)', position: 'relative' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="carousel-container">
            <div 
              className="carousel-track" 
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {instaVideos.map((video) => (
                <div key={video.id} className="carousel-slide">
                  <iframe
                    src={video.src}
                    style={{ width: '100%', height: '100%', border: 'none' }}
                    frameBorder="0"
                    scrolling="no"
                    allowTransparency="true"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  />
                </div>
              ))}
            </div>
            
            <div className="carousel-nav">
              {instaVideos.map((_, index) => (
                <button 
                  key={index}
                  className={`carousel-dot ${activeSlide === index ? 'active' : ''}`}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;