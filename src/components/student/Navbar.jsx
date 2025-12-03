import React, { useContext } from 'react'
import {assets} from '../../assets/assets.js'
import { Link } from 'react-router-dom'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'
import { AppContext } from '../../context/AppContext.jsx'
const Navbar = () => {


  const isCourseListPage = location.pathname.includes('/course-list');
  const {openSignIn} = useClerk()
  const {user} = useUser()
  const {navigate,isEducator} = useContext(AppContext)
  

  return (
    <div className={`flex items-center justify-between px-4 sm:px-10 md:px-14 lg:px-36 border-b border-gray-500 py-4 ${isCourseListPage ? 'bg-white' : 'bg-cyan-100/70'}`}>
      <img onClick={() => navigate('/')} src={assets.logo} alt="Logo" className='w-28 lg:w-32 cursor-pointer' />

      {/* For Desktop Screen */}
      <div className='hidden md:flex items-center gap-5 text-gray-500'>

        {user && <div className='flex items-center gap-5'>
          <button onClick={() => navigate('/educator')} className='cursor-pointer hover:text-gray-800 transition-colors duration-200'>{isEducator ? 'Educator Dashboard' : 'Become Educator'}</button>
            | <Link to='/my-enrollments' className='hover:text-gray-800 transition-colors duration-200'>My Enrollments</Link>
        </div>  }

        {user ? <UserButton/> : <button onClick={() => openSignIn()} className='bg-blue-600 text-white px-5 py-2 rounded-full cursor-pointer' >Create Account</button> }
      </div>

      {/* For Phone Screens */}
      <div className='md:hidden flex items-center gap-4 text-gray-500'>

          {user &&  <div className='flex items-center gap-1 sm:gap-2 max-sm:text-xs'>
              <button onClick={() => navigate('/educator')} className='cursor-pointer hover:text-gray-800 transition-colors duration-200'>{isEducator ? 'Educator Dashboard' : 'Become Educator'}</button>
          </div>  }
         
          
          {user ? <UserButton/> : <button onClick={() => openSignIn()} className='cursor-pointer'><img src={assets.user_icon} alt="" /></button>}
      </div>
    </div>
  )
}

export default Navbar
