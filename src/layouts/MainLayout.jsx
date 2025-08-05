import React from 'react'
import Nav from '../components/Nav'
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <>
     <Nav/>
     <main className='w-full min-h-[80vh] pt-5 mt-9'>
        <Outlet/>
     </main>
     <Footer/>
    </>
  )
}

export default MainLayout;