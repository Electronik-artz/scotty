import React from 'react';
import banniere from "../../Design/Visuel/ensamble de photo carré.png";
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import './styles.sass';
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

const Presse = () => {
    return (
        <div id='presse' className="Presse">
            <div className='container'>
                <div className='mainPresse'>
                    <div className='title'>PRESSE</div>
                    <div className='subtitle'>VU, LU, ENTENDU</div>
                    <div className='carousel'>
                        <Carousel 
                            showArrows={true} 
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
                        </Carousel>
                    </div>
                </div>
                <div className='imagePresse'>
                    <img src={banniere} alt="Images presse"/>
                </div>
            </div>
        </div>
    );
};

export default Presse;
