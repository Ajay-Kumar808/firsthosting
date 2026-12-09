
import React from 'react'
import './CSS/Header.css'
import { IoSearch } from "react-icons/io5";
import { IoMdHeart } from "react-icons/io";
import { IoPerson } from "react-icons/io5";
import { HiMiniShoppingCart } from "react-icons/hi2";
import { RxHamburgerMenu } from "react-icons/rx";
import { useState } from 'react';
import { SiShopify } from "react-icons/si";
import { Link } from 'react-router-dom';

const Header = () => {
  const [showMenu,setShowMenu] = useState(false)
  const handleButtonToggle = ()=>{
    setShowMenu(!showMenu)
  }
  return (
    <>
    <div className="navbar">
      <div className="header-main-logo">
       <SiShopify className='header-react-icons-first'/>&ensp;<h3 className='same-color'>FashionNova</h3>
      </div>
      <nav className={showMenu ? "menu-mobile" : "menu-web"}>
       <ul  className='header-menu'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/product'>Product</Link>
        <Link to='/contact'>Contact</Link>
       </ul>
      </nav>
      <div className="header-multiple-icons">
        <div className='first-new-box'>
        <IoSearch className='header-first-search-bar pointer'/>
        </div>
        <div className='first-second-box'>
        <IoMdHeart className='header-first-heart-bar pointer'/>
         <div className='notification-box'>0</div>
        </div>
        <div className='first-new-box'>
        <IoPerson className='header-first-person-bar pointer'/>
        </div>
        <div className='first-second-box'>
        <HiMiniShoppingCart className='header-first-shop-bar pointer'/>
         <div className='notification-box-second'>3</div>
        </div>

       
      </div>

      <div className="ham-menu">
       <button onClick={handleButtonToggle}><RxHamburgerMenu /></button>
      </div>
    </div>
    </>
  )
}

export default Header
