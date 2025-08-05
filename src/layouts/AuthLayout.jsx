import React from 'react'
import Form from '../components/Form'
import { Outlet } from 'react-router-dom'
import Transition from '../components/Transition'

const AuthLayout = () => {
  return (
    <div className='flex items-center justify-center w-full h-screen auth-wrap'>
        <Outlet/>
    </div>
  )
}

export default Transition(AuthLayout);