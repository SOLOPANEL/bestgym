import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import CareersAndFranchise from '../components/sections/CareersAndFranchise.jsx';

export default function Careers() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero visual-careers">
          <div className="section-shell">
            <p className="section-label">CAREERS</p>
            <h1>Help build the operating system for everyday fitness.</h1>
          </div>
        </section>
        <CareersAndFranchise />
      </main>
      <Footer />
    </>
  );
}
