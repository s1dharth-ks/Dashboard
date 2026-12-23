import { useEffect, useState } from "react";
import "./user.css"

const User = ()=>{
    const [state,setState] = useState([])
    useEffect(()=>{
        const getUser = async()=>{
            const res = await fetch("user.json")
            const data = await res.json()

            setState(data)
        }
        getUser()
    },[])

    return(
        <div style={{backgroundColor:"#d9ecff",borderRadius:"10px",width:"70%"}}>
            <div className="main">{state.map(user =>(<div className="user-card"><img src={user.image} alt="" srcset="" /><div className="details"><div>Name: <b>{user.name}</b></div><div>Email: <b>{user.email}</b></div><div>Phone: <b>{user.phone}</b></div><div>Age: {user.age}</div></div></div>))}</div>
        </div>
    )
}

export default User
