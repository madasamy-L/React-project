import React from 'react'

import { } from "@fortawesome/fontawesome-svg-core"
import { faFacebook, faInstagram, faTwitter } from "@fortawesome/free-brands-svg-icons"
import { } from "@fortawesome/free-regular-svg-icons"
import { faPhone, faPhoneAlt } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { BrowserRouter, Route, Routes } from "react-router-dom"

export default function Footer() {
  return (
    <>
    <div className='home_sec8 container-fluid mt-5'>
            <div className='main_footer'>
              <div className='row'>
                <div className='col-lg-2'>
                  <img src="/mbl.jpg" alt="" className='img-fluid' />
                </div>
                <div className='col-lg-4'>
                  <p className='text-light mt-5'>Want to have over 10,000 cars to choose from, right at your fingertips?</p>
                  <h5 className='text-light'>Download the Drivex app now!</h5>
                </div>
                <div className='col-lg-3'>
                  <img src="https://az-ci-afde-prd-trv-01-b9eaeyarc5gjahfd.z01.azurefd.net/-/media/feature/truevalue/footer/app2.webp?modified=20230612095037"
                    alt="" className='img-fluid mt-5' />
                  <img src="https://az-ci-afde-prd-trv-01-b9eaeyarc5gjahfd.z01.azurefd.net/-/media/feature/truevalue/footer/app1.webp?modified=20230612095015"
                    alt="" className='img-fluid mt-5 ms-1' />
                </div>
                <div className='col-lg-3 fs-4 text-light mt-5'>
                  <span>contact with us: </span>
                  <FontAwesomeIcon icon={faFacebook} />  <FontAwesomeIcon icon={faInstagram} />     <FontAwesomeIcon icon={faTwitter} />
    
                </div>
              </div>
    
            </div>
          </div>
            <div className='row p-3 home_sec9'>
              <div className='col-lg-6'>
                <div className='row p-3'>
                  <div className='col-lg-3'>
                    <p>EMI Calculator</p>
                    <p>Drivex Advantage</p>
                    <p>Site Map</p>
                    <p>Showroom Locator</p>
                  </div>
                  <div className='col-lg-3'>
                    <p>Complaint</p>
                    <p>About Drivex</p>
                    <p>DriveX Hub</p>
                    <p>Blog</p>
                  </div>
                  <div className='col-lg-3'>
                    <p>Careers</p>
                    <p>Contact US</p>
                    <p>FAQs</p>
                    <p>Feed Back</p>
                  </div>
                  <div className='col-lg-3'>
                    <p>Buy</p>
                    <p>Sell</p>
                    <p>Finace</p>
                    <p>Privicy Polics</p>
                    <p>Team of Us</p>
                  </div>
                </div>
              </div>
              <div className='col-lg-6 '>
                <h3 className='p-5 text-primary pho'><FontAwesomeIcon icon={faPhone} />  18001021807</h3>
              </div>
    
            
            <p className='ms-3'>
              *The content and information available on this website is limited to the sales and services offered by Drivex India Limited in the jurisdiction of India only.
              <br />
              *The outlet and city count is as on April 30, 2023
            </p >
            <b className='ms-3'>
              *Caution: Beware of Fake Promotions or Offers</b>
            <p className='ms-3'>
              Please do not believe or engage with any promotional messages (SMS) or Web-link which ask
               you to click on a link and fill in your details to win a Drivex car. These SMS or Web-link
                based offers are fake, and Maruti Suzuki India Limited bears no liability or responsibility whatsoever for any such communication which
               is fraudulent or misleading in nature</p>
      </div>
    
    
    </>
  )
}
