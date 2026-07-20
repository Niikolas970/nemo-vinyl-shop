import Seo from '@/components/common/Seo/Seo';
import Hero from '@/components/home/Hero/Hero';
import SolutionsSection from '@/components/home/SolutionsSection/SolutionsSection';
import WhyChooseUsSection from '@/components/home/WhyChooseUsSection/WhyChooseUsSection';
import ServicesHighlight from '@/components/home/ServicesHighlight/ServicesHighlight';
import StatsSection from '@/components/home/StatsSection/StatsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection/TestimonialsSection';
import FaqSection from '@/components/home/FaqSection/FaqSection';
import CtaSection from '@/components/home/CtaSection/CtaSection';
import { seo } from '@/data/seo';

function Home() {
  return (
    <>
      <Seo {...seo.home} />
      <Hero />
      <SolutionsSection />
      <WhyChooseUsSection />
      <ServicesHighlight />
      <StatsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}

export default Home;
