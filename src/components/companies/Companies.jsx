import React from 'react';
import '../../../src/index.css';
import './Companies.css';
import company1 from '../../assets/images/company1.jpg'
import company5 from '../../assets/images/company5.jpg'
import company4 from '../../assets/images/company4.jpg'
import company3 from '../../assets/images/company3.jpg'
import company2 from '../../assets/images/company2.jpg'

const Companies = () => {
    return (
        <section className='c-wrapper'>
            <div className='paddings innerWidth flexCenter cm-container'>
                <img src={company1} />
                <img src={company5} />
                <img src={company3} />
                <img src={company4} />
                <img src={company2} />
            </div>
        </section>
    )
}

export default Companies