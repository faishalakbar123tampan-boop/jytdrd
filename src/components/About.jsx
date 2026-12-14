import { profile } from '../data/portofolio';

export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">Tentang Saya</h2>
      <p className="about-text">{profile.about}</p>
      <div className="skills">
        {profile.skills.map((skill) => (
          <span key={skill} className="chip">{skill}</span>
        ))}
      </div>
    </section>
  );
}