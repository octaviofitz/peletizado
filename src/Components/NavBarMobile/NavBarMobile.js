import React from 'react';
import './navBarMobile.css';

// El logo está en public/ para poder usarlo también en el HTML precargado (public/index.html)
const Logo = `${process.env.PUBLIC_URL}/img/logo.webp`;

function NavBarMobile() {
  return (
    <div className="navMobile">

      <a href="#top" className="logoBox">
        <img src={Logo} alt='Logo Aglupel Eco' className='logo' width='383' height='100' />
      </a>

      <a href="#contacto" className="ctaMobile">CONTACTO</a>

    </div>
  );
}

export default NavBarMobile;
