import MedicalHero from '@/components/MedicalHero/MedicalHero';
import ProjectsShowcase from '@/components/ProjectsShowcase/ProjectsShowcase';
import TechComparison from '@/components/TechComparison/TechComparison';
import Footer from '../../components/Footer';

export default function Page() {
  return (
    <main>
      <MedicalHero />
      <ProjectsShowcase />
      <TechComparison />
      <Footer />
    </main>
  );
}
