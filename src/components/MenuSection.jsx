import { IoBagHandleSharp, IoSearchOutline } from "react-icons/io5";
import menuData from '../data/menuData.js';
import discountData from '../data/discountData.js';
import MenuCard from "./MenuCard";
import CartItem from "./CartItem.jsx";
import { useState, useContext, useEffect } from "react";
import { CafeContext } from "../context/CafeContext.jsx";
import { FaIndianRupeeSign } from "react-icons/fa6";
import './MenuSection.css';
import { LiaTagSolid } from "react-icons/lia";
import cup from '../assets/cup.png';

export default function MenuSection({ placeOrder }) {

    const { cartItem, subtotal } = useContext(CafeContext);
    const [filteredMenuItems, setFilteredMenuItems] = useState(menuData);
    const [menutype, setMenutype] = useState("all");
    const [discountRate, setDiscountRate] = useState(0);
    const [randomDiscountItem, setRandomDiscountItem] = useState(discountData[Math.floor(Math.random() * discountData.length)]);
    const changeDiscountCode = () => {
        setRandomDiscountItem(discountData[Math.floor(Math.random() * discountData.length)]);
    }
    const handleDiscount = () => {
        setDiscountRate(subtotal * (randomDiscountItem.value / 100));
    }

    const filterItems = (menuType, searchVal) => {
        setMenutype(menuType);
        const filtered = menuData.filter(item => {
            const categoryMatch = item.category === menuType;
            const searchMatch = Object.values(item).some(val =>
                String(val).toLowerCase().includes(searchVal.toLowerCase()));
            if (menuType === "all")
                return searchMatch;
            return categoryMatch && searchMatch;
        });
        setFilteredMenuItems(filtered);
    }

    return (<>
        <div className="menu-overall-div">
            <div className="menu-container">
                <div className="menu-header">
                    <h2 className="menu-title">Today's Menu</h2>
                    <div className="search-div">
                        <IoSearchOutline />
                        <input className="searchInput"
                            type="search"
                            placeholder="Search menu..."
                            onChange={(e) => filterItems(menutype, e.target.value)}
                        />
                    </div>

                </div>
                <div className="category-filter-title">
                    <button className={menutype === "all" ? "active" : ""}
                        onClick={() => filterItems("all", "")}>All</button>
                    <button className={menutype === "drinks" ? "active" : ""}
                        onClick={() => filterItems("drinks", "")}>Drinks</button>
                    <button className={menutype === "food" ? "active" : ""}
                        onClick={() => filterItems("food", "")}>Food</button>
                    <button className={menutype === "desserts" ? "active" : ""}
                        onClick={() => filterItems("desserts", "")}>Desserts</button>
                </div>
                <div className="menu-items">
                    {filteredMenuItems.map((item) =>
                    (<MenuCard
                        key={item.id}
                        item={item}
                    />)
                    )}
                </div>
            </div>
            <div className="order-container">
                <h1>Your Order</h1>
                <div className="cartItemsOverallDiv">
                    {cartItem.length > 0 ?
                        (
                            cartItem.map(val => {
                                const menuItem = menuData.find(menuval => (menuval.id === val.id));
                                return (
                                    <CartItem key={val.id} cartValue={val} menuItem={menuItem} />);
                            }
                            )) :
                        (<div className="empty-order">
                            <img src={cup} alt="cup-image" width="80px" height="60px" />
                            <h3>Your order is currently empty.</h3>
                            <p>Select items from the menu to add them here.</p>
                        </div>)}
                </div>
                {

                }
                <table className="calculate-total">
                    <tbody>
                        <tr className="subtotal-row">
                            <td>Subtotal</td>
                            <td><FaIndianRupeeSign />
                                {subtotal}
                            </td>
                        </tr>
                        <tr className="discount-row">
                            <td>Discount</td>
                            <td>-<FaIndianRupeeSign />{discountRate}</td>
                        </tr>
                        <tr className="total-row">
                            <td>Total</td>
                            <td><FaIndianRupeeSign />{subtotal - discountRate}</td>
                        </tr>
                    </tbody>
                </table>
                <div className="coupon-div">
                    <div><LiaTagSolid className="tag-icon" /><input className="coupon-code-input" type="text" placeholder="Enter coupon code" /></div>
                    <button className="order-btn apply-btn" onClick={handleDiscount}>Apply</button>
                </div>
                <div className="couponText">{randomDiscountItem.code} <button className="order-btn" onClick={changeDiscountCode}>Change</button></div>
                <div className="place-order-div"><IoBagHandleSharp className="order-bag-icon" />
                    <button className="order-btn place-order-btn"
                        onClick={() => {
                            if (cartItem.length > 0) {
                                placeOrder(true);
                                // setShowConfirmation(true);
                            }
                        }}>
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    </>)
}