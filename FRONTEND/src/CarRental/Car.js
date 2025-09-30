import React from 'react'
const Car = () => {
   const data = [
  {
    "name": "Toyota",
    "description": "Reliable and fuel-efficient sedan",
    "model": "Camry 2025",
    "price": 27000
  },
  {
    "name": "Tesla",
    "description": "Electric car with autopilot features",
    "model": "Model 3",
    "price": 40000
  },
  {
    "name": "BMW",
    "description": "Luxury German engineering",
    "model": "3 Series",
    "price": 45000
  },
  {
    "name": "Ford",
    "description": "Classic American pickup",
    "model": "F-150 XLT",
    "price": 39000
  },
  {
    "name": "Honda",
    "description": "Compact and efficient",
    "model": "Civic 2025",
    "price": 24500
  }
]

  return (
    <div className='container p-5'>
      <h1 className='text-center mb-5'>{data.length} + CAR</h1>
        <div className='row'>
            {
                data.map((car,index) =>{

                  return (
                    <div key={index} className='col mb-5'>
                        <div className='card'>
                            <div className='card-body'>
                                <h5 className='card-title'>{car.name}</h5>
                                <p className='card-type'>{car.description}</p>
                                <p className='card-type'>{car.model}</p>
                                <p className='card-type'>{car.price}</p>
                            </div>
                        </div>
                    </div>
                  )   
                })
            }

        </div>
        
    </div>
  )
}

export default Car
