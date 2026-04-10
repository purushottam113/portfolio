import { projects } from "../../data/portfolio";
import Container from "../../components/ui/Container";
import Reveal from "../../components/ui/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import ProjectCard from "../../components/Projects/ProjectCard";

const Projects = () => {
  return (
    <section className="py-20 sm:py-24" id="projects">
      <Container>
        <Reveal>
          <SectionHeading
            description="Selected work that reflects product thinking, full-stack understanding, and the kind of UI patterns used in modern business applications."
            eyebrow="Projects"
            title="Projects that show frontend depth, not just polished screenshots"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.06}>
              <ProjectCard index={index} project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
