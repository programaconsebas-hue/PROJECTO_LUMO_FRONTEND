import Logo from "./Logo";

function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Logo light />
            <p>La plataforma líder de parqueaderos peer-to-peer en Colombia. Conectamos propietarios de espacios vacíos con conductores buscando seguridad y economía.</p>
          </div>
          <div>
            <h3>Servicios</h3>
            <a href="#destacados">Buscar Parqueo</a>
            <a href="#ofrece">Alquilar mi Garaje</a>
            <a href="#inicio">Zonas Cobertura</a>
          </div>
          <div>
            <h3>Empresa</h3>
            <a href="#inicio">Sobre Nosotros</a>
            <a href="#inicio">Blog</a>
            <a href="#inicio">Prensa</a>
          </div>
          <div>
            <h3>Soporte</h3>
            <a href="#inicio">Preguntas Frecuentes</a>
            <a href="#inicio">Centro de Ayuda</a>
            <a href="#inicio">Contacto</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 LUMO. Todos los derechos reservados. Bogotá, Colombia.</span>
          <div className="socials" aria-label="Redes sociales">
            <a href="#inicio" aria-label="Facebook">f</a>
            <a href="#inicio" aria-label="Instagram">◎</a>
            <a href="#inicio" aria-label="X">𝕏</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
