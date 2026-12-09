import React from 'react'
import Header from '../Components/Header'
import './CSS/About.css'
import Simple_Card from '../Components/Simple_Card'
import { BsPersonBoundingBox } from "react-icons/bs";
import { IoIosHeart } from "react-icons/io";
import { IoShieldHalfSharp } from "react-icons/io5";
import { IoStar } from "react-icons/io5";
import { FaArrowRotateLeft } from "react-icons/fa6";
import { FaVanShuttle } from "react-icons/fa6";
import { IoPersonAddSharp } from "react-icons/io5";
import Footer from '../Components/Footer';

const About = () => {
  const dummyData = [
    {
      _id:1,
      title:"Premium Quality",
      para:"Every product is carefully selected and quality-checked to meet our high standards. We work with certified manufacturers and conduct rigorous quality inspections."
    },
    {
      _id:2,
      title:"Fast Delivery",
      para:"Get your fashion fix delivered to your doorstep in 2-5 business days. Free shipping on orders over ₹500. Track your order in real-time."
    },
    {
      _id:3,
      title:"24/7 Support",
      para:"Our dedicated customer support team is always here to help. Chat, email, or call us anytime. Average response time: under 2 hours."
    },
    {
      _id:4,
      title:"Easy Returns",
      para:"30-day hassle-free return policy. Not satisfied? Return it for free. No questions asked. Your satisfaction is our priority."
    },
    {
      _id:5,
      title:"Best Prices",
      para:"Competitive pricing with regular discounts up to 80% off. Price match guarantee. Get the best deals on trending fashion."
    },
    {
      _id:6,
      title:"Secure Payment",
      para:"SSL encrypted checkout. Multiple payment options including cards, UPI, wallets, and COD. Your data is 100% safe with us."
    }
  ]

  const dummyData2 = [
    {
      _id:1,
      title:"Quality First",
      para:"We ensure every product meets our high standards of quality and craftsmanship. Each item undergoes rigorous quality checks before reaching you. Our return rate is less than 2%."
    },
    {
      _id:1,
      title:"Customer Love",
      para:"Our customers are at the heart of everything we do. With a 4.8/5 rating from 50,000+ reviews, your satisfaction drives us forward. 95% customer retention rate."
    },
    {
      _id:1,
      title:"Sustainability",
      para:"We're committed to sustainable practices and eco-friendly fashion. 60% of our products use recycled or organic materials. Carbon-neutral shipping available.."
    },
    {
      _id:1,
      title:"Innovation",
      para:"We constantly innovate to bring you the latest trends and shopping technology. AI-powered recommendations, AR try-on, and virtual styling assistance."
    },
    {
      _id:1,
      title:"Community",
      para:"Building a vibrant community of 2M+ fashion lovers and trendsetters. Join our Instagram family for daily style inspiration and exclusive member perks!"
    },
    {
      _id:1,
      title:"Global Reach",
      para:"Delivering fashion to customers in 50+ countries with reliable, tracked shipping. Free international shipping on orders over $100. Local warehouses for faster delivery."
    }
  ]
  return (
    <>
    <Header/>

    {/* ------------------START-ABOUT-SECTION----------------- */}
     <div className='about-section'>
      <div className='about-section-first-box'>
        <span className='about-section-our-story'>✨Our Story</span>
        <h1 className='main-shop-category about-section-transparant-text'>About FashionNova</h1>
        <p>Redefining fashion retail with style, quality, and affordability. Join 2M+ happy <br />customers worldwide  on their fashion journey.</p>
      </div>
      <div className='about-section-second-box'>
        <div className='about-section-child-box-first'>
          <h2 className='color-about-a1'>2M+</h2>
          <p>Happy Customers</p>
        </div>
        <div className='about-section-child-box-first'>
          <h2 className='color-about-a2'>2M+</h2>
          <p>Products</p>
        </div>
        <div className='about-section-child-box-first'>
          <h2 className='color-about-a3'>2M+</h2>
          <p>Countries</p>
        </div>
        <div className='about-section-child-box-first'>
          <h2 className='color-about-a4'>2M+</h2>
          <p>Rating</p>
        </div>
      </div>
     </div>
    {/* ------------------END-ABOUT-SECTION----------------- */}


    {/* -------------START-ABOUT-SECTION-FIRST-MAINSECTION ---------*/}

    <div className="first-main-section">
        <div className='first-main-section-first-box'>
          <img src="image14.jpeg" alt="" />
        </div>
        <div className='first-main-section-second-box'>
          <span className='first-main-section-b1'>Since 2020</span>
          <h1 className='first-main-section-b2'>Our Journey to Fashion Excellence</h1>
          <p className='first-main-section-b3'>Founded in 2020, FashionNova was born from a simple yet powerful vision: to democratize fashion and make style accessible to everyone, everywhere. We believe that looking good shouldn't break the bank, and everyone deserves to express themselves through fashion.</p>

<p className='first-main-section-b3'>What started as a small online boutique has blossomed into a global fashion movement. Today, we serve over 2 million happy customers across 50+ countries, offering everything from everyday essentials to statement pieces that turn heads.</p>

<p className='first-main-section-b3'>Our curated collections blend the latest runway trends with timeless classics, ensuring you always find something that speaks to your unique style. We partner with ethical manufacturers and emerging designers to bring you quality fashion at prices that make sense. </p>

 <div className='first-main-section-second-box-child'>
  <div className='first-main-section-b4'>
    Verified Quality
  </div>
  <div className='first-main-section-b5'>  
Secure Shopping
  </div>
  <div className='first-main-section-b6'>
Award Winning
  </div>
 </div>
        </div>
    </div>
    {/* ------END-ABOUT-SECTION-FIRST-MAINSECTION---------- */}



    {/* ----------------------------------------------- */}

     <div className="main-section">
      <span className='main-section-hot-dial red'>🌟Why Choose Us</span>
        <h1 className='main-shop-category'>What Makes Us Different</h1>
        <p>We're not just another online store – we're your fashion partner committed  <br />to excellence</p>
      </div>

    {/* ---------------------------------------------------- */}

<div className='ll'>

{
  dummyData.map((m)=>(
    <Simple_Card key={m.id} abc={m}/>
  ))
}
  </div>
 


{/* --------------------------------------------- */}

     <div className="main-section">
      <span className='main-section-hot-dial red'>💎 Our Values</span>
        <h1 className='main-shop-category'>Vision & Core Values</h1>
        <p>These principles guide everything we do, from product selection <br /> to customer service</p>
      </div>

{/* --------------------------------------------- */}


{/* ----------------------------- */}

<div className='ll'>

{
  dummyData2.map((m)=>(
    <Simple_Card key={m.id} abc={m}/>
  ))
}
  </div>
{/* ----------------------------- */}





{/* ---------START-ABOUT-SECTION-MAIN-SECOND-MAIN---------- */}

<div className='start-about-section-main-second'>
  <div className='start-about-section-main-first-box'>
    <span className='start-about-meet-out'>Meet Our Team</span>
    <h1 className='start-about-passionate'>Passionate People Behind Your Style</h1>
    <p className='start-about-section-main-para'>Our diverse team of fashion experts, designers, and customer service professionals work tirelessly to bring you the best shopping experience.</p>

    <p>From trend forecasters to logistics specialists, every team member plays a crucial role in making FashionNova your favorite fashion destination. We're united by our passion for fashion and commitment to customer satisfaction.</p>

    <div className='start-about-section-c1'>
      <div className='start-about-section-c2 start-about-colot1'>
        <BsPersonBoundingBox />
      </div>
    <div className='start-about-section-c3'>
        <h3>200+ Team Members</h3>
      <p>Across 15 countries</p>
    </div>
    </div>
    <div className='start-about-section-c1'>
      <div className='start-about-section-c2 start-about-colot2'>
       <IoShieldHalfSharp />
      </div>
    <div className='start-about-section-c3'>
        <h3>Industry Experts</h3>
      <p>15+ years average experience</p>
    </div>
    </div>
    <div className='start-about-section-c1'>
      <div className='start-about-section-c2 start-about-colot3'>
       <IoIosHeart />
      </div>
    <div className='start-about-section-c3'>
        <h3>Customer-Centric</h3>
      <p>Your satisfaction is our mission</p>
    </div>
    </div>
  </div>
  <div className='start-about-section-main-second-box'>
    <img src="image15.jpeg" alt="" />
  </div>
</div>

{/* ---------START-ABOUT-SECTION-MAIN-SECOND-MAIN---------- */}


{/* start-about-section-third-mian-section */}

<div className='about-main-third-section'>
  <div className='about-main-third-section-first-box'>
    <span className='about-main-third-child-box-first'>🏆 Our Achievements</span>
    <h1 className='main-shop-category'>Awards & Recognition</h1>
  </div>
  <div className='about-main-third-section-second-box'>
    <div className='about-main-third-section-chilld-boxs e1'>
      <span className='about-main-third-d1'>🏆</span>
      <h4>Best E-commerce</h4>
      <p className='about-main-third-d2'>Fashion Awards 2024</p>
    </div>
    <div className='about-main-third-section-chilld-boxs e2'>
      <span className='about-main-third-d1'>⭐</span>
       <h4>Top Rated Store</h4>
        <p className='about-main-third-d2'>Customer Choice 2024</p>
    </div>
    <div className='about-main-third-section-chilld-boxs e3'>
       <span className='about-main-third-d1'>🌱</span>
       <h4>Eco-Friendly</h4>
        <p className='about-main-third-d2'>Green Business 2024</p>
    </div>
    <div className='about-main-third-section-chilld-boxs e4'>
       <span className='about-main-third-d1'>💝</span>
       <h4>Customer Favorite</h4>
        <p className='about-main-third-d2'>People's Choice 2024</p>
    </div>

  </div>
</div>
{/* end-about-section-third-mian-section */}

{/* ---------start-about-section-top-footer---------- */}

<div className='about-section-top-footer'>
<h1 className='about-section-top-f1'>Ready to Start Your Fashion Journey?</h1>
<p className='about-section-top-f2'>Join millions of fashion lovers and discover your perfect style today. Get 20% off on your first order!</p>
<div className='about-section-top-classes-first-box'>
  <button className='about-section-top-f3'>Shop Now</button>
<button className='about-section-top-f4'>Contact Us</button>
</div>
<div className='about-section-top-classes-second-box'>
  <div className='about-section-top-f5'>
    <IoStar />&ensp;4.8/5 Rating
  </div>
  <div className='about-section-top-f5'>
    
 <IoPersonAddSharp/>&ensp;2M+ Customers
  </div>
  <div className='about-section-top-f5'>
    <FaVanShuttle />&ensp;Free Shipping

  </div>
  <div className='about-section-top-f5'>
   <FaArrowRotateLeft />&ensp;30-Day Returns
  </div>
</div>
</div>

{/* ---------end-about-section-top-footer---------- */}

<Footer/>

    </>
  )
}

export default About
