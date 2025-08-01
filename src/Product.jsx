
import { useState } from "react"


function Product() {
  const [data, setdata] = useState({})




  function datafetch() {

    fetch('https://fakestoreapi.com/products/1')
      .then((res) => {
     return res.json()   })
     
         .then((res) => {
                setdata (res)}
        
      )

  }



  return (

    <div>
      <h1>fakelist</h1>
      <button onClick={datafetch}>buy</button>
      {data &&

        <div>
          <img src={data.image} alt={data.title} width="200" />
          <p><strong >Title:</strong> {data.title}</p>
          <p><strong>Price:</strong> ₹{data.price}</p>
          <p><strong>Description:</strong> {data.description}</p>

        </div> }
    </div>

  )
}
export default Product;