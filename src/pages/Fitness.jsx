import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import AppDownload from '../components/sections/AppDownload.jsx';
import AtCenterWorkouts from '../components/sections/AtCenterWorkouts.jsx';
import AtHomeWorkouts from '../components/sections/AtHomeWorkouts.jsx';
import MembershipTiers from '../components/sections/MembershipTiers.jsx';
import StatsCounter from '../components/sections/StatsCounter.jsx';

export default function Fitness() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero visual-strength">
          <div className="section-shell">
            <p className="section-label">FITNESS</p>
            <h1>Classes, gyms, and training plans that keep pace with you.</h1>
          </div>
        </section>
        <MembershipTiers />
        <AtCenterWorkouts />
        <AtHomeWorkouts />
        <StatsCounter />
        <AppDownload />
      </main>
      <Footer />
    </>
  );
}
