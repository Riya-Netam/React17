
import { NavLink, Route,Routes } from "react-router"
import IntegratingJson from "./IntegratingJson"
import UserAdd from "./UserAdd"
import "./App.css"
import EditUser from "./EditUser"

function App() {

  return (
    <>
    <div>
      <ul className="nav-list">
        <li>
          <NavLink to="/">List</NavLink>
        </li>
        <li>
          <NavLink to={"/add"}>Add User</NavLink>
        </li>
      </ul>
    </div>
    <Routes>
      <Route path="/" element={<IntegratingJson/>}/>
      <Route path="/add" element={<UserAdd/>}/>
      <Route path="/edit/:id" element={<EditUser/>}/>
    </Routes>
    </>
  )
}

export default App
