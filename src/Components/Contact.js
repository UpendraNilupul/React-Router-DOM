import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom' 

const Contact = () => {
    const [mainData, setMainData] = useState([])

    useEffect(()=>{
        const dataFetching = async ()=>{
            const res = await fetch(`https://jsonplaceholder.typicode.com/posts/`)
            const data = await res.json()

            if(data) {
                console.log(data);
                setMainData(data)
            }
        }
        dataFetching();

    },[])
  return (
    <div className="page-container">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <h1>Contact Posts</h1>
      <div className="contact-list">
        {mainData?.map(({id,title})=>(
          <Link to={`/contact/${id}`} key={id}>
            <div className="contact-item">
              <h3>{title}</h3>
            </div>
          </Link>
        ))}
      </div>   
    </div>
  )
}

export default Contact