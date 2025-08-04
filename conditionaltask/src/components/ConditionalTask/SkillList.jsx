import React, { useState } from 'react'

const SkillList = () => {
    const [skill,setSkill]=useState(false)
  return (
    <div>
    <h3>Technical Skills</h3>
      
        <><p>Programming Language : Python, JavaScript</p>
            {
                skill?<><p>Web Technologies : HTML, CSS, DOM Manipulationskill</p> <p>Frame Work : Bootstrap</p><p>Database : SQL</p></>:""
            }
        </>
      

      <div className='btn'><button onClick={()=>setSkill(!skill)}>{skill?"Show less":"Show more"}</button></div>
    </div>
  )
}

export default SkillList
