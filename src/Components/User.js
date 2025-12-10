import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"

const User = () => {
    const [data, setData] = useState({})
    const {id} = useParams();

    useEffect(()=>{
        const getData = async() => {
            const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            const data = await res.json()

            if(data) {
                setData(data)
            }
        }
        getData()

        return() => {
            getData()
        }

    },[id])
    console.log(id);

  return (
    <div className="page-container">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <h1>Post Details</h1>
      {data.title ? (
        <div className="user-detail">
          <h2>{data.title}</h2>
          <p>{data.body}</p>
        </div>
      ) : (
        <div className="loading">Loading...</div>
      )}
      <Link to="/contact" className="back-button">← Back to Contact</Link>
    </div>
  )
}

export default User