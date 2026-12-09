import { resume } from '../data/resume';
import { ProjectList } from './ProjectList';
import { Section } from './Section';

export function Work() {
  return (
    <Section id="work" title="Client sites" lead="Built at Cipher Technology and 6EV. Most link to the staging build.">
      <ProjectList projects={resume.projects} />
    </Section>
  );
}
