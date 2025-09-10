import React from 'react';
import Navbar from './pages/Navbar';
import { Switch, Route } from 'react-router-dom';
import Home from './pages/Home';
import Error from './pages/Error'
import './App.css';
import Footer from './pages/Footer';
import NormERROR from './pages/NormERROR';

const App = () => {
  return (
    <>
    <Navbar/>
    <Switch>
      <Route exact path ="/" component={Home}/>
      <Route exact path ="/driver-error" component={NormERROR}/>
   
      <Route component={Error} />
     
    </Switch>
    <Footer />
    
     

    </>
  )
}

export default App;