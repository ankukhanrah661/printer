import React from 'react'
import HeroSection from '../compo/HeroSection'
import SetupSection from '../compo/SetupSection'
import InstallSection from '../compo/InstallSection'
import SolutionsSection from '../compo/SolutionsSection'
import FaqSection from '../compo/FaqSection'
import { useEffect } from 'react'

const Home = () => {
  useEffect(() => {
        // 👇️ scroll to top on page load
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }, []);
  return (
    <>
    
    <HeroSection />
    <SetupSection />
    <InstallSection />
    <SolutionsSection />
    <FaqSection />
    
    
    </>
  )
}

export default Home
