import React from 'react'

const Services = () => {
    const data = [
  {
    name: "Car Rental (With Driver / Self‑Drive)",
    description: "Affordable and reliable car rental options for daily or hourly use, with or without a driver."
  },
  {
    name: "Vehicle Leasing",
    description: "Flexible long-term and short-term leasing solutions for personal or business needs."
  },
  {
    name: "Airport & Railway Station Transfers",
    description: "Timely pickup and drop services to and from airports or railway stations."
  },
  {
    name: "Outstation Travel",
    description: "Comfortable and safe travel to destinations outside Tadepalligudem."
  },
  {
    name: "Corporate Car Rentals",
    description: "Customized travel solutions for companies, including employee transportation and business travel."
  },
  {
    name: "Tour & Sightseeing Packages",
    description: "Local and regional tour services with experienced drivers and well-maintained vehicles."
  },
  {
    name: "Luxury Car Rentals",
    description: "Premium cars available for weddings, events, and special occasions."
  },
  {
    name: "24/7 Service Availability",
    description: "Round-the-clock car rental service to meet your travel needs anytime."
  }
];

  return(
    <div className=' container p-5'>
        <h1>Services</h1>
        <div className='row'>
           {

              data.map((service,index) => {
                
                   return (
                       <div key={index} className='col-md-3'>
                         <div className='card p-3 h-100'>
                            <h5>{service.name}</h5>
                            <p>{service.description}</p>
                         </div>
                       </div>
                   )
              }

               )
           }



        </div>

    </div>
  )
    
   
  
}

export default Services
