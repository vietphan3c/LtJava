import React from 'react'
import Slider from '../pages/home/Slider'
import Category from '../pages/home/Category'
import Product from '../pages/home/ProductNew'
import Testimonial from '../pages/home/Testimonial'
import Blog from '../pages/home/Blog'


const Home = (props) => {
  return (
    <>
      <Slider />
      <Category />
      <Product />
      <Testimonial />
      <Blog />
    </>
  )
}

export default Home
