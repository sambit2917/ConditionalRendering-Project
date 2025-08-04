import React, { useState } from 'react'

const Summary = () => {
    const [status,setStatus]=useState(false)
  return (

    <div>
      <h3>Professional Summary</h3>
       
            {
              status?<p> Recent Computer Science graduate with hands-on experience in web development using Python, HTML,CSS, and JavaScript. Proficient in designing user-friendly web pages, implementing backend logic using Python, and collaborating in version-controlled environments (Git/GitHub). Eager to apply technical skillsin real-world projects and continuously learn emerging technologies.</p>:<p>Recent Computer Science graduate with hands-on experience in web development using Python, HTML,
                    </p>
            }
            <div className='btn'><button onClick={()=>setStatus(!status)}>{status?"Show less":"Show more"}</button></div>
    </div>
  )
}

export default Summary
