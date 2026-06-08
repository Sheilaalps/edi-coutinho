import { Header } from './Header';
import { Hero } from './Hero';
import { Features } from './Features';
import { About } from './About';
import { Contact } from './Contact';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <Features />
        <About />
        <Contact />
      </main>
      <footer>
        <p>
          &copy; {new Date().getFullYear()} EDI COUTINHO DIGITAL PRESENCE &bull; CURADORIA E ESTÉTICA
        </p>
      </footer>
    </div>
  );
}

export default App;
