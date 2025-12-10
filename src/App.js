import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import ConatctDetails from './Components/ConatctDetails';
import User from './Components/User';

const App = () => {
  return(
  <BrowserRouter>
   <div>Hi</div>
  <Routes>
    <Route path='/' element={<Home/>} />
    <Route path='/about' element={<About/>} />
    <Route path='/contact' element={<Contact/>} />
    <Route path='/contact/details' element={<ConatctDetails/>}/> 
    <Route path='/contact/:id' element={<User/>} />
  </Routes>

  </BrowserRouter>



  );
  

};

export default App;
