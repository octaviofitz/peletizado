import React from "react";
import "./navBarDesktop.css";

// El logo está en public/ para poder usarlo también en el HTML precargado (public/index.html)
const Logo = `${process.env.PUBLIC_URL}/img/logo.webp`;

function NavBarDesktop() {
  return (
    <header className="navDesktop">
      <div className="navDesktop__inner">

        <a href="#top" className="navDesktop__brand">
          <img src={Logo} alt="Aglupel Eco" className="logo" width="383" height="100" />
        </a>

        <nav
          className="navDesktop__links"
          aria-label="Navegación principal"
        >
          <a href="#nosotros" className="navDesktop__link">
            Nosotros
          </a>

          <a href="#ventajas" className="navDesktop__link">
            Ventajas
          </a>

          <a href="#identificacion" className="navDesktop__link">
            Identificación
          </a>

          <a href="#contacto" className="navDesktop__cta">
            CONTACTO
          </a>
        </nav>

      </div>
    </header>
  );
}

export default NavBarDesktop;
