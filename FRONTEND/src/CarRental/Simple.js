import React from 'react'
import { NavLink } from 'react-router-dom'

const Simple = () => {
  return (
    <header className=' container-fuild px-5'> 
     <nav
        class="navbar navbar-expand-sm navbar-light bg-light"
     >
        <div className="container">
            <NavLink className="navbar-brand" to="/">Harsha <span className='text-danger'>Car Travels</span></NavLink>
            <button
                className="navbar-toggler d-lg-none"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapsibleNavId"
                aria-controls="collapsibleNavId"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="collapsibleNavId">
                <ul className="navbar-nav ms-auto mt-2 mt-lg-0">
                    <li className="nav-item">
                        <NavLink className="nav-link active" to="/" aria-current="page"
                            >Home
                            <span className="visually-hidden">(current)</span></NavLink
                        >
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/About">About</NavLink>
                    </li>
                       <li className="nav-item">
                        <NavLink className="nav-link" to="/Services">Services</NavLink>
                    </li>
                       <li className="nav-item">
                        <NavLink className="nav-link" to="/CarType">CarType</NavLink>
                    </li>
                       <li className="nav-item">
                        <NavLink className="nav-link" to="/Contact">Contact</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/StudentCurd">StudentCurd</NavLink>
                    </li>
                     <li className="nav-item">
                        <NavLink className="nav-link" to="/Login">Login</NavLink>
                    </li>
                     <li className="nav-item">
                        <NavLink className="nav-link" to="/Sigin">Sigin</NavLink>
                    </li>
                </ul>
               
            </div>
        </div>
     </nav>
     
    </header>
  )
}

export default Simple

