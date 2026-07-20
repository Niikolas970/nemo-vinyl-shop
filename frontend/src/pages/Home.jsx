import Hero from '@/components/home/Hero/Hero';
import SolutionsSection from '@/components/home/SolutionsSection/SolutionsSection';
import ServicesHighlight from '@/components/home/ServicesHighlight/ServicesHighlight';
import CtaSection from '@/components/home/CtaSection/CtaSection';

function Home() {
  return (
    <>
      <Hero />
      <SolutionsSection />
      <ServicesHighlight />
      <CtaSection />
    </>
  );
}

export default Home;
