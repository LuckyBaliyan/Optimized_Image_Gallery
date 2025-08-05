import './App.css'

import React, { useState } from 'react'
import Form from './components/Form'
import Nav from './components/Nav'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Works from './pages/Works'
import AuthLayout from './layouts/AuthLayout'
import { Routes,Route } from 'react-router-dom';
import UseLennis from './hooks/lennis/UseLennis';
import { AnimatePresence } from 'framer-motion'

const App = () => {

  UseLennis();

  const abc = ()=>{
    if(!toggle){
      setUserName("Lucky");
      setToggle(true)
    }
    else{
      setUserName("App");
      setToggle(false);
    }
  }

  function increment(){
    setVal(prev=>prev+1);
    setVal(prev=>prev+1);
    setVal(prev=>prev+1);
    setVal(prev=>prev+1);
  }

  const [toggle,setToggle] = useState(false);


  return (
    <>
    <AnimatePresence mode='wait'>

      <Routes>

      <Route  element={<MainLayout/>}>
         <Route path='/' element={<Home/>} />
         <Route path="/works" element={<Works/>} />
         <Route path="/contact" element={<Contact/>} />
      </Route>

      <Route element={<AuthLayout/>}>
        <Route path='/login' element={<Form/>} />
      </Route>

      </Routes>

    </AnimatePresence>

    </>
  )
}


export default App;
