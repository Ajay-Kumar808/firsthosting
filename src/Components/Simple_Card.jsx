import React from 'react'
import './CSS/Simple_Card.css'
import { PiVan } from "react-icons/pi";


const Simple_Card = ({abc}) => {
  console.log(abc);
  
  return (
    <>
     {/* <div className='simplew-card-section'> */}
        <div className='simple-card-sectin-first-box'>
            <div className='simple-card-sectin-second-box'>
              <PiVan />
            </div>
            <h2 className='simple-card-section-third-box'>{abc.title}</h2>
            <p>{abc.para}</p>
        </div>
      
     {/* </div> */}
    </>
  )
}

export default Simple_Card
