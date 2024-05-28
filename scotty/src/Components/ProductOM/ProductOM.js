import React from 'react';
import banniere from "../../Design/Visuel/Bleu Preview produit.png"
import './styles.sass'

const ProductOM = () => {

    return (
        <div className="Product">
            <div className='container'>
                <div className='productImage'>
                    <img src={banniere} alt="Bannière d'accueil"/>
                </div>
                <div className='mainProduct'>
                    
                    
                </div>
            </div>
        </div>
    );
};

export default ProductOM;
