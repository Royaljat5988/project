import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Listing.css';




function Listing({id, image, name, price, description}) {

    const [count, setCount] = useState(0)


    function inc(){
      if(count<5)
        setCount(count + 1)
    }
     
    function dec(){
        if(count>0)
        setCount(count - 1)
    }

  return (
    <>
      
    

      <div key={id} className="product-card">
        <div className="shoes">
        <Link to={`/product/${id}`}><img src={image} alt={name} /></Link>
        </div>
        <h3 style={{color:"black"}}><Link className="text-dark" to={`/product/${id}` }>{name}</Link></h3>
        <p className="price">{price} </p>
        
        <div style={{display:"flex", width:"50%", margin:"auto", alignItems:"center"}}>Quantity
           <button onClick={dec} style={{margin:"10px"}}>-</button>  <p style={{margin:"10px", alignContent:"center"}}>{count}</p> <button onClick={inc} style={{margin:"10px"}}>+</button>
            </div>
            <button style={{width:"50%", marginBottom:"5px"}}>Add to Cart</button><button  className="buy" >Buy Now</button>
            <div>{description}</div>
         </div>

     
   </>
  );
}

export default Listing;