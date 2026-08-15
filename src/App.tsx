/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { Pricing } from './components/Pricing';
import { Services } from './components/Services';
import { WhyWebCrafter } from './components/WhyWebCrafter';
import { AiDemoShowcase } from './components/AiDemoShowcase';
import { Testimonials } from './components/Testimonials';
import { Process } from './components/Process';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ProjectInquiryModal } from './components/ProjectInquiryModal';
import { ProjectCaseStudy } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState<string | undefined>(undefined);

  const handleOpenInquiry = (context?: string) => {
    setInquiryContext(context);
    setInquiryModalOpen(true);
  };

  const handleCloseInquiry = () => {
    setInquiryModalOpen(false);
    setInquiryContext(undefined);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#08090d] text-[#f1f3f7] antialiased selection:bg-[#ccff00] selection:text-black">
      {/* Navigation */}
      <Navbar
        onOpenInquiry={() => handleOpenInquiry()}
        onScrollToSection={handleScrollToSection}
      />

      {/* Hero Section */}
      <Hero
        onOpenInquiry={() => handleOpenInquiry()}
        onScrollToWork={() => handleScrollToSection('portfolio')}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      {/* Main Portfolio Showcase */}
      <Portfolio
        onSelectProject={(project) => setSelectedProject(project)}
        onOpenInquiry={() => handleOpenInquiry()}
      />

      {/* Transparent Packages & Pricing Tier Section (Basic, Advance, High Level, Unbelievable) */}
      <Pricing
        onOpenInquiry={(packageName) => handleOpenInquiry(packageName)}
      />

      {/* Services Section */}
      <Services
        onOpenInquiry={(serviceName) => handleOpenInquiry(serviceName)}
      />

      {/* Why WebCrafter Advantage */}
      <WhyWebCrafter
        onOpenInquiry={() => handleOpenInquiry()}
      />

      {/* Interactive AI Demo Showcase */}
      <AiDemoShowcase
        onOpenInquiry={(conceptName) => handleOpenInquiry(conceptName)}
      />

      {/* Testimonials (Clearly labeled AI-Generated Demo) */}
      <Testimonials />

      {/* Process (Discover -> Design -> Build -> Launch) */}
      <Process />

      {/* Final Call to Action */}
      <FinalCta
        onOpenInquiry={() => handleOpenInquiry()}
        onScrollToWork={() => handleScrollToSection('portfolio')}
      />

      {/* Footer */}
      <Footer
        onScrollToSection={handleScrollToSection}
        onOpenInquiry={() => handleOpenInquiry()}
      />

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenInquiry={(projectName) => {
            setSelectedProject(null);
            handleOpenInquiry(projectName);
          }}
        />
      )}

      {/* Project Inquiry Drawer / Modal */}
      <ProjectInquiryModal
        isOpen={inquiryModalOpen}
        onClose={handleCloseInquiry}
        initialProjectOrService={inquiryContext}
      />
    </div>
  );
}
