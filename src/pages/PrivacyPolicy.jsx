import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main>
        <section className="legal-page section-shell">
          <h1>Privacy Policy</h1>
          <p>We collect only the information needed to operate memberships, bookings, payments, support, and app experiences.</p>
          <p>Data may be used to personalize training recommendations, improve services, and keep accounts secure.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
