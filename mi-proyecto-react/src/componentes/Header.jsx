import { useState } from "react";
import Icon from "./Icon";
import Logo from "./Logo";

function Header({ currentPage = "home" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Logo />
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
        <nav className={menuOpen ? "nav-open" : ""}>
          <a className="active" href="/#destacados">Buscar Parqueadero</a>
          <a href="/#como-funciona">Cómo Funciona</a>
          <a href="/#ofrece">Ofrecer mi Espacio</a>
          <a href="/#footer">Ayuda</a>
        </nav>
        <div className="account-links">
          <a className={currentPage === "register" ? "register-active" : ""} href="/registro">Registrarse</a>
          <a className="login" href="/iniciar-sesion">Iniciar Sesión</a>
        </div>
      </div>
    </header>
  );
}


export default Header;