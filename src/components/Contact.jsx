import { profile } from '../data/portofolio';

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2 className="section-title">Kontak</h2>
      <p className="about-text">Tertarik berkolaborasi? Kirim pesan kapan saja.</p>
      <div className="hero-actions">
        <a href={`mailto:${profile.email}`} className="btn primary">Email</a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn">GitHub</a>
        <a href={profile.instagram} target="_blank" rel="noreferrer" className="btn">Instagram</a>
      </div>
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </section>
  );
}
