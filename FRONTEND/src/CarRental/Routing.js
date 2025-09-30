import React from 'react'
import { Route ,Routes} from 'react-router-dom'
import Home from './Home'
import Car from './Car'
import About from './About'
import Services from './Services'
import Contact from './Contact'
import StudentCurd from './StudentCurd'
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './Login';
import Sigin from './Sigin';

const Routing = () => {
  return (
    <div>
      <Routes>
        <Route path='/' Component={Home}/>
        <Route path='/About' Component={About}/>
        <Route path='/Services' Component={Services}/>
        <Route path='/CarType' Component={Car}/>
        <Route path='/Contact' Component={Contact}/>
        <Route path='/StudentCurd' Component={StudentCurd}/>
        <Route path='/Login' Component={Login}/>
           <Route path='/Sigin' Component={Sigin}/>
      </Routes>
    </div>
  )
}

export default Routing
