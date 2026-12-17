import React from 'react';

import logoVulgel from '../../IMG/marcas/vulgel.webp';
import logoBentonita from '../../IMG/marcas/bentonita.webp';
import logoRubicat from '../../IMG/marcas/rubicat.webp';

import './nuestrasMarcas.css';

const marcas = [
    {
        nombre: 'Vulgel',
        logo: logoVulgel,
        rubro: 'Nutrición animal',
        titulo: 'Secuestrante de micotoxinas',
        descripcion: 'Aglutinante natural de alto rendimiento para bovinos y otras especies.',
        url: 'https://secuestrantemicotoxinas.com.ar/',
        ancho: 575,
        alto: 240,
    },
    {
        nombre: 'Bentonita',
        logo: logoBentonita,
        rubro: 'Bentonita',
        titulo: 'Bentonita sódica natural',
        descripcion: 'Bentonita certificada de nuestro yacimiento para cada industria.',
        url: 'https://bentonita.com.ar/',
        ancho: 200,
        alto: 194,
    },
    {
        nombre: 'Rubicat',
        logo: logoRubicat,
        rubro: 'Mascotas',
        titulo: 'Arena sanitaria',
        descripcion: 'Venta de arena sanitaria para gatos elaborada a base de bentonita.',
        url: 'https://rubicat.com.ar/',
        ancho: 460,
        alto: 138,
    },
];

function NuestrasMarcas() {
    return (
        <section className='nuestrasMarcas' id='marcas'>
            <div className='nuestrasMarcas__contenido'>
                <p className='paratexto'>Desde el yacimiento hasta tu negocio</p>
                <h3 className='titulo'>Nuestras Marcas</h3>
                <p className='descripcion'>Productos a base de bentonita, elaborados por nosotros para cada industria.</p>

                <div className='cards'>
                    {marcas.map((marca) => (
                        <a
                            key={marca.nombre}
                            href={marca.url}
                            target='_blank'
                            rel='noreferrer noopener'
                            className='card'
                        >
                            <div className='logoContainer'>
                                <img src={marca.logo} alt={marca.nombre} className={`logoMarca logo-${marca.nombre.toLowerCase()}`} width={marca.ancho} height={marca.alto} loading='lazy' decoding='async' />
                            </div>
                            <div className='contenidoMarca'>
                                <span className='rubro'>{marca.rubro}</span>
                                <h4 className='tituloMarca'>{marca.titulo}</h4>
                                <p className='dataMarca'>{marca.descripcion}</p>
                                <span className='botonMarca'>
                                    Visitar sitio <span aria-hidden='true' className='flecha'>→</span>
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default NuestrasMarcas;
