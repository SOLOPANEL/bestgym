import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';

export default function TermsAndConditions() {
  return (
    <>
      <Navbar />
      <main>
        <section className="legal-page section-shell">
          <h1>Terms & Conditions</h1>
          <p>Memberships, trials, bookings, cancellations, and store purchases are subject to plan terms shown at checkout.</p>
          <p>By using Brand Name services, members agree to train responsibly and follow center, sport, and app policies.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
