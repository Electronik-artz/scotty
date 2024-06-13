import React, { useRef, useEffect } from 'react';
import banniere from "../../Design/Visuel/ensamble de photo carré.png";
import { Carousel } from 'react-responsive-carousel';
import Player from '@vimeo/player';
import YouTube from 'react-youtube';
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

const vimeoVideoIds = ["955672108", "956839202", "956840620"];
const youtubeVideoId = "MLjgeZj-Ekw";
const audioUrls = [
    require("../../Design/Video carouselle/Benjamin Danet sur France Bleu Saint-Etienne 310123.mp3"),
    require("../../Design/Video carouselle/Danet Radio Activ 100223 8h00 (online-audio-converter.com).mp3"),
    require("../../Design/Video carouselle/Danet Radio Activ 100223 8h30 (online-audio-converter.com).mp3"),
    require("../../Design/Video carouselle/Lamperti-FB-Provence.mp3")
];

const Presse = () => {
    const isMobile = useIsMobile();
    const vimeoPlayerRefs = [useRef(null), useRef(null), useRef(null)];
    const youtubePlayerRef = useRef(null);
    const audioRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

    useEffect(() => {
        vimeoPlayerRefs.forEach((ref, index) => {
            if (ref.current) {
                ref.current = new Player(`vimeo-player-${index + 1}`, {
                    id: vimeoVideoIds[index],
                    width: '100%',
                    height: '500px',
                    autoplay: false,
                    muted: false,
                });
            }
        });

        return () => {
            vimeoPlayerRefs.forEach((ref) => {
                if (ref.current) {
                    ref.current.unload();
                }
            });
        };
    }, []);

    const handleMedia = () => {
        vimeoPlayerRefs.forEach((ref) => {
            if (ref.current) {
                ref.current.pause().catch((error) => {
                    console.error(`Error pausing Vimeo video:`, error);
                });
            }
        });
        if (youtubePlayerRef.current && youtubePlayerRef.current.pauseVideo) {
            youtubePlayerRef.current.pauseVideo();
        }
        audioRefs.forEach((ref) => {
            if (ref.current) {
                ref.current.pause();
            }
        });
    };

    const onYouTubeReady = (event) => {
        youtubePlayerRef.current = event.target;
    };

    const handleCarouselChange = () => {
        handleMedia();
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
                            onChange={handleCarouselChange}
                        >
                            {vimeoVideoIds.map((id, index) => (
                                <div key={id}>
                                    <div id={`vimeo-player-${index + 1}`} style={{ width: '100%', height: '500px' }}></div>
                                </div>
                            ))}
                            <div>
                                <YouTube
                                    videoId={youtubeVideoId}
                                    opts={{
                                        width: '100%',
                                        height: '500px',
                                        playerVars: { autoplay: 0, mute: 0 },
                                    }}
                                    onReady={onYouTubeReady}
                                />
                            </div>
                            {images && images.map((src, index) => (
                                <div key={index}>
                                    <img src={src} alt={`Image ${index + 1}`} />
                                </div>
                            ))}
                            {audioUrls.map((url, index) => (
                                <div className='audio' key={index}>
                                    <audio ref={audioRefs[index]} controls>
                                        <source src={url} type="audio/mp3" />
                                        Your browser does not support the audio element.
                                    </audio>
                                </div>
                            ))}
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
