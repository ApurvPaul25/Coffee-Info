import React from 'react'
import "./Footer.css"
import {facebookLogo, twitterLogo, instagramLogo} from "../../assets"

const Footer = () => {
  return (
    <footer className="black">
      <div className= "wrapper">
        <div className="content-container">
          <div className="links">
            <a href="#" className= "logo">
              Coffee<span className= "red">CUP</span>
            </a>

            <div className="social-icons">
              <a href="#">
                <img src={facebookLogo} alt="" />
              </a>

              <a href="#">
                <img src={twitterLogo} alt="" />
              </a>

              <a href="#">
                <img src={instagramLogo} alt="" />
              </a>

            </div>

            <div className="copyright">
              This website is designed by Kayden 25
            </div>
          </div>
          <div className="links">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
            </ul>
          </div>
          <div className="links">
            <h3>Contact Us</h3>
            <ul>
              <li>
                <a href="#">contact@email.com</a>
              </li>
              <li>
                <a href="#">+91-7288276568</a>
              </li>
            </ul>
          </div>

          <div className="copyright mobile"> {/* Means 2 classNames of same parent */}
               This website is designed by Kayden 25 "-_-"
            </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer