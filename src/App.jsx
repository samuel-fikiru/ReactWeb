import React from 'react'
import Navbar from "./components/navbar" 
import Hero from './components/Hero'
import Analytics from './components/Analytics'
import NewsLetter from './components/NewsLetter'
import Cards from './components/Cards'

const App = () => {
  return (
   <>
    <Navbar/>
    <Hero/>
    <Analytics/>
    <NewsLetter/>
    <Cards/>
   </>
  )
}

export default App