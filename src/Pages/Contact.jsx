import React from 'react'
import './CSS/Contact.css'
import Header from '../Components/Header'
import { RiMessage2Fill } from "react-icons/ri";
import { MdCall } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";
import Footer from '../Components/Footer';
const Contact = () => {
  return (
    <>
    <Header/>
    {/* start-contact-hero-section */}
    <div className='contact-hero-section'>
      <span className='contact-hero-section-boxa1'>💬</span>
      <h1 className='contact-hero-section-boxa2'>Get In Touch With Us</h1>
      <p className='contact-hero-section-boxa3'>We'd love to hear from you! Our team is here to help.</p>
      <p className='contact-hero-section-boxa4'>⚡ Average response time:Under 2 hours</p>
    </div>
    {/* end-contact-hero-section */}


   {/* start-contact-hero-section-second */}
    <div className='contact-hero-section-second'>
        <div className='contact-hero-section-secondb1'>
          <div className='contact-hero-section-second-child1 contact-hero-section-second-c1'>
            <RiMessage2Fill />
          </div>
            <h3 className='conract-hero-section-second-child2'>Email Us</h3>
            <p>support@fashionnova.com</p>
            <p className='conract-hero-section-second-child3'>📧 We reply within 24 hours</p>
        </div>
        <div className='contact-hero-section-secondb1'>
          <div className='contact-hero-section-second-child1 contact-hero-section-second-c2'>
            <MdCall />
          </div>
            <h3 className='conract-hero-section-second-child2'>Call Us</h3>
            <p>+1 (555) 123-4567</p>
            <p className='conract-hero-section-second-child3'>📞 Mon-Fri: 9AM - 6PM EST</p>
        </div>
        <div className='contact-hero-section-secondb1'>
          <div className='contact-hero-section-second-child1 contact-hero-section-second-c3'>
            <IoLocationSharp />
          </div>
            <h3 className='conract-hero-section-second-child2'>Visit Us</h3>
            <p>123 Fashion Street, NY 10001</p>
            <p className='conract-hero-section-second-child3'>🏢 Flagship Store & Showroom</p>
        </div>
    </div>
   {/* end-contact-hero-section-second */}


   {/* start-contact-main-section */}

   <div className='contact-main-section-big-box'>
    <div className='contact-main-section-small-child-box-first'>
      <h2 className='contact-main-section-small-child-childg1'>Send Us a Message</h2>
      <p className='contact-main-section-small-child-childg2'>Have a question? Fill out the form below and we'll get back to you as soon as possible</p>
      <label htmlFor="">Name</label>
      <br />
      <input type="text" placeholder='Name'/> <br />
      <br />
      <label htmlFor="">Email</label>
      
    <br />
      <input type="email" placeholder='Your@email.com' /><br />
      <br />
      <label htmlFor="">Message</label>
      
      <br />
      <textarea name="" id="" rows="7" cols="30"></textarea><br />
      <button>Send Message</button>
    </div>
    <div className='contact-main-section-small-child-box-second'>
      <h1>Find Us</h1>
     <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3636595.809457518!2d78.2122652895721!3d27.11337128349624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39994e9f7b4a09d3%3A0xf6a5476d3617249d!2sUttar%20Pradesh!5e0!3m2!1sen!2sin!4v1794388842752!5m2!1sen!2sin"
    width="600"
    height="450"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
  ></iframe>

    </div>
   </div>
   {/* end-contact-main-section */}
     
     <Footer/>
    </>
  )
}

export default Contact
