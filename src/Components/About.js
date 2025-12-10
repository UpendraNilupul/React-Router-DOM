import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className="page-container">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <div className="about-content">
        <h1>About Us</h1>
        <p>This is a demo application showcasing React Router DOM capabilities including nested routes, dynamic routing, and navigation.</p>
      </div>
    </div>
  )
}

export default About;