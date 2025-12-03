import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import CourseCard from './CourseCard'
import { AppContext } from '../../context/AppContext'

const CourseSection = () => {

  const {allCourses} =useContext(AppContext)

  return (
    <div className='pt-16 px-8 md:px-40 pb-12'>
      <h2 className='text-3xl font-medium text-gray-800'>Learn from the best</h2>
      <p className='text-sm md:text-base mt-3 text-gray-500'>Discover our top-rated courses across various categories. From coding and design to <br/>business and wellness, our courses are crafted to deliver results.</p>

      <div className='grid grid-auto-fit px-4 md:px-0 md:my-16 my-10 gap-4'>
        {allCourses.slice(0,4).map((course,index) => <CourseCard key={index} course={course}/>)}
      </div>

      <Link to={'/course-list'} onClick={() => scrollTo(0,0)} className='text-gray-500 border border-gray-500/30 rounded px-10 py-3'>Show all courses</Link>


    </div>

  )
}

export default CourseSection
