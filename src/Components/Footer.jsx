
import React from 'react'
import './CSS/Footer.css'
import { SiShopify } from "react-icons/si";
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";
const Footer = () => {
  return (
    <>
        {/* ----------START FOOTER SECTION----------- */}
      
          
           <div className='home-section-footer-outline'>
            <div className='home-section-footer-child-first-outline'>
              <span className='home-section-foooter-box1-box1'>📧</span>
              <h1 className='home-section-foooter-box1-box2 home-footer-all-text-white'>Subscribe to Our Newsletter</h1>
              <p className='home-footer-all-text-white'>Get the latest updates on new products and exclusive offers</p>
              <p className='home-section-foooter-box1-box3'>Join 50,000+ fashion lovers and get 10% off your first order!</p>
            </div>
            <div className='home-section-footer-child-second-outline'>
              <div className='home-section-foooter-box1-box4'>
               <ul>
                <tr>
                  <th className='home-footer-section-th home-footer-all-text-white'>FashionNova</th>
                </tr>
               </ul>
                <p className='home-section-footer-box1-box5 home-footer-all-text-white'>Your ultimate destination for trendy fashion and accessories. Serving 2M+ happy customers worldwide since 2020.</p>
                <span className='home-footer-all-text-white'>★★★★★
      4.8/5 (50K+ reviews)</span>
              </div>
              <div className='home-section-foooter-box1-box4'>
                <ul className='home-footer-all-text-white'>
                  <tr>
                 <th className='home-footer-section-th home-footer-all-text-white'>Quick Links</th>
                  </tr>
                 <tr>
                  <li className='h'>Home</li>
                  <li>About</li>
                  <li>Products</li>
                  <li>Contact</li>
                  <li>My Account</li>
                 </tr>
                </ul>
              </div>
              <div className='home-section-foooter-box1-box4'>
                 <ul className='home-footer-section-th home-footer-all-text-white'>
                  <tr>
                 <th>Quick Links</th>
                  </tr>
                 <tr>
                  <li className='h'>Home</li>
                  <li>About</li>
                  <li>Products</li>
                  <li>Contact</li>
                  <li>My Account</li>
                 </tr>
                </ul>
              </div>
              <div className='home-section-foooter-box1-box4'>
                <ul className='home-footer-section-th home-footer-all-text-white'>
                  <tr>
                    <th>Follow Us</th>
                  </tr>
                </ul>
                <span className='home-section-facebook home-footer-all-text-white'><FaFacebook /></span>
                <span  className='home-section-facebook home-footer-all-text-white'><FaInstagram /></span>
                <span className='home-section-facebook home-footer-all-text-white'><FaTwitter /></span>
                <span className='home-section-facebook home-footer-all-text-white'><IoLogoYoutube /></span>
                <h4 className='home-section-newsletter home-footer-all-text-white'>Newsletter</h4>
                <p className='home-footer-all-text-white'>Get 20% off your first order!</p>
              </div>
            </div>
          </div> 
      
       
           {/* --------------END FOOTER SECTION--------------- */}
    </>
  )
}

export default Footer
