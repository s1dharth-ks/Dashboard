import { Link,Outlet } from "react-router-dom"

const SideBar = () => {
    return (
        <>
            <div style={{fontSize:"40PX"}}>My Dashboard</div>
            <div style={{display:"flex",gap:"10px"}}>
                <div style={{alignItems:"center",width:"70px",height:"700px",backgroundColor:"#d9ecff",display:"flex",flexDirection:"column",gap:"50px",borderRadius:"10px"}}>
                    <Link to = "user" style={{paddingTop:"200px",textDecoration:"none",color:"black",fontSize:"20px",fontWeight:"bold"}}>User</Link>
                    <Link to = "pro" style={{paddingTop:"200px",textDecoration:"none",color:"black",fontSize:"20px",fontWeight:"bold"}}>Product</Link>
                    <button style={{color:"red",borderRadius:"7PX",border:"solid 1px",height:"30px",width:"70px"}}>Logout</button>
                </div>
                <Outlet/>
            </div>
        </>
    )
}

export default SideBar