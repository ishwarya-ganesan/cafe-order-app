import { FaIndianRupeeSign } from 'react-icons/fa6';
import './cartItem.css';
import { RiDeleteBinLine } from 'react-icons/ri';
import { useContext } from 'react';
import { CafeContext } from '../context/CafeContext';

export default function CartItem({cartValue, menuItem}) {

    const {removeCartItem} = useContext(CafeContext);

    return (
        <>
            <div className="cart-container">
                <div className='cart-item'>
                    <div className='cart-item-image'><img src={menuItem.image} alt="" /></div>
                    <div className='cart-item-details'>
                        <div className='cart-item-1'>
                            <h4>{menuItem.name}</h4>
                            <div className='item-price'>
                                <FaIndianRupeeSign />
                                <span>{menuItem.price}</span>
                            </div>
                        </div>
                        <div className='cart-item-2'>
                            <p>Qty: {cartValue.qty  }</p>
                            <RiDeleteBinLine className='deleteIcon' onClick={() => removeCartItem(cartValue.id)}/>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}