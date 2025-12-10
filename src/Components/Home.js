import React from 'react'
import { Link } from 'react-router-dom'

export const Home = () => {
  return (
    <div className="page-container">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <div className="home-content">
        <h1>Welcome to React Router DOM</h1>
        <p>Explore the power of routing in React applications. Navigate through different pages seamlessly!</p>
      </div>
    </div>
  )
}

export default Home;
