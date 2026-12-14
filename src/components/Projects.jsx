import { projects } from '../data/portofolio';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Proyek</h2>
      <div className="grid">
        {projects.map((p) => (
          <a key={p.title} href={p.link} className="card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="skills">
              {p.tags.map((t) => (
                <span key={t} className="chip small">{t}</span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}