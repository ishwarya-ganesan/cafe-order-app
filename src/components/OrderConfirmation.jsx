import { GiPartyPopper } from 'react-icons/gi';
import success from '../assets/success.png';
import confetti from '../assets/confetti.png';
import './OrderConfirmation.css';
import { FaIndianRupeeSign, FaRegClock } from 'react-icons/fa6';
import { FaShoppingBag } from 'react-icons/fa';
import { CgNotes } from 'react-icons/cg';
import { IoMdRefresh } from 'react-icons/io';
import { useContext, useState } from 'react';
import { CafeContext } from '../context/CafeContext';

export default function OrderConfirmation() {

    const { subtotal, cartItem, setCartItem } = useContext(CafeContext);
    const [showConfirmation, setShowConfirmation] = useState(true);

    const handleStartNewOrder = () => {
        console.log("button clicked");
        
        setShowConfirmation(false);
        setCartItem([]);
    }
   
    return (
        <>
            {showConfirmation &&
                <div className='overlay'>
                    <div className='order-confirmation-div'
                        onClick={() => setShowConfirmation(false)}>
                        <div>
                            <img className="confetti" src={confetti} alt="" />
                            <div className='success-div'><img className="success" src={success} alt="" height="50px" width="50px" /></div>
                            <div className='order-confirmation-text'>
                                <GiPartyPopper />
                                <h3>Order Confirmed</h3>
                            </div>
                            <p className='order-confirm-para'>Your order has been placed successfully.</p>
                            <table >
                                <tbody>
                                    <tr className='oc-tr'>
                                        <td className="oc-icon"><CgNotes /></td>
                                        <td>Order: #<b>{1024}</b></td>
                                    </tr>
                                    <tr className='oc-tr'>
                                        <td className="oc-icon"><FaShoppingBag /></td>
                                        <td>Order Type: <b>Takeaway</b></td>
                                    </tr>
                                    <tr className='oc-tr'>
                                        <td className="oc-icon"><FaIndianRupeeSign /></td>
                                        <td>Total: <b>{subtotal}</b></td>
                                    </tr>
                                    <tr className='oc-tr'>
                                        <td className="oc-icon"><FaRegClock /></td>
                                        <td>Estimated time: <b>20-25 mins</b></td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className='order-confirm-start-new'>
                                <IoMdRefresh />
                                <button className='start-new-btn' onClick={handleStartNewOrder}>Close</button>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </>
    )
}