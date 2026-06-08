export const Header = () => {
  return (
    <header style={{
      position: 'fixed',
      width: '100%',
      zIndex: 100,
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border)'
    }}>
      <div className="container flex-between" style={{ height: '90px' }}>
        <div style={{ fontFamily: 'var(--heading)', fontSize: '1.5rem', letterSpacing: '-1px' }}>
          EDI <span style={{ color: '#a8a29e', fontWeight: 300 }}>COUTINHO</span>
        </div>
        <nav className="header-nav" style={{ display: 'flex', gap: '40px' }}>
          {['Services', 'About', 'Contact'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`} 
              style={{ 
                textDecoration: 'none', 
                color: 'var(--text)', 
                fontSize: '10px', 
                textTransform: 'uppercase', 
                letterSpacing: '0.3em' 
              }}
            >
              {item}
            </a>
          ))}
        </nav>
        <button className="btn-premium">Contact</button>
      </div>
    </header>
  );
};

export default Header;