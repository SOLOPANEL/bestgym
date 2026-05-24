import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import CareersAndFranchise from '../components/sections/CareersAndFranchise.jsx';

export default function Franchise() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero visual-franchise">
          <div className="section-shell">
            <p className="section-label">FRANCHISE</p>
            <h1>Bring a premium training center to your neighborhood.</h1>
          </div>
        </section>
        <CareersAndFranchise />
      </main>
      <Footer />
    </>
  );
}
