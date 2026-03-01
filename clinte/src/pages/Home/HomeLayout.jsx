import React from 'react'
import NavBar from '../../components/NavBar'
import { Outlet } from 'react-router-dom'

function HomeLayout() {
  return (
    <div className='flex min-h-screen overflow-x-hidden'>
      <NavBar />
      <div className='flex-1 flex flex-col w-full relative'>
        <Outlet />
      </div>
    </div>
  )
}

export default HomeLayout
