
import React, { useState } from 'react';
import './Header.css';
import logo from '../../assets/images/logo.png';
import { BiMenuAltRight } from 'react-icons/bi';
import OutsideClickHandler from 'react-outside-click-handler';

const Header = () => {

    const [ menuOpen, setMenuOpen ] = useState(false);

    const getMenuStyles = (menuOpen) => {
        if(document.documentElement.clientWidth <= 800){
            return {right: !menuOpen && "-100%"}
        }
    }

    return (

        <section className='h-wrapper'>
            <div className='flexCenter paddings innerWidth h-container'>
                <img src={logo} className='w-24 rounded-lg'/>

                <OutsideClickHandler 
                        onOutsideClick={() => {setMenuOpen(false)}}>
                    <div className='flexCenter h-menu' style={getMenuStyles(menuOpen)} onClick={() => {setMenuOpen(false)}}>
                        <a href='#residences'>Residences</a>
                        <a href='#values'>Our Values</a>
                        <a href='#contact'>Contact Us</a>
                        <a href='#getstarted'>Get Started</a>
                        <button className='btn'>
                            <a href='#contact'>Contact</a>
                        </button>
                    </div>
                </OutsideClickHandler>
                <div className='menu-icon' onClick={() => setMenuOpen((prev) => !prev)}>
                    <BiMenuAltRight size={30} />
                </div>
            </div>
            
        </section>
    )
}

export default Header