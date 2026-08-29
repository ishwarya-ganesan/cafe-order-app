import { GoDotFill } from 'react-icons/go'
import { FaIndianRupeeSign } from 'react-icons/fa6'
import './MenuCard.css'
import { useContext } from 'react'
import { CafeContext } from '../context/CafeContext.jsx'


export default function MenuCard({ item }) {

    const {addToCart, decreaseQuantity, cartItem } = useContext(CafeContext);

    return (
        <>
            <div className="card">
                <img src={item.image} alt="coffee-image" />
                <div className='card-content'>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <div className='card-price-div'>
                        <div className='item-status'>
                            <GoDotFill className='dot' />
                            <span>
                                {item.available === true ? "Available" : "Not Available"}
                            </span>
                        </div>
                        <div className='item-price'>
                            <FaIndianRupeeSign />
                            <span >{item.price}</span>
                        </div>
                    </div>
                    <div className='card-button-div'>
                        <button className='minus' onClick={()=>{decreaseQuantity(item)}}>-</button>
                        <span>{cartItem.find(val => (val.id === item.id))?.qty || 0}</span>
                        <button className='plus' onClick={() => {
                            addToCart(item)
                        }}>+</button>
                    </div>
                </div>
            </div>
        </>
    )
}