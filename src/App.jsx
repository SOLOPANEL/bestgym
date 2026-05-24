import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Fitness from './pages/Fitness.jsx';
import Sports from './pages/Sports.jsx';
import Store from './pages/Store.jsx';
import Careers from './pages/Careers.jsx';
import Franchise from './pages/Franchise.jsx';
import Contact from './pages/Contact.jsx';
import Blog from './pages/Blog.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import TermsAndConditions from './pages/TermsAndConditions.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/fitness" element={<Fitness />} />
      <Route path="/sports" element={<Sports />} />
      <Route path="/store" element={<Store />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/franchise" element={<Franchise />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsAndConditions />} />
    </Routes>
  );
}
