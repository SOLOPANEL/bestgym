import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import WellnessEcosystem from '../components/sections/WellnessEcosystem.jsx';

export default function Blog() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero visual-yoga">
          <div className="section-shell">
            <p className="section-label">BLOG</p>
            <h1>Training notes, recovery ideas, and simple nutrition habits.</h1>
          </div>
        </section>
        <WellnessEcosystem />
      </main>
      <Footer />
    </>
  );
}
