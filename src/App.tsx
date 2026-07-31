import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { SocialSection } from './components/SocialSection';
import { FaqSection } from './components/FaqSection';
import { DownloadModal } from './components/DownloadModal';
import { Footer } from './components/Footer';

export default function App() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  // Enforce permanent dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.style.colorScheme = 'dark';
  }, []);

  return (
    <div className="min-h-screen font-['Cairo',sans-serif] bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      {/* Navigation Header */}
      <Header
        onOpenDownloadModal={() => setDownloadModalOpen(true)}
      />

      {/* Main Content Area */}
      <main id="main-content">
        {/* Hero Section */}
        <Hero
          onOpenDownloadModal={() => setDownloadModalOpen(true)}
        />

        {/* Features Section */}
        <Features />

        {/* Telegram & YouTube Social Community Section */}
        <SocialSection />

        {/* FAQ Accordion Section */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenDownloadModal={() => setDownloadModalOpen(true)}
      />

      {/* Direct Download Popup Modal */}
      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />
    </div>
  );
}

