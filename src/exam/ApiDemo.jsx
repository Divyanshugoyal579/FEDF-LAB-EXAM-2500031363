import axios from "axios";
import React,{useEffect,useState} from 'react'
import './style.css';
export default function ApiDemo() {
    const [data,setData] = useState([])
    const [error,setError] = useState("")

    useEffect(()=>{
        axios.get("https://dummy-json.mock.beeceptor.com/companies")
        .then((response)=>{
            setData(response.data)
        })
        .catch((err)=>{
            setError(err.message)
        })
    },[])
  return (
   <div>
     <h2>API Demo</h2>
      {
        error ? <b>{error}</b> :
        data.length==0 ?
        <b>Loading...</b> :

        <table border={1}>

          <tr>
            <th>id</th>
            <th>name</th>
            <th>address</th>
            <th>industry</th>
          </tr>

          {
            data.map((post,index)=>(
              <tr key={index}>
                <td>{post.id}</td>
                <td>{post.name}</td>
                <td>{post.address}</td>
                <td>{post.industry}</td>
              </tr>
            ))
          }

        </table>
      }

    </div>
  )
}