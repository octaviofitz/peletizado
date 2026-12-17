import React from 'react';

import NavbarMobile from '../NavBarMobile/NavBarMobile';
import NavBarDesktop from '../NavBarDesktop/NavBarDesktop';
import Home from '../Home/Home';
import Footer from '../Footer/Footer';

/* import WhatsappBoton from '../Utility/WhatsappBoton/WhatsappBoton' */

// Sitio de una sola página: no hace falta react-router
function Router() {
    return (
        <>
            <NavbarMobile />
            <NavBarDesktop />
            <div className='body'>
                <Home />
                <Footer />
                {/* <WhatsappBoton /> */}
            </div>
        </>
    );
}

export default Router;
