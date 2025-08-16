import React, { useState } from 'react'
import "./Topics.css"
import {frequencies, daw, vocalsProcessing, mixing, mixingConsole, mastering, bgElement1, bgElement2} from "../../assets"

export const Topics = () => {


const [currentImage, setCurrentImage] = useState(frequencies);
  
  return <section id="topics" className="black">
    <div className="wrapper">
      
      <h2>What will you get?</h2>
      <div className="content-container">
        
        <ul>
          <li onMouseEnter={()=> setCurrentImage(frequencies)}>What is aroma?</li>
          <li onMouseEnter={()=> setCurrentImage(daw)}>What is bitterness?</li>
          <li onMouseEnter={()=> setCurrentImage(vocalsProcessing)}>What is flavour?</li>
          <li onMouseEnter={()=> setCurrentImage(mixing)}>What is arabica?</li>
          <li onMouseEnter={()=> setCurrentImage(mixingConsole)}>What is robusta?</li>
          <li onMouseEnter={()=> setCurrentImage(mastering)}>What is chircoy?</li>
        </ul>
        <div className="topic-image">
          <img src= {currentImage}></img>
        </div>
        </div>
        <img src={bgElement1} className="bg-element-1"></img>
        
    </div>
  </section>
}


export default Topics