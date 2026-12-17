import Logo from './Logo.jsx';

export default function Navbar() {
  return (
    <header className="navbar">
      <Logo />
      <span className="navbar__user">Admin</span>
    </header>
  );
}
