import React from 'react';
import banniere from "../../Design/Visuel/ensamble de photo carré.png";
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import './styles.sass';
import { useIsMobile } from '../../utils';
import images from './images';

const CustomPrevButton = ({ onClick }) => (
    <div onClick={onClick} className="custom-button">
        {'<'}
    </div>
);

const CustomNextButton = ({ onClick }) => (
    <div onClick={onClick} className="custom-button">
        {'>'}
    </div>
);

const videoUrl = "https://www.dailymotion.com/embed/video/x8qc1jq?autoplay=1";
const audioUrl1 = require("../../Design/Video carouselle/Benjamin Danet sur France Bleu Saint-Etienne 310123.mp3");
const audioUrl2 = require("../../Design/Video carouselle/Danet Radio Activ 100223 8h00 (online-audio-converter.com).mp3");
const audioUrl3 = require("../../Design/Video carouselle/Danet Radio Activ 100223 8h30 (online-audio-converter.com).mp3");

const Presse = () => {
    const isMobile = useIsMobile();
    return (
        <div id='presse' className="Presse">
            <div className='container'>
                <div className='mainPresse'>
                    <div className='presseInformation'>
                        <div className='title'>PRESSE</div>
                        <div className='subtitle'>VU, LU, ENTENDU</div>
                    </div>
                    {!isMobile ?
                        <div className='carousel'>
                            <Carousel 
                                showArrows={false} 
                                showThumbs={false} 
                                showStatus={false} 
                                showIndicators={true}
                                renderArrowPrev={(onClickHandler) =>
                                    <CustomPrevButton onClick={onClickHandler} />
                                }
                                renderArrowNext={(onClickHandler) =>
                                    <CustomNextButton onClick={onClickHandler} />                        
                                }
                            >
                                <div>
                                    <iframe 
                                        title="DailyMotion Video"
                                        src={videoUrl}
                                        frameBorder="0"
                                        allowFullScreen
                                        width="100%"
                                        height="500px" // Ajustez la hauteur selon vos besoins
                                    />
                                </div>
                                {images.map((src, index) => (
                                    <div key={index}>
                                        <img src={src} alt={`Image ${index + 1}`} />
                                    </div>
                                ))}
                                <div className='audio'>
                                    <audio controls>
                                        <source src={audioUrl1} type="audio/mp3" />
                                        Your browser does not support the audio element.
                                    </audio>
                                </div>
                                <div className='audio'>
                                    <audio controls>
                                        <source src={audioUrl2} type="audio/mp3" />
                                        Your browser does not support the audio element.
                                    </audio>
                                </div>
                                <div className='audio'>
                                    <audio controls>
                                        <source src={audioUrl3} type="audio/mp3" />
                                        Your browser does not support the audio element.
                                    </audio>
                                </div>
                            </Carousel>
                        </div>
                        :    
                        <div className='carousel'>
                            <Carousel 
                                showArrows={false} 
                                showThumbs={false} 
                                showStatus={false} 
                                showIndicators={true}
                            >
                                <div>
                                    <iframe 
                                        title="DailyMotion Video"
                                        src={videoUrl}
                                        frameBorder="0"
                                        allowFullScreen
                                        width="100%"
                                        height="500px" // Ajustez la hauteur selon vos besoins
                                    />
                                </div>
                                {images.map((src, index) => (
                                    <div key={index}>
                                        <img src={src} alt={`Image ${index + 1}`} />
                                    </div>
                                ))}
                                <div className='audio'>
                                    <audio controls>
                                        <source src={audioUrl1} type="audio/mp3" />
                                        Your browser does not support the audio element.
                                    </audio>
                                </div>
                                <div className='audio'>
                                    <audio controls>
                                        <source src={audioUrl2} type="audio/mp3" />
                                        Your browser does not support the audio element.
                                    </audio>
                                </div>
                                <div className='audio'>
                                    <audio controls>
                                        <source src={audioUrl3} type="audio/mp3" />
                                        Your browser does not support the audio element.
                                    </audio>
                                </div>
                            </Carousel>
                        </div>
                    }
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
