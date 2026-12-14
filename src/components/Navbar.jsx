import { profile } from '../data/portofolio';

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="logo">{profile.name}</a>
      <nav>
        <a href="#about">Tentang</a>
        <a href="#projects">Proyek</a>
        <a href="#contact">Kontak</a>
      </nav>
    </header>
  );
}