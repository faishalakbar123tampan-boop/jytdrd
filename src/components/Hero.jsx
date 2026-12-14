import MicroSlats from './MicroSlats';
import { profile } from '../data/portofolio';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <MicroSlats
          preset="swell"
          color="#A855F7"
          glintColor="#ffffff"
          backgroundColor="#000000"
          slatWidth={10}
          slatHeight={25}
          gap={3}
          roundness={0.75}
          interactive
          cursorStrength={1}
          cursorSize={40}
          swirl={0}
          trail={1.4}
          lean={0}
          intro
        />
      </div>

      <div className="hero-content">
        <p className="eyebrow">Halo, saya</p>
        <h1>{profile.name}</h1>
        <h2>{profile.role}</h2>
        <p className="tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn primary">Lihat Proyek</a>
          <a href="#contact" className="btn">Hubungi Saya</a>
        </div>
      </div>
    </section>
  );
}