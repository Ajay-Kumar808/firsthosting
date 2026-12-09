
import React from 'react'
import Header from '../Components/Header'
import './CSS/Home.css'
import { TbBus } from "react-icons/tb";

import { FaArrowRotateLeft } from "react-icons/fa6";
import { IoArrowForward } from "react-icons/io5";
import Product_Card from '../Components/Product_Card';
import { FaLock } from "react-icons/fa6";
import { FaHeadphones } from "react-icons/fa6";
import Footer from '../Components/Footer';


const Home = () => {

  const data = [
    {
      id:1,
      image:"image6.jpeg",
      Offerbox:"46",
      Discraption:"Women Floral Maxi Dress",
      Rating:"4.5",
      DummyRatting:"2,34",
      OriginalPrise:"710",
      FakePrise:"4567"
    },
    {
      id:2,
      image:"image7.jpeg",
      Offerbox:"60",
      Discraption:"Men Slim Fit Formal Shirt",
      Rating:"4.3",
      DummyRatting:"12,345",
      OriginalPrise:"210",
      FakePrise:"567"
    },
    {
      id:2,
      image:"image8.jpeg",
      Offerbox:"49",
      Discraption:"Women Floral Maxi Dress",
      Rating:"4.5",
      DummyRatting:"2,345",
      OriginalPrise:"710",
      FakePrise:"4567"
    },
    {
      id:2,
      image:"image9.jpeg",
      Offerbox:"49",
      Discraption:"Women Floral Maxi Dress",
      Rating:"4.5",
      DummyRatting:"2,345",
      OriginalPrise:"710",
      FakePrise:"4567"
    },
    {
      id:2,
      image:"image10.jpeg",
      Offerbox:"49",
      Discraption:"Women Floral Maxi Dress",
      Rating:"4.5",
      DummyRatting:"2,345",
      OriginalPrise:"710",
      FakePrise:"4567"
    },
    
    {
      id:2,
      image:"image6.jpeg",
      Offerbox:"49",
      Discraption:"Women Floral Maxi Dress",
      Rating:"4.5",
      DummyRatting:"2,345",
      OriginalPrise:"710",
      FakePrise:"4567"
    },
    
    {
      id:2,
      image:"image12.jpeg",
      Offerbox:"49",
      Discraption:"Women Floral Maxi Dress",
      Rating:"4.5",
      DummyRatting:"2,345",
      OriginalPrise:"710",
      FakePrise:"4567"
    },
    
    {
      id:2,
      image:"image13.jpeg",
      Offerbox:"49",
      Discraption:"Women Floral Maxi Dress",
      Rating:"4.5",
      DummyRatting:"2,345",
      OriginalPrise:"710",
      FakePrise:"4567"
    }
    
  ]
  return (
    <>
      <Header/>
      <div className="hero-section">        
    <div className='hero-section-first-box'>
        <span className='hero-section-small-unit'>New Collection 2026</span>
        <h1 className='discover-styling'> <span className='same-color'>Discover </span> Your Style</h1>
        <p className='hero-section-first-paragraph'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum consectetur velit nesciunt at officia qui eos amet rem magnam debitis! Dignissimos eius, voluptate iure qui dolorumkj placeat!</p>

        <div className='deader-section-delivery'>
          <div className="deader-section-delivery-box-first">
              <div className='hero-section-bus'><TbBus /></div>
              <div className='hero-section-bus-text'>
               <div className='hero-section-light-color-first'> Free Shopping</div>
               <div className='hero-section-light-color-second'> On order 500Rs</div>
              </div>
          </div>
          <div className="deader-section-delivery-box-second">
             <div className='hero-section-rounded-arrow'><FaArrowRotateLeft /></div>
              <div className='hero-section-bus-text'>
               <div className='hero-section-light-color-first'> Free Shopping</div>
               <div className='hero-section-light-color-second'> On order 500Rs</div>
              </div>
          </div>
        </div>

      <div className='hero-section-btn-marging'>
        <button className='hero-section-btb-first'>Shop Now &ensp;<IoArrowForward/></button>
        <button className='hero-section-btb-second'>Explore Collection</button>
</div>
        </div>
        <div className='hero-section-second-box'>
          <img src="image1.webp" alt="" />
          <div className='big-offer-box'>55% OFF</div>
        </div>
      </div>


      {/* ------------START MAIN SECTION---------------- */}

      <div className="main-section">
        <h1 className='main-shop-category'>Shop by Category</h1>
        <p>Explore our curated collections designed for every style and occasion</p>
      </div>


     <div className='three-big-big-box'>
         <div className='first-big-big-box'>
          <img src="image2.avif" alt="" />
         </div>
         <div className='first-big-big-box'>
          <img src="image3.webp" alt="" />
         </div>
         <div className='first-big-big-box'>
          <img src="image4.webp" alt="" />
         </div>
     </div>
      {/* ------------END MAIN SECTION---------------- */}

      {/* --------------------------- */}

      <div className='outline-sale-is-live'>
        <div className='sale-is-live'>
        <img src="image5.png" alt="" />
      </div>
      </div>
      {/* --------------------------- */}

    <div className="main-section">
      <span className='main-section-hot-dial'>💥Hot Deals</span>
        <h1 className='main-shop-category'>Trending Products</h1>
        <p>What's hot right now - Shop the most loved styles of the season</p>
      </div>


      <div className='parent-to-child'>
     {
        data.map((m)=>(
       <Product_Card key={m.id} data2={m}/>
        ))
        
      }
      </div>

      {/* ---------------------------------------- */}


       <div className="main-section">
        <h1 className='main-shop-category'>Top Selling Products</h1>
        <p>Customer favorites - Join thousands of happy shoppers</p>
      </div>
      {/* ---------------------------------------- */}


      {/* -------------------------------------------- */}

   <div className='parent-to-child'>
     {
        data.map((m)=>(
       <Product_Card key={m.id} data2={m}/>
        ))
        
      }
      </div>

      {/* -------------------------------------------- */}


     {/* start home-section Shop With FashionNova */}

    <div className='Shop-With-FashionNova-first-box'>
      <div className='Shop-With-FashionNova-child-box-first'>
        <h1 className='main-shop-category media'>Why Shop With FashionNova?</h1>
        <p>Experience the difference with our premium service</p>
      </div>
      <div className='Shop-With-FashionNova-child-box-second'>
        <div className='home-section-boxes-first'>
          <div className='home-section-boxesI'>
            <div className='home-section-Free-Shipping homea1'><TbBus color='#DB2777' /></div>
            <div className='home-section-Free-Shipping-text'>
              <h3>Free Shipping</h3>
              <p>On all orders over $50</p>
            </div>
          </div>
          <div className='home-section-boxesII'></div>
        </div>
        <div className='home-section-boxes-first'>
           <div className='home-section-boxesI'>
            <div className='home-section-Free-Shipping homea2'><FaArrowRotateLeft color='#2563EB' /></div>
            <div className='home-section-Free-Shipping-text'>
              <h3>Easy Returns</h3>
              <p>07-day hassle-free returns</p>
            </div>
          </div>
        </div>
        <div className='home-section-boxes-first'>
           <div className='home-section-boxesI'>
            <div className='home-section-Free-Shipping homea3'>
              <FaLock color='#16A34A'/>
            </div>
            <div className='home-section-Free-Shipping-text'>
              <h3>Secure Payment</h3>
              <p>100% secure transactions</p>
            </div>
          </div>
        </div>
        <div className='home-section-boxes-first'>
           <div className='home-section-boxesI'>
            <div className='home-section-Free-Shipping homea4'>
              <FaHeadphones color='#9333EA' />
            </div>
            <div className='home-section-Free-Shipping-text'>
              <h3>24/7 Support</h3>
              <p>Always here to help you</p>
            </div>
          </div>
        </div>
      </div>
    </div>
     {/* end home-section Shop With FashionNova */}

     {/* ------------------------------- */}

          <div className='hero-section-bigest-box'>
            <div className='hero-section-bigest-child-box-first'>
              <span className='home-section-home-icon'>🏪</span>
              <h2 className='home-section-home-box-first'>Become a Seller</h2>
              <p className='home-section-home-box-second'>Join our platform and start selling your products to millions of customers worldwide.</p>
              <p>✓ Zero Commission for First Month</p>
              <p>✓ Easy Product Management</p>
              <p>✓ 24/7 Seller Support</p>
              <button className='home-section-get-started'>Get Started</button>
            </div>
            <div className='hero-section-bigest-child-box-second'>
               <span className='home-section-home-icon'>🛍️</span>
              <h2 className='home-section-home-box-first'>Become a Buyer</h2>
              <p className='home-section-home-box-second'>Discover amazing products from trusted sellers and enjoy exclusive deals.</p>
              <p>✓ Free Shipping on Orders 500Rs+</p>
              <p>✓ 07-Day Easy Returns</p>
              <p>✓ Secure Payment Options</p>
              <button className='home-section-get-started-second'>Start Shopping</button>
            </div>
          </div>

     {/* ------------------------------- */}

   <Footer/>
    </>
  )
}

export default Home
