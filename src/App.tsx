import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProgramSection } from './components/ProgramSection';
import { CaseStudies } from './components/CaseStudies';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { LegalModal, type LegalDocType } from './components/LegalModal';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenBooking={() => setBookingModalOpen(true)} />
        <ProgramSection onOpenBooking={() => setBookingModalOpen(true)} />
        <CaseStudies onOpenBooking={() => setBookingModalOpen(true)} />
        <TestimonialsSection onOpenBooking={() => setBookingModalOpen(true)} />
        <FaqSection />
        <BookingSection />
      </main>

      <Footer
        onOpenBooking={() => setBookingModalOpen(true)}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />

      <LegalModal
        docType={legalDoc}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}
