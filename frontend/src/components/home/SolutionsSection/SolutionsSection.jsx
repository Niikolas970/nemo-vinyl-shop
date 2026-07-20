import Container from '@/components/common/Container/Container';
import SectionTitle from '@/components/common/SectionTitle/SectionTitle';
import SolutionCard from '@/components/home/SolutionCard/SolutionCard';
import { solutions } from '@/data/solutions';
import styles from './SolutionsSection.module.scss';

function SolutionsSection() {
  return (
    <section className={styles.section}>
      <Container>
        <SectionTitle
          eyebrow="Soluciones"
          title="¿Qué deseas personalizar?"
          align="center"
        />
        <div className={styles.grid}>
          {solutions.map((solution) => (
            <SolutionCard key={solution.id} {...solution} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default SolutionsSection;
