import React, { useState } from 'react';

import {
    Accordion,
    AccordionItem,
    AccordionItemHeading,
    AccordionItemButton,
    AccordionItemPanel,
    AccordionItemState
} from 'react-accessible-accordion';
import { MdOutlineArrowDropDown } from 'react-icons/md';
import './Value.css';
import h9 from '../../assets/images/h8.jpg';
import data from '../../utils/accordion';

// Demo styles

import 'react-accessible-accordion/dist/fancy-example.css';

const Value = () => {
    return (
        <section className='v-wrapper' id='values'>
            <div className='paddings innerWidth flexCenter v-container'>
                {/* left side*/}
                <div className='v-left'>
                    <div className='image-container'>
                        <img src={h9} alt='value-image'/>
                    </div>
                </div>
                {/*right side*/}
                <div className='flexColStart v-right'>
                    <span className='orangeText'>Our Values</span>
                    <span className='primaryText'>What We Offer You</span>
                    <span className='secondaryText2'>Making Realty a Reality. Your Dream Home Starts Here.<br/> Turning Keys, Opening Doors. Find Your Happy Place.</span>
                    <Accordion
                            className='accordion'
                            allowMultipleExpanded={false} //ensures only 1 section is expanded at a time
                            preExpanded={[0]} //element at index [0] is expanded by default
                            >
                        {
                            data.map((item, index) => {
                                const [ className, setClassName ] = useState(null);
                                return (
                                    <AccordionItem className={`accordionItem ${className}`} key={index} uuid={index}>
                                        <AccordionItemHeading>
                                            <AccordionItemButton className='flexCenter accordionButton'>
                                            <AccordionItemState>{({expanded}) => expanded ? setClassName('expanded') : setClassName('collapsed')}</AccordionItemState>
                                                <div className='flexCenter icon'>{item.icon}</div>
                                                <span className='primaryText'>{item.heading}</span>
                                                <div className='flexCenter icon'><MdOutlineArrowDropDown size={20}/></div>
                                            </AccordionItemButton>
                                        </AccordionItemHeading>
                                        <AccordionItemPanel className='secondaryText3'>{item.details}</AccordionItemPanel>
                                    </AccordionItem>
                                )
                            }
                                
                            )
                        }
                    </Accordion>
                </div>
            </div>
        </section>
    )
}

export default Value