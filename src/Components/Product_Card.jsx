import React from 'react'
import './CSS/Product_Card.css'
import { IoMdStar } from "react-icons/io";

const Product_Card = ({data2}) => {
    console.log(data2);
    
  return (
    <>
     <div className='product-card-outer-line'>
         <div className='product-card-image-outer'>
            <img src={data2.image} alt="" />
            <div className='product-card-offer'>{data2.Offerbox}% OFF</div>
         </div>
         <p className='product-card-first'>{data2.Discraption}</p>
         <span className='product-card-second'>{data2.Rating}<IoMdStar /></span>
         <span className='product-card-third'>({data2.DummyRatting})</span>
        <div className='product-card-forth'>
         <div className='product-card-fith'>₹{data2.OriginalPrise}</div>
         <span className='product-card-sixth'><strike>{data2.FakePrise}</strike></span>
         <span className='product-card-seventh'>{data2.Offerbox}% off</span>
        </div>
        <div className='product-card-eight'>
            <button className='product-card-btb-first'>Add To Cart</button>
            <button className='product-card-btb-second'>By Now</button>
        </div>
        </div> 
    </>
  )
}

export default Product_Card
