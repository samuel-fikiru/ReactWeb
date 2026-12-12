import React from 'react'
import Navbar from "./components/navbar" 
import Hero from './components/Hero'
import Analytics from './components/Analytics'
import NewsLetter from './components/NewsLetter'

const App = () => {
  return (
   <>
    <Navbar/>
    <Hero/>
    <Analytics/>
    <NewsLetter/>
   </>
  )
}

export default App