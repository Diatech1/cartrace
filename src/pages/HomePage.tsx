import { Hero } from '../components/Hero';
import { HowItWorks } from '../components/HowItWorks';
import { ChecksGrid } from '../components/ChecksGrid';
import { ReportPreview } from '../components/ReportPreview';
import { SenegalSection } from '../components/SenegalSection';
import { Pricing } from '../components/Pricing';
import { Testimonials } from '../components/Testimonials';
import { Faq } from '../components/Faq';
import { FinalCta } from '../components/FinalCta';

export function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <ChecksGrid />
      <ReportPreview />
      <SenegalSection />
      <Pricing />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
