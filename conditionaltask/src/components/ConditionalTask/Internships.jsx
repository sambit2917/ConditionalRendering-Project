import React, { useState } from 'react'

const Internships = () => {
    const[intern,setIntern]=useState(false)
  return (
    <div>
        <h3>Internships</h3>
      <>
        <p>Web Development Intern - InternPe (Remote)
            Apr 2023 - May 202</p>
            {
                intern?<p>Python Full Stack Intern - QSpider
                        Jan 2025 - Presen</p>:""
            }
      </>
      <div className='btn'><button onClick={()=>setIntern(!intern)}>{intern?"Show less":"Show more"}</button></div>
    </div>
  )
}

export default Internships
