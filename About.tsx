import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Langages from './components/Langages';
import Cours from './components/Cours';
import Communaute from './components/Communaute';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-code-900 text-white min-h-screen">
      <Navbar />
      <Hero />
      <Langages />
      <Cours />
      <Communaute />
      <Contact />
      <Footer />
    </div>
  );
}
