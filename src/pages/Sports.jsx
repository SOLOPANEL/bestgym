import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import AppDownload from '../components/sections/AppDownload.jsx';
import SportsSection from '../components/sections/SportsSection.jsx';

export default function Sports() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero visual-play">
          <div className="section-shell">
            <p className="section-label">SPORTS</p>
            <h1>Book courts, join coaching, and play across the city.</h1>
          </div>
        </section>
        <SportsSection />
        <AppDownload />
      </main>
      <Footer />
    </>
  );
}
