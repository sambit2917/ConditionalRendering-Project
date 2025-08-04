import React, { useState } from 'react'
import Summary from './Summary'
import Project from './Project'
import ImageContainer from './ImageContainer'
import SkillList from './SkillList'
import Certificate from './Certificate'
import Internships from './Internships'

const Task = () => {
  
  return (
    <div className='task'>
    <h1>My Resume</h1>
        <div className='leftdata'>
          <h3>Name : Sambit Behera</h3>
          <h3>Address : Jagatsinghpur, Odisha</h3>
          <Summary/>
          <Project/>
          <SkillList/>
          <Certificate/>
          <Internships/>
        </div>
        <ImageContainer/>
    </div>
  )
}

export default Task
