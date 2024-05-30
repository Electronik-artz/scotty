import React from 'react';
import banniere from "../../Design/Visuel/new visu qui somme nous.png"
import logo from "../../Design/Visuel/Logo scotty.png"
import mail from "../../Design/Visuel/Mail bouton Svg.svg"
import twitter from "../../Design/Visuel/X bouton Svg.svg"
import facebook from "../../Design/Visuel/fb bouton Svg.svg"
import './styles.sass'

const Contact = () => {

    return (
        <div className="contact">
            <div className='container'>
                <div className='mainContact'>
                    <img src={logo} alt='logo editions scotty' />
                    <div className='title'>LES EDITIONS SCOTTY</div>
                    <div className='description'>Les Editions Scotty, du nom du héros du film « Vertigo » d’Alfred Hitchcock, publient des livres dans le domaine de la culture, des loisirs et du divertissement. Nous privilégions l’histoire, la trajectoire humaine et la dimension affective.</div>
                    <div className='barSeparation' />
                    <div className='address'>
                        <p>🏠 144 avenue Charles de Gaulle, 92200 Neuilly-sur-Seine</p>
                    </div>
                    <div className='reseau'>
                        <div onClick={() => console.log("Mail")}>
                            <img src={mail} alt='mail'/>
                        </div>
                        <div onClick={() => console.log("X")}>
                            <img src={twitter} alt='x'/>
                        </div>
                        <div onClick={() => console.log("Facebook")}>
                            <img src={facebook} alt='facebook'/>
                        </div>
                    </div>
                </div>
                <div className='contactImage'>
                    <img src={banniere} alt="Bannière de contacte"/>
                </div>
            </div>
        </div>
    );
};

export default Contact;
