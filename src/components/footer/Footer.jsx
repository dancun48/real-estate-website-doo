import React from 'react';
import './Footer.css';
import logo from '../../assets/images/logo.png';
import address from '../../assets/images/address4.png';
import linkedin from '../../assets/images/ld.png';
import whatsapp from '../../assets/images/ws.png';
import twitter from '../../assets/images/tt.png';

const Footer = () => {
    return (
        <section className='f-wrapper'>
            <div className='paddings innerWidth flexCenter f-container'>

                {/*left side*/}
                <div className='flexColStart f-left'>
                    <img src={logo}  className='w-24 rounded-lg'/>
                    <span className='secondaryText'>Building a Legacy, One Property at a Time</span>
                    <div className='flexCenter gap-2'>
                        <img src={linkedin} className='w-8 cursor-pointer socials'/>
                        <img src={whatsapp} className='w-8 cursor-pointer socials'/>
                        <img src={twitter} className='w-8 cursor-pointer socials'/>
                    </div>
                    
                </div>
                {/*right side*/}
                <div className='flexColStart f-right'>
                    <span className='primaryText'>Information</span>
                    <span><img src={address} className='w-6 pb-2 cursor-pointer'/></span>
                    <span className='secondaryText'>124 Cronch Street, Venus 4527, Flytrap</span>

                    <div className='flexCenter f-menu cursor-pointer secondaryText font-semibold'>
                        <span>Residencies</span>
                        <span>Our Values</span>
                        <span>Contact Us</span>
                        <span>Get Started</span>
                    </div>
                </div>
            </div>

        </section>
    )
}

export default Footer