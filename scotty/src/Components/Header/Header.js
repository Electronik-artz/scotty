import React, { useState, useEffect } from 'react';
import banniere from "../../Design/Visuel/Banniere Home page.png"
import book from "../../Design/Visuel/Livre qui vole PNG.png"
import shadow from "../../Design/Visuel/ombre_svg.svg"
import arrow from "../../Design/Visuel/right-arrow.svg"
import QaASSE from "../../Design/Visuel/Quick acces ASSE.png"
import QaOM from "../../Design/Visuel/Quick acces OM.png"
import './styles.sass'

const Header = () => {

    const [bookOffset, setBookOffset] = useState({ xOffset: 0, yOffset: 0 });
    const [width, setWidth] = useState(Number(window.innerWidth));

    const handleWindowSizeChange = () => {
        setWidth(window.innerWidth);
    }

    const bookStyle = {
        transform: `translate(${bookOffset.xOffset}px, ${bookOffset.yOffset}px)`
      };

    useEffect(() => {
        const handleMouseMove = (event) => {
          const { clientX, clientY } = event;
          const xOffset = (clientX / window.innerWidth - 0.5) * 30;
          const yOffset = (clientY / window.innerHeight - 0.5) * 30;
          setBookOffset({ xOffset, yOffset });
        };
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', handleWindowSizeChange);
        return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleWindowSizeChange);
        };
    }, []);

    return (
        <div className="header">
            <div className='container'>
                <div className='imageHeader'>
                    <img src={banniere} alt="Bannière d'accueil"/>
                    <div className='quickAcces'>
                        <div className='quickAccesTitle'>Accès rapide <img className='quickAccesArrow' src={arrow} alt="fleche de l'acces rapide"/></div>
                        <div className='quickAccesImages'>
                            <img src={QaASSE} alt="acces rapide ASSE"/>
                            <img src={QaOM} alt="acces rapide OM"/>
                        </div>
                    </div>
                </div>
                <div className='mainHeader'>
                    <div className='title'>EDITIONS SCOTTY</div>
                    <div className='book'>
                        <img src={book} style={bookStyle} alt="Livre d'accueil"/>
                        <img className='bookShadow' src={shadow} alt='ombre du livre'/>
                    </div>
                    <div className='navigationHeader'>
                        <div className='navigationContainer'>
                            <div className='navigationButton' onClick={() => console.log("coucou")}>Nos Livres</div>
                            <div className='navigationButton' onClick={() => console.log("coucou")}>Nos réseaux</div>
                            <div className='navigationButton' onClick={() => console.log("coucou")}>Qui sommes nous ?</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;
