import React from 'react'
import Child from './components/Child'
import PortfolioCard from './components/PortfolioCard'


const App = () => {
  return (
  
    <div>
      <h1>My Portfolio</h1>
      <h1>Mayank </h1>

      <PortfolioCard
        name="OSHOLT"
        title="React Developer"
        description="I build clean UIs with modern JavaScript vibes."
        image="https://via.placeholder.com/150"
      />

      <PortfolioCard
        name="John Doe"
        title="Backend Engineer"
        description="Writes APIs that don’t crash at 3 AM."
        image="https://via.placeholder.com/150"
      />
      

    </div>

   
      

      


   
  )
}

export default App
