import React from 'react';
import './solucion.css';

// La imagen está en public/ para poder usarla también en el HTML precargado (public/index.html)
const imgNueva = `${process.env.PUBLIC_URL}/img/nosotros.webp`;

function Solucion() {
  return (
    <section className='solucion' id='nosotros'>
      <div>
        <p className='paratexto'>Nosotros</p>
        <h3 className='titulo'>La Solución para la Máxima Cohesión</h3>
        <p className='texto'>
        <strong>AGLUPEL ECO</strong> aprovecha las propiedades adhesivas de la bentonita sódica natural para dar forma, consistencia y resistencia a materiales peletizados.
        </p>
        <p className='texto'>
        Está diseñado para procesos de peletizado que buscan minimizar las pérdidas por desgaste, prevenir el desgranamiento y optimizar la dureza final del producto durante su manipulación, transporte y uso.
        </p>
        <p className='texto destacado'><strong>Asegure la resistencia a la compresión y la durabilidad de sus pellets.</strong></p>
       
      </div>

      <div className="solucion__media">
        <img className='img' src={imgNueva} alt="Pellets aglutinados con Aglupel Eco" width="720" height="620" loading="lazy" decoding="async" />
      </div>
    </section>
  );
}

export default Solucion;