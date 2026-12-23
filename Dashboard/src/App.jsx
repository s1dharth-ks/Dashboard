import SideBar from "./SideBar"
import { BrowserRouter,Routes,Route } from "react-router-dom"
import User from "./User"
import Product from "./Product"
import Dashboard from "./DashBoard"

function App(){
  return(
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SideBar/>}>
          <Route path="user" element={<User/>}/>
          <Route path="pro" element={<Product/>}/>
          <Route index element={<Dashboard/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App