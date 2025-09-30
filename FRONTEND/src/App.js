import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle";
import './App.css';
import Simple from "./CarRental/Simple";
import Footer from "./CarRental/Footer";
import Routing from "./CarRental/Routing";
import SendEnquiry from "./CarRental/SendEnquiry";



function App() {
  return (
    <div className="App">
       
      <Simple/>
     <Routing/>
     <Footer/>  
     
     
     
     
    </div>
  );
}

export default App;
