import React from 'react'
import Navbar from '../Components/Navbar'
import Header from '../Components/Header'
import BlogList from '../Components/BlogList'
import Newletter from '../Components/Newletter'
import Footer from '../Components/Footer'

const Home = () => {
  return (
    <>
      <Navbar />
      <Header />
      <BlogList />
      <Newletter/>
      <Footer/>
    </>
  )
}

export default Home
