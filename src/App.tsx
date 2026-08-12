import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { Services } from './components/Services';
import { ImageBreak } from './components/ImageBreak';
import { WhyUs } from './components/WhyUs';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Safety } from './components/Safety';
import { Contact } from './components/Contact';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { PrivacyModal } from './components/PrivacyModal';
import { CookieModal, CookieBanner } from './components/CookieModal';

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [cookiesOpen, setCookiesOpen] = useState(false);
  const [quoteSubject, setQuoteSubject] = useState('');
  const [quoteMessage, setQuoteMessage] = useState('');

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setQuoteSubject(`Tarjouspyyntö: ${serviceTitle}`);
    setQuoteMessage(`Hei! Haluaisin pyytää tarjouksen palvelulle "${serviceTitle}".\n\nKohteeni tiedot:\n- Sijainti:\n- Arvioitu aikataulu:\n- Muut lisätiedot:`);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F9F7] text-[#1A211D] flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#4CAF78] selection:text-white antialiased">
      {/* Header Navigation */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Banner */}
        <Hero />

        {/* Company Introduction & Values */}
        <Introduction />

        {/* 6 Core Services + Detailed Breakdown */}
        <Services onSelectServiceForQuote={handleSelectServiceForQuote} />

        {/* Full-width Cinematic Image Break */}
        <ImageBreak />

        {/* 4 Core Operating Principles */}
        <WhyUs />

        {/* Project & Service Examples Gallery */}
        <Projects />

        {/* Company Story & Official Info Card */}
        <About />

        {/* Safety Commitment */}
        <Safety />

        {/* Direct Contact Options & Quote Request Form */}
        <Contact
          initialSubject={quoteSubject}
          initialMessage={quoteMessage}
        />

        {/* Bottom CTA Section */}
        <CTASection />
      </main>

      {/* Footer */}
      <Footer
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenCookies={() => setCookiesOpen(true)}
      />

      {/* Privacy Policy Modal */}
      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      {/* Cookie Policy Modal */}
      <CookieModal
        isOpen={cookiesOpen}
        onClose={() => setCookiesOpen(false)}
      />

      {/* Cookie Consent Banner */}
      <CookieBanner />
    </div>
  );
}
