import React from 'react'
import PageBanner from '../components/PageBanner'
import AboutUspage from '../components/aboutus/AboutUspage'


const AboutUs = () => {
  return (
  <div>

        <PageBanner
        title="About Us" 
        subtitle="Your Destination for Unforgettable Movie Experiences."
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcPE8fUIR_Z2lbbvN5yGV4FdBHnAomnJj7FBhKmNmvlQ&s=10"
        />
      <AboutUspage />
        </div>
  )
}

export default AboutUs