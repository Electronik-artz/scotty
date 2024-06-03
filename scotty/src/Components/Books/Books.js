import React from 'react';
import asse from "../../Design/Visuel/Vert Preview produit.png"
import om from "../../Design/Visuel/Bleu Preview produit.png"
import psg from "../../Design/Visuel/bientotDispo.png"
import './styles.sass'

const Books = () => {

    return (
        <div className="books">
           <div className='container'>
                <div className='booksList'>
                    <div className='book'>
                        <div className='bookName'>
                            <div className='title'>LES 50 MEILLEURS JOUEURS DE L'ASSE</div>
                            <div className='subtitle'>PLONGEZ AU CŒUR DU MYTHE</div>
                        </div>
                        <img src={asse} alt='ImageASSE' />
                    </div>
                    <div className='book'>
                        <div className='bookName'>
                            <div className='title'>LES 50 MEILLEURS JOUEURS DE L'OM</div>
                            <div className='subtitle'>REVIVEZ UN SIECLE D'AMOUR FOOT !</div>
                        </div>
                        <img src={om} alt='ImageOM' />
                    </div>
                    <div className='book' style={{position: 'relative', top: '158px'}}>
                        <img src={psg} alt='ImageOM' />
                    </div>
                </div>
           </div>
        </div>
    );
};

export default Books;
