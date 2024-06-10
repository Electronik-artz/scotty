import React, { useRef, useEffect } from 'react';
import banniere from "../../Design/Visuel/ensamble de photo carré.png";
import { Carousel } from 'react-responsive-carousel';
import Player from '@vimeo/player';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import './styles.sass';
import { useIsMobile } from '../../utils';
import images from './images';

const CustomPrevButton = ({ onClick, handleMedia }) => (
    <div onClick={() => { handleMedia(); onClick(); }} className="custom-button">
        {'<'}
    </div>
);

const CustomNextButton = ({ onClick, handleMedia }) => (
    <div onClick={() => { handleMedia(); onClick(); }} className="custom-button">
        {'>'}
    </div>
);

const videoId = "955672108";  // Remplacez par l'ID de votre vidéo Vimeo
const audioUrl1 = require("../../Design/Video carouselle/Benjamin Danet sur France Bleu Saint-Etienne 310123.mp3");
const audioUrl2 = require("../../Design/Video carouselle/Danet Radio Activ 100223 8h00 (online-audio-converter.com).mp3");
const audioUrl3 = require("../../Design/Video carouselle/Danet Radio Activ 100223 8h30 (online-audio-converter.com).mp3");

const Presse = () => {
    const isMobile = useIsMobile();
    const vimeoPlayerRef = useRef(null);
    const audioRefs = [useRef(null), useRef(null), useRef(null)];

    useEffect(() => {
        vimeoPlayerRef.current = new Player('vimeo-player', {
            id: videoId,
            width: '100%',
            height: '500px',
            autoplay: false,
            muted: false,
        });

        return () => {
            if (vimeoPlayerRef.current) {
                vimeoPlayerRef.current.unload();
            }
        };
    }, []);

    const handleMedia = () => {
        if (vimeoPlayerRef.current) {
            vimeoPlayerRef.current.pause().catch((error) => {
                console.error("Error pausing Vimeo video:", error);
            });
        }
        audioRefs.forEach((ref) => {
            if (ref.current) {
                ref.current.pause();
            }
        });
    };

    return (
        <div id='presse' className="Presse">
            <div className='container'>
                <div className='mainPresse'>
                    <div className='presseInformation'>
                        <div className='title'>PRESSE</div>
                        <div className='subtitle'>VU, LU, ENTENDU</div>
                    </div>
                    <div className='carousel'>
                        <Carousel 
                            showArrows={!isMobile} 
                            showThumbs={false} 
                            showStatus={false} 
                            showIndicators={true}
                            renderArrowPrev={(onClickHandler) =>
                                !isMobile && <CustomPrevButton onClick={onClickHandler} handleMedia={handleMedia} />
                            }
                            renderArrowNext={(onClickHandler) =>
                                !isMobile && <CustomNextButton onClick={onClickHandler} handleMedia={handleMedia} />
                            }
                            onChange={handleMedia}
                        >
                            <div>
                                <div id="vimeo-player" style={{ width: '100%', height: '500px' }}></div>
                            </div>
                            {images.map((src, index) => (
                                <div key={index}>
                                    <img src={src} alt={`Image ${index + 1}`} />
                                </div>
                            ))}
                            <div className='audio'>
                                <audio ref={audioRefs[0]} controls>
                                    <source src={audioUrl1} type="audio/mp3" />
                                    Your browser does not support the audio element.
                                </audio>
                            </div>
                            <div className='audio'>
                                <audio ref={audioRefs[1]} controls>
                                    <source src={audioUrl2} type="audio/mp3" />
                                    Your browser does not support the audio element.
                                </audio>
                            </div>
                            <div className='audio'>
                                <audio ref={audioRefs[2]} controls>
                                    <source src={audioUrl3} type="audio/mp3" />
                                    Your browser does not support the audio element.
                                </audio>
                            </div>
                        </Carousel>
                    </div>
                </div>
                {!isMobile &&
                    <div className='imagePresse'>
                        <img src={banniere} alt="Images presse"/>
                    </div>
                }
            </div>
        </div>
    );
};

export default Presse;
