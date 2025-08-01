import React, { useState } from "react";
import shoesimage1 from "./image1.jpeg"
import shoesimage2 from "./image2.jpeg"
import shoesimage3 from "./image3.jpeg"
import shoesimage4 from "./image4.jpg"
import shoesimage5 from "./image5.webp"
import shoesimage6 from "./image6.jpg"
import shoesimage7 from "./image7.jpg"
import shoesimage8 from "./image8.jpg"
import shoesimage9 from "./image9.jpg"
import shoesimage10 from "./image10.jpg"
import shoesimage11 from "./image11.jpg"
import shoesimage12 from "./image12.jpg"
import shoesimage13 from "./image13.jpg"
import shoesimage14 from "./image14.jpg"
import shoesimage15 from "./image15.jpg"
import shoesimage16 from "./image16.avif"
import shoesimage17 from "./image17.avif"
import shoesimage18 from "./image18.avif"
import shoesimage19 from "./image19.avif"
import shoesimage20 from "./image20.jpg"
import shoesimage21 from "./image21.jpg"

const images = [shoesimage1,shoesimage2,shoesimage3,shoesimage4,shoesimage5,shoesimage6 ];

function Imageslider() {
  const [current, setCurrent] = useState(0);
  

  const nextSlide = () => {
    setCurrent((current + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((current - 1 + images.length) % images.length);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        
      }}
    >
 
      <button
        onClick={prevSlide}
       
      >
        Prev
      </button>

      {/* Image */}
      <img
      
        src={images[current]}
        alt="slider"
        style={{
         
          width: "400px",
          height: "500px",
          borderRadius: "10px",
          objectFit: "cover",
        }}
      />

      <button
        onClick={nextSlide} 
       
      >
       Next
      </button>
    </div>
  );
}

export default Imageslider;
