import type { Project } from '../types';
import { Logo } from './Logo';

/** Rows of linked projects: logo, name, what it is, Live/Staging. Shared by Client sites and Side projects. */
export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="work">
      {projects
        .filter((p) => !p.hidden)
        .map((p) => (
          <li key={p.url}>
            <a className="work-row" href={p.url} target="_blank" rel="noopener noreferrer">
              <Logo src={p.logo} name={p.name} tone={p.logoTone} />
              <span className="work-text">
                <span className="work-name">{p.name}</span>
                <span className="work-kind">{p.kind}</span>
              </span>
              <span className="work-status" data-status={p.status}>
                {p.status}
              </span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
    </ul>
  );
}
