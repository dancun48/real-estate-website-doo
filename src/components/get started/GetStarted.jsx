import React from 'react';
import './GetStarted.css';

const GetStarted = () => {
    return (
        <section className='g-wrapper' id='getstarted'>
            <div className='paddings innerWidth g-container'>
                <div className='flexColCenter inner-container'>
                    <span className='primaryText'>Get Started with Hoome!</span>
                    <span className='secondaryText'>Subscribe for Super Attractive price quotes from your trusted Real Estate Partner.<br/> Your dream home is just a CLICK away!</span>
                    <button className='btn'>
                        <a href='mailto:duncanochieng48@gmail.com'>Get Started</a>
                    </button>
                </div>
            </div>

        </section>
    )
}

export default GetStarted