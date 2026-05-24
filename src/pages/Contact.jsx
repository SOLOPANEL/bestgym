import brand from '../constants/brand.js';
import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';

export default function Contact() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero contact-hero">
          <div className="section-shell">
            <p className="section-label">CONTACT</p>
            <h1>Talk to us about memberships, partnerships, or support.</h1>
            <div className="contact-grid">
              <article>{brand.phone}</article>
              <article>{brand.email}</article>
              <article>{brand.address}</article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
