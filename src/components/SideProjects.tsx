import { resume } from '../data/resume';
import { ProjectList } from './ProjectList';
import { Section } from './Section';

export function SideProjects() {
  return (
    <Section id="side-projects" title="Side projects" lead="Built in my own time to learn new tools.">
      <ProjectList projects={resume.sideProjects} />
    </Section>
  );
}
