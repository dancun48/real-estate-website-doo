import React, { useState } from 'react';
import './Hero.css';
import h3 from '../../assets/images/h3.jpg';
import '../../../src/index.css';
import { HiLocationMarker } from 'react-icons/hi';
//import Counter from './Counter';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';



const Hero = () => {

    const [ count, setCount ] = useState(false);

    const counter = () => {

    return (
        <ScrollTrigger onEnter={() => setCount(true)} onExit={() => setCount(false)}>
            {count && <CountUp start={35000} end={40000} delay={4} />}
        </ScrollTrigger>
        
    )
}

    return (
        <section className='hero-wrapper'>
            <div className='paddings innerWidth flexCenter hero-container'>

                {/*left-section*/}
                <div className='flexColStart hero-left'>
                    <div className='hero-title'>
                    <div className='orange-circle'/>
                        <motion.h1
                                initial={{y: '2rem', opacity: 0}}
                                animate={{y: 0, opacity: 1}}
                                transition={{duration: 3, type: 'spring'}}>
                            Your <br/>Dream Home <br/>Awaits
                        </motion.h1>
                    </div>
                    <div className='flexColStart hero-des'>
                        <span className='secondaryText2'>Real Estate Without the Hassle</span>
                        <span className='secondaryText2'>Going Above and Beyond To Find Your Next Hom.Your Realtor for Life!</span>
                    </div>
                    <div className='search-bar'>
                        <HiLocationMarker className='text-blue-700 text-[25px]' />
                        <input type='text' className=' border border-gray-200'/>
                        <button className='btn'>Search</button>
                    </div>
                    <div className='flexCenter stats'>
                        <div className='flexColStart stat'>
                            <div>
                                {counter.count= <CountUp start={35000} end={40000} delay={1} />}
                                <span>+</span>
                                <p className='secondaryText'>Premium Products</p>
                            </div>
                        </div>
                        <div className='flexColStart stat'>
                            <div>
                                {counter.count= <CountUp start={1950} end={2010} delay={1} />}
                                <span>+</span>
                                <p className='secondaryText'>Happy Customers</p>
                            </div>
                        </div>
                        <div className='flexColStart stat'>
                            <div>
                                {counter.count= <CountUp end={45} delay={1} />}
                                <span>+</span>
                                <p className='secondaryText'>Awards</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/*right-section*/}
                <motion.div
                    initial={{x: '7rem', opacity: 0}}
                    animate={{x: 0, opacity: 1}}
                    transition={{duration: 3, type: 'spring'}} className='flexCenter hero-right'>
                    <div className='image-container'>
                        <img src={h3} />
                    </div>
                </motion.div>
            </div>
        </section>
    )
    }

export default Hero