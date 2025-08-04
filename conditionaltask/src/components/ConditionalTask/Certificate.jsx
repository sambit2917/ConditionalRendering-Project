import React, { useState } from 'react'

const Certificate = () => {
    const[Certificate,setCertificate]=useState(false)
  return (
    <div>
        <h3>Certifications</h3>
        <><p>Ethical Hacking Masterclass | NIKISTIAN MEDIA PVT. LTD. | 2024</p>
            {
            Certificate?<p>IP Awareness Training Program | NIPAM | 2024</p>:""
            }
        </>
        <div className='btn'><button onClick={()=>setCertificate(!Certificate)}>{Certificate?"Show less":"Show more"}</button></div>
    </div>
  )
}

export default Certificate
