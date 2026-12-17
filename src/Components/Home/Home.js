import React, { lazy, Suspense } from 'react';


import Header from '../Header/Header';
import Solucion from '../Solucion/Solucion';
import Ventajas from '../Ventajas/Ventajas';
import Identificacion from '../Identificacion/Identificacion';
import Trazabilidad from '../Trazabilidad/Trazabilidad';
import NuestrasMarcas from '../NuestrasMarcas/NuestrasMarcas';

// El formulario usa MUI, EmailJS y SweetAlert: se carga aparte para no frenar la carga inicial
const Contacto = lazy(() => import('../Contacto/Contacto'));

function Home() {

    return (
        
        <div>
            <Header />
            <Solucion />
            <Ventajas />
            <Identificacion />
            <Trazabilidad />
            {/* <CasoExito /> */}
            <NuestrasMarcas />
            <Suspense fallback={<div id='contacto' style={{ minHeight: '900px', background: 'var(--lima)' }} />}>
                <Contacto />
            </Suspense>
        </div>
    );
}

export default Home;
