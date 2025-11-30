import React from 'react'


const PortfolioCard = (props) => {
  return (
 <div style={{
      border: "2px solid #000",
      padding: "20px",
      borderRadius: "10px",
      marginBottom: "1rem",
      maxWidth: "300px"
    }}>
      <img 
        src={props.image} 
        alt={props.name} 
        style={{ width: "100%", borderRadius: "8px" }} 
      />

      <h2>{props.name}</h2>
      <h4>{props.title}</h4>
      <p>{props.description}</p>
    </div>
  
  )
}

export default PortfolioCard
