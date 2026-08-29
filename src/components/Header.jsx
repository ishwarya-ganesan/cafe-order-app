import { IoCartOutline } from 'react-icons/io5';
import coffeeLogo from '../assets/coffee-logo.png';
import { CafeContext } from '../context/CafeContext';
import { useContext } from 'react';

export default function Header() {

    const {cartItem} = useContext(CafeContext);
    const cartLength = cartItem.length;

    return (
        <>
            <section className='header'>
                {/* first */}
                <div className='header-div-first'>
                    <img className='logo' src={coffeeLogo} alt="" />
                    <h2 className='header-text'>Brew & Bite</h2>
                    <p className='header-para'>Freshly made, just for you</p>
                </div>
                {/* last */}
                <div className='header-cart'>
                    <IoCartOutline className='cart-icon'/>
                    <div>{cartLength}</div>
                </div>
            </section>
        </>
    );
}