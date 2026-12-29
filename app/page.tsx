import {
  Header,
  Hero,
  Technologies,
  SectionTitle,
  ProjectsList,
  AppsList,
  ExperienceList,
  Closing,
  RevealSection,
} from "@/components/portfolio-ui";
import { EducationSection } from "@/components/closing-sections";
export default function Home() {
  return (
    <>
      <Header />
      <main id="content" className="container">
        <Hero />
        <Technologies />
        <RevealSection id="apps">
          <SectionTitle number="01">Apps</SectionTitle>
          <AppsList />
        </RevealSection>
        <RevealSection id="experience">
          <SectionTitle number="02">Experience</SectionTitle>
          <ExperienceList />
        </RevealSection>
        <RevealSection id="projects">
          <SectionTitle number="03">Projects</SectionTitle>
          <ProjectsList />
        </RevealSection>
        <EducationSection />
        <Closing />
      </main>
    </>
  );
}
