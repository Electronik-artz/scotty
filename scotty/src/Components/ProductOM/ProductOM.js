import React, { useState } from 'react';
import banniere from "../../Design/Visuel/Photo produi 1 OM.png"
import author from "../../Design/Visuel/Icon ‚crivant.png"
import page from "../../Design/Visuel/icon nompbre de page.png"
import date from "../../Design/Visuel/books_1f4da.png"
import banniereInfo from "../../Design/Visuel/Om ENSAVPLUS v8.png";
import { useIsMobile } from '../../utils'
import './styles.sass'

const ProductOM = () => {

    const [info, setInfo] = useState(false);

    const showInfo = () => {
        setInfo(!info);
    };

    const handleClick = () => {
        window.location.href = 'https://www.paypal.com/ncp/payment/T5CEXQ6KNMXH6';
    };

    const isMobile = useIsMobile();
    
    return (
        <div id='produit-om' className="Product">
            <div className='container'>
                <div className='mainProduct'>
                    <div className='informationSection'>
                        <div className='title'>LES 50 MEILLEURS JOUEURS DE L'OM</div>
                        <div className='subtitle'>REVIVEZ UN SIECLE D'AMOUR FOOT !</div>
                        <div className='bookInformation'>
                            <div className='bookInformationText'><img src={author} alt='autheur'/>Fabrice LAMPERTI</div>
                            <div className='bookInformationText'><img src={page} alt='autheur'/>250 Pages</div>
                            <div className='bookInformationText'><img src={date} alt='autheur'/>Sortie : Décembre 2022</div>
                        </div>
                        <div className='barSeparation' />
                        <div className='bookInformation'>
                            <div className='bookInformationTextBlack'>22 EUROS</div>
                            <div className='bookInformationText'><img src={page} alt='autheur'/>6,80 Euros – Frais d'envoi</div>
                        </div>
                        <div className='payButtonDiv'>
                            <div className='payButton' onClick={() => handleClick()}>
                                Ajouter ● 28,80 euros TTC
                            </div>
                        </div>
                    </div>
                    {!isMobile &&
                        <div className='moreInfo'>
                            <div className='text' onClick={showInfo}>En savoir plus</div>
                            <div className='text' style={{ fontWeight: 'bold' }} onClick={showInfo}>{!info ? ">" : "X"}</div>
                        </div>
                    }
                </div>
                {!isMobile &&
                    <div className='productImage'>
                        <img src={banniere} alt="Bannière d'accueil" className={!info ? '' : 'hidden'} />
                        <img src={banniereInfo} alt="Bannière d'accueil" className={info ? '' : 'hidden'} />
                    </div>
                }
            </div>
        </div>
    );
};

export default ProductOM;
