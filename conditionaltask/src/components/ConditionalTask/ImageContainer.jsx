import React, { useState } from 'react'

const ImageContainer = () => {
    const [image,setImage]=useState(false)
  return (
    <div className='rightdata'>
      <button onClick={()=>setImage(!image)}>{image?"Hide Profile Picture":"Show Profile Picture"}</button>
          {
            image?<img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoBuMvSuYezLE9rwI-zOJeIOmcIGfDPqOvFA&s'></img>:""
          }
    </div>
  )
}

export default ImageContainer
