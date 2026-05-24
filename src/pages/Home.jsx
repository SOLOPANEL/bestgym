import FloatingAppCTA from '../components/common/FloatingAppCTA.jsx';
import Loader from '../components/common/Loader.jsx';
import CookieBanner from '../components/layout/CookieBanner.jsx';
import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import AppDownload from '../components/sections/AppDownload.jsx';
import AtCenterWorkouts from '../components/sections/AtCenterWorkouts.jsx';
import AtHomeWorkouts from '../components/sections/AtHomeWorkouts.jsx';
import CareersAndFranchise from '../components/sections/CareersAndFranchise.jsx';
import FAQSection from '../components/sections/FAQSection.jsx';
import Hero from '../components/sections/Hero.jsx';
import MembershipTiers from '../components/sections/MembershipTiers.jsx';
import SportsSection from '../components/sections/SportsSection.jsx';
import StatsCounter from '../components/sections/StatsCounter.jsx';
import WellnessEcosystem from '../components/sections/WellnessEcosystem.jsx';

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <MembershipTiers />
        <AtCenterWorkouts />
        <AtHomeWorkouts />
        <StatsCounter />
        <WellnessEcosystem />
        <SportsSection />
        <AppDownload />
        <CareersAndFranchise />
        <FAQSection />
      </main>
      <FloatingAppCTA />
      <CookieBanner />
      <Footer />
    </>
  );
}
