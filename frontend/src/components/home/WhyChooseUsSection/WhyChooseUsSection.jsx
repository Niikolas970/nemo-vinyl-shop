import { LuSparkles, LuWrench, LuUsers, LuShieldCheck, LuAward, LuMessageCircle } from 'react-icons/lu';
import Container from '@/components/common/Container/Container';
import SectionTitle from '@/components/common/SectionTitle/SectionTitle';
import FeatureCard from '@/components/common/FeatureCard/FeatureCard';
import { whyChooseUs } from '@/data/whyChooseUs';
import styles from './WhyChooseUsSection.module.scss';

const icons = {
  sparkles: LuSparkles,
  wrench: LuWrench,
  users: LuUsers,
  shield: LuShieldCheck,
  award: LuAward,
  message: LuMessageCircle,
};

function WhyChooseUsSection() {
  return (
    <section className={styles.section}>
      <Container>
        <SectionTitle eyebrow="Confianza" title="¿Por qué elegir Nemo Vinyl Art?" align="center" />
        <div className={styles.grid}>
          {whyChooseUs.map((item) => (
            <FeatureCard key={item.id} icon={icons[item.icon]} titulo={item.titulo} descripcion={item.descripcion} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default WhyChooseUsSection;
