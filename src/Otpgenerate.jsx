

function Otpgenerate(){
   return(
    <div>
  <h3>otp generator</h3> 
    {
        [1,2,3,4].map(( _, index)=>{
            return(
                <input 
                type="text"
                key={index}
                maxLength={1}
                style={{
                    width:"40px",
                    height:"50px",
                    margin :"5px",
                     textAlign:"center",
                     fontSize:"20px",
                   border:"1px solid red",
                    
            
                }}
                 />
            )
        }) 
    }     

    </div>


   ) 
}
export default Otpgenerate;