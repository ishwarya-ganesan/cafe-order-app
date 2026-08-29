import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import MenuSection from './components/MenuSection'
import OrderConfirmation from './components/OrderConfirmation'

function App() {
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  // const [showConfirmation, setShowConfirmation] = useState(true);

  const handlePlaceOrder = (val) => {
    setIsOrderPlaced(val);
  }
 
  // const handleShowConfirmation = (val) => {
  //   setShowConfirmation(val);
  // }

  return (
    <>

      <div className='container'>
        <Header />
        <MenuSection placeOrder={handlePlaceOrder}  />
      </div>
      {isOrderPlaced ? (<OrderConfirmation/>) : null}

    </>
  )
}

export default App
