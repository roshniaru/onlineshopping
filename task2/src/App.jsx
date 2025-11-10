import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from "./Home";

import Cart from './Cart';
import Buy from './Buy';


   
  
import laptop from './assets/laptop.jpg';
import samsung from './assets/samsung.jpg';
import headphone from './assets/headphone.jpg';
import mouse from './assets/mouse.jpg';
import keyboard from './assets/keyboard.jpg';
import speaker from './assets/speaker.jpg';
import toy from './assets/toy.jpg';
import remote from './assets/remote.jpg';
import watch from './assets/watch.jpg';

function App() {
  const products = [
    { id: 1, product: "laptop", price: "60,000", offer: "10% off", image: laptop },
    { id: 2, product: "samsungS25", price: "1,20,000", offer: "20% off", image: samsung },
    { id: 3, product: "headphone", price: "1200", offer: "15% off", image: headphone },
    { id: 4, product: "portronic wireless mouse", price: "566", offer: "50% off", image: mouse },
    { id: 5, product: "zebronics keyboard", price: "505", offer: "15% off", image: keyboard },
    { id: 6, product: "bluetooth speaker", price: "367", offer: "5% off", image: speaker },
    { id: 7, product: "toy camera", price: "533", offer: "15% off", image: toy },
    { id: 8, product: "tv remote", price: "186", offer: "7% off", image: remote },
    { id: 9, product: "analog Watch", price: "1200", offer: "15% off", image: watch },
  ];
return (
     
 
      <Routes>
    
     <Route path='/' element={<Home products ={products}/>}/>
      <Route path="/cart" element={<Cart products={products}/>} />
      <Route path="/buy" element={<Buy products={products}/>} />
     
</Routes>

 

  
  )
}

export default App

