
import React, { useState } from 'react';
import CountUp from 'react-countup';
import ScrollTrigger from 'react-scroll-trigger';

const Counter = () => {

    const [ count, setCount ] = useState(false);

    return (
        <ScrollTrigger onEnter={() => setCount(true)} onExit={() => setCount(false)}>
            <div className='text-[34px] text-white text-center p-4'>
                <h1>
                    {count && <CountUp start={38000} end={40000} delay={0} />}
                </h1>
            </div>
        </ScrollTrigger>
        
    )
}

export default Counter