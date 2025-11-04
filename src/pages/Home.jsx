import React from 'react'
import Banner from '../component/Banner'
import Hero from '../component/Hero'
import Featrue from '../component/Featrue'
import Testimonial from '../component/Testimonial'
import CallToAction from '../component/CallToAction'
import Footer from '../component/Footer'

const Home = () => {
  return (
    <div>
      <Banner/>
      <Hero/>
      <Featrue/>
      <Testimonial/>
      <CallToAction/>
      <Footer/>
    </div>
  )
}

export default Home