import React from 'react';
import banniere from "../../Design/Visuel/Vert Preview produit.png"
import './styles.sass'

const ProductASSE = () => {

    return (
        <div className="Product">
            <div className='container'>
                <div className='mainProduct'>
                    <div className='title'>PLONGER AU CŒUR DU MYTHE.</div>
                </div>
                <div className='productImage'>
                    <img src={banniere} alt="Bannière d'accueil"/>
                </div>
            </div>
        </div>
    );
};

export default ProductASSE;
