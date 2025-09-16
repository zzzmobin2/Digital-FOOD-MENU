import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
           <img src={assets.logo} alt="" />
          <p>Tomato is a smart food ordering solution designed to enhance the dining experience through seamless QR code technology. Customers can easily browse the menu, place orders, and make payments—all from their own devices. Whether it's a café, restaurant, or food court, Tomato brings efficiency and convenience to modern dining.

              Proudly developed by:
              Md. Abdullah Al Mobin (1311), Md. Rifat Reza Ongkon (1309),
              Rasedul Alom Rian (1524), and Afsana Mumu (1390).</p>
           <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
           </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>DeliVery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+880-17-74-5224-24</li>
                <li>contact@laltomato.com</li>
            </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright 2025 @ Tomato.com - All Right Reserved</p>
    </div>
  )
}

export default Footer
