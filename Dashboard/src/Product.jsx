import { useEffect, useState } from "react";
import "./product.css"

const Product = ()=>{
    const [state, setState] = useState([])
    useEffect(() => {
        const getApi = async () => {
            const pro = await fetch('https://dummyjson.com/products/')
            const res = await pro.json()
            console.log(res.products);
            setState(res.products)
        }
        getApi()
    }, [])

    return(
        <div style={{backgroundColor:"#d9ecff",borderRadius:"10px",width:"1500px"}}>
            <div className="main">{state.map(User=>(<div className="product"><img src={User.images} className="image" alt="" srcset="" /><div className="details"><h1 className="title">{User.title}</h1><h3 className="brand">Brand: {User.brand}</h3><p className="description"><b>Description:</b> {User.description}</p><div className="last"><div className="price">Price: {User.price} $</div><button>Add Cart</button></div></div></div>))}</div>
        </div>
    )

}

export default Product