import React from 'react';
import banniere from "../../Design/Visuel/Vert Preview produit.png"
import author from "../../Design/Visuel/Icon ‚crivant.png"
import page from "../../Design/Visuel/icon nompbre de page.png"
import date from "../../Design/Visuel/books_1f4da.png"
import arrow from "../../Design/Visuel/fleche Dans Elips SVG.svg"
import './styles.sass'

const ProductASSE = () => {

    return (
        <div className="Product">
            <div className='container'>
                <div className='mainProduct'>
                    <div className='informationSection'>
                        <div className='title'>LES 50 MEILLEURS JOUEURS DE L'ASSE</div>
                        <div className='subtitle'>PLONGEZ AU CŒUR DU MYTHE</div>
                        <div className='bookInformation'>
                            <div className='bookInformationText'><img src={author} alt='autheur'/>Benjamin DANET</div>
                            <div className='bookInformationText'><img src={page} alt='autheur'/>250 Pages</div>
                            <div className='bookInformationText'><img src={date} alt='autheur'/>Sortie : Décembre 2022</div>
                        </div>
                        <div className='barSeparation' />
                        <div className='bookInformation'>
                            <div className='bookInformationTextBlack'>22 EUROS</div>
                            <div className='bookInformationText' style={{fontFamily: 'Poppins Light', fontWeight: 'bold'}}><img src={page} alt='autheur'/>6,80 Euros – Frais d'envoi</div>
                        </div>
                        <div className='payButton'>
                            Ajouter ● 28,80 euros TTC 
                        </div>
                    </div>
                    <div className='moreInfo'>
                        <div className='text'>En savoir plus</div>
                        <div className='text' style={{fontWeight: 'bold'}}>{">"}</div>
                    </div>
                </div>
                <div className='productImage'>
                    <img src={banniere} alt="Bannière d'accueil"/>
                </div>
            </div>
        </div>
    );
};

export default ProductASSE;
