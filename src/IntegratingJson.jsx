import { useEffect, useState } from "react"
import "./App.css"
import { Navigate, useNavigate } from "react-router"

function IntegratingJson() {
  const [userData, setUserData] = useState([])
  const [loading, setLoading] = useState(false)
  const navigate=useNavigate();
  const url = "http://localhost:3000/users"

  useEffect(() => {
    setLoading(true)
    getUserData()
  }, [])

  const getUserData = async () => {
    
    let response = await fetch(url)
    response = await response.json()
    console.log(response)
    setUserData(response)
    setLoading(false)

  }

  const deleteUser=async(id)=>{
    let response=await fetch(url+"/"+id,{method:"delete"})
    response=await response.json();
    if(response){
      alert("record deleted")
      getUserData()
    }
  }

  const editUser=async(id)=>{
    navigate("/edit/"+id)
    
  }

  return (
    <>
      <h1>Integrate Json Server API and Loader</h1>
      
      <ul className="user-list user-list-head">
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
        <li>Action</li>
      </ul>
      {
        !loading ?
          userData.map((user) => (
            <ul key={user.name} className="user-list">
              <li>{user.name}</li>
              <li>{user.age}</li>
              <li>{user.email}</li>
              <li><button onClick={()=>deleteUser(user.id)}>Delete</button></li>
              <li><button onClick={()=>editUser(user.id)}>Edit</button></li>
            </ul>
          ))
          : <h1>Data Loading...</h1>
      }
    </>
  )
}

export default IntegratingJson
