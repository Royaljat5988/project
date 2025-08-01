import Listing from './Listing.jsx'
 import dummyproduct from './Product.js'


import Imageslider from './Imageslider'
function Home() {
   return (
      <>
         <h2 className="section-title">Featured Products</h2>
         <div className="product-grid">
            {dummyproduct.map((Product) => {
               return( <Listing
                  id = {Product.id}
                 image={Product.image} 
                  name={Product.name}
                  price={Product.price}  
                  description= {Product.description}/>)
            })}
           

         </div>

         <Imageslider />

      </>
   )
}
export default Home;