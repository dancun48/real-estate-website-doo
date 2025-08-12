import React from 'react';
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';
import 'swiper/css';
import './Residencies.css';
import data from '../../utils/slider.json';
import { sliderSettings } from '../../utils/common';

//importing all the images from the assets folder

import h10 from '../../assets/images/h9.jpg';
import h11 from '../../assets/images/h11.jpg';
import h12 from '../../assets/images/h12.jpg';
import h13 from '../../assets/images/h4.jpg';
import h14 from '../../assets/images/h1.jpg';
import h15 from '../../assets/images/h15.jpg';
import h16 from '../../assets/images/h16.jpg';


const Residencies = () => {

    //creating mapping between image names and imported images

    const imageMap = {
        'h10.jpg': h10,
        'h11.jpg': h11,
        'h12.jpg': h12,
        'h13.jpg': h13,
        'h14.jpg': h14,
        'h15.jpg': h15,
        'h16.jpg': h16
    }

    console.log(data)

    return (
        <section className='r-wrapper' id='residences'>
            <div className='paddings innerWidth r-container'>
                <div className='r-head flexColStart'>
                    <span className='orangeText'>Best Choices</span>
                    <span className='primaryText'>Popular Residences</span>
                </div>
                <Swiper {...sliderSettings}>
                    <SliderButtons />
                    {
                        data.map((card, index) => (
                            <SwiperSlide key={index}>
                                <div className='flexColStart r-card'>
                                    <img 
                                        src={imageMap[card.image]} 
                                        alt='homes'
                                            onError={(e) => {
                                                e.target.src = '../../assets/images/default-h.jpg'
                                            }}/>
                                    <span className='secondaryText r-price'>
                                        <span className='orangeText'>KES</span>
                                        <span className='text-lg'>{card.price}</span>
                                    </span>
                                    <span className='primaryText'>{card.name}</span>
                                    <span className='secondaryText'>{card.details}</span>
                                    
                                </div>
                            </SwiperSlide>
                        ))
                    }
                </Swiper>
            </div>
        </section>
    )
}

export default Residencies

const SliderButtons = () =>{
    const swiper = useSwiper();

    return (
        <div className='flexCenter r-button'>
            <button
                onClick={() => swiper.slidePrev()}>
                &lt;
            </button>
            <button
                onClick={() => swiper.slideNext()}>
                &gt;
            </button>
        </div>
    )
}
