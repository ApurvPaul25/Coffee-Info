import React from 'react'
import "./Info.css"
import { studentIcon, videoIcon, bgElement2, bgElement1} from "../../assets"

export const Info = () => {
  return (
    <section id="info" className="dark-gray">
      <div className="wrapper">
        <div className="content-container">
          <div className="info-content">
            <img src= {studentIcon}/>
            <div className="amount">25,000</div>
            <div className="type">Customers</div>
          </div>

          <div className="info-content">
            <img src= {videoIcon}/>
            <div className="amount">24Hrs</div>
            <div className="type">Invitation</div>
          </div>
        </div>

        <img className="bg-element-2" src={bgElement2} />
        <img className="bg-element-1" src={bgElement1} />
      </div>
    </section>
  )
}

export default Info