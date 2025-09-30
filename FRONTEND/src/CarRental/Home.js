import React from 'react'
import mainBanner from "./akkala.webp"
const Home = () => {
  return (
    <section className='container p-5'>
        <div className='row'>
            <div className = 'col-lg-6'>
                <h1 className='display-2'>Your Trusted Travel Companion</h1>
                <p>Safe, comfortable, and on-time journeys for every destination</p>
            </div>
              <div className = 'col-lg-6'>
                <img src={mainBanner} className='w-50'/>
            </div>

        </div>
        
    </section>
      
   
  )
}

export default Home
