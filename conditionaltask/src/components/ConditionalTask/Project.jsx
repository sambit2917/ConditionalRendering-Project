import React, { useState } from 'react'

const Project = () => {
    const [project,setProject]=useState(false)
  return (
    <div>
      <h3>Projects : </h3>
          
          <>
          <h4>Portfolio Website</h4>
            {
            project?<><p>Tech Used : HTML, CSS, JS</p><p>Designed and developed a personal portfolio site showcasing projects and contact details</p> <p>Used media queries to ensure responsive design across devices.</p></>:""
            
          }
          </>
          <div className='btn'><button onClick={()=>setProject(!project)}>{project?"Show less":"Show more"}</button></div>
    </div>
  )
}

export default Project
