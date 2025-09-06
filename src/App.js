import './App.css';
import GridMotion from './react-bits/GridMotion';
import Toolbar from './ToolBar';
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { populateRandomCards } from './utility-classes/cardFetcher';
import DecklistPage  from './card-display-page/cardDisplayPage'


// Example pages
const AboutCompany = () => <h1>About Company</h1>;
const AboutCareers = () => <h1>About Careers</h1>;
const CaseStudies = () => <h1>Case Studies</h1>;
const ContactEmail = () => <h1>Email Us</h1>;
const ContactTwitter = () => <h1>Twitter</h1>;
const ContactLinkedIn = () => <h1>LinkedIn</h1>;

function App() {
  const [itemsWithImages, setItemsWithImages] = useState([]);

  useEffect(() => {
    const loadCards = async () => {
      const updated = await populateRandomCards(20);
      setItemsWithImages(updated);
    };
    loadCards();
  }, []);

  return (
    <Router>
      <div className="App">
        {/* Background Grid */}
        <div className="background-grid">
          <GridMotion items={itemsWithImages} />
        </div>

        {/* Foreground Content */}
        <div className="page-content">
          <Toolbar />

          <Routes>
            {/* About */}
            <Route path="/about/company" element={<AboutCompany />} />
            <Route path="/about/careers" element={<AboutCareers />} />

            {/* Projects */}
            <Route path="/projects/featured" element={<DecklistPage />} />
            <Route path="/projects/case-studies" element={<CaseStudies />} />

            {/* Contact */}
            <Route path="/contact/email" element={<ContactEmail />} />
            <Route path="/contact/twitter" element={<ContactTwitter />} />
            <Route path="/contact/linkedin" element={<ContactLinkedIn />} />

            {/* Default */}
            <Route path="*" element={<h1>Welcome to Homepage</h1>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
