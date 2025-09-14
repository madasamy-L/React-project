import React, { createContext, useContext, useEffect, useState } from 'react'
import { } from "@fortawesome/fontawesome-svg-core"
import { faFacebook, faInstagram, faTwitter } from "@fortawesome/free-brands-svg-icons"
import { } from "@fortawesome/free-regular-svg-icons"
import { faPhone, faPhoneAlt } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Buy from './Buy'
import App, { UserContext } from '../App'



export default function Home() {

  const user = useContext(UserContext)
  console.log(user);

  // const [user,setUser]=useState(user1)
  const [selectedName, setSelectedName] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedVarient, setSelectedVarient] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  console.log(user);



  let abc = user.slice(1, 9)

  const sortv = user?.filter((a, b, c) => b === c.findIndex((aa) => aa.name === a.name))
  // console.log(sortv);
  const sorty = user?.filter((a, b, c) => b === c.findIndex((aa) => aa.year === a.year))
  // console.log(sorty);
  const sortft = user?.filter((a, b, c) => b === c.findIndex((aa) => aa.varient === a.varient))
  // console.log(sortft);
  function filterd() {
    const result = user?.filter((item) => {
      return ((!selectedVarient || item.varient === selectedVarient) && (!selectedName || selectedName === item.name) && (!selectedYear || item.year))
    });
    // console.log(result);
    setFilteredData(result)

  }
  console.log(filteredData)

  return (
    <>

      <div className='container-fluid home_sec1'>
        <video controls loop width="100%">
          <source src="./car2.mp4" />
        </video>
      </div>
      <div className='container home_sec2 mt-5 bg-dark p-5'>
        {

          <div className='row'>
            <div className='col-lg-3'>
              <select className='form-control' value={selectedName} onChange={(e) => setSelectedName(e.target.value)}>
                <option value="">Select Model</option>
                {sortv.map((val, ind) => {
                  return (
                    <option key={ind} value={val.name}>{val.name}</option>
                  )
                })}
              </select>
            </div>
            <div className='col-lg-3'>
              <select className='form-control' value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
                <option value="">Model Year</option>
                {sorty.map((val, ind) => {
                  return (
                    <option key={ind} value={val.year}>{val.year}</option>
                  )
                })}
              </select>
            </div>
            <div className='col-lg-3'>
              <select className='form-control' value={selectedVarient} onChange={(e) => setSelectedVarient(e.target.value)}>
                <option value="">Select Varient</option>
                {sortft.map((val, ind) => {
                  return (
                    <option key={ind} value={val.varient}>{val.varient}</option>
                  )
                })}
              </select>
            </div>
            <div className='col-lg-3'>
              <button onClick={filterd} className='btn form-control bg-primary'>Search</button>
            </div>
          </div>
        }

      </div>
      <div className='home_sec3 container'>
        <div className='row'>
          <div className='col-lg-3'></div>
          <div className='col-lg-6'>

            {
              filteredData.map((item, idx) => {
                return (
                  < div className="card mt-5 " style={{ width: "25rem" }}>
                    <img src={item.image[0]} className="card-img-top" alt="no image" />
                    <div className="card-body">
                      <p className="card-title fs-4"><b>Name:</b>   <span>{item.name}</span></p>
                      <p className="card-text fs-5"><b>Year:</b>  {item.year}</p>
                      <p className="card-text fs-5"><b>Varient:</b>  {item.varient}</p>
                      <p className="card-text fs-5"><b>Price:Rs  </b> {item.price}</p>
                      <a href="#" className="btn btn-primary">Read more</a>
                    </div>
                  </div>

                )
              })
            }
          </div>
          <div className='col-lg-3'></div>
        </div>
      </div >

      <div className='container-fluid sec4'>
        <div className='container'>
          <div className='row1'>
            <div className='carousel1' mask>
              {
                abc.map((v, i) => {
                  return (
                    <article>
                      <div className="carousel">
                        <div id="carouselExample" class="carousel slide" data-bs-ride="carousel">
                          <div class="carousel-inner">
                            <div class="carousel-item active" data-bs-interval="2000">
                              <img src={v.image[0]} class="d-block w-100" alt="..." className='img-fluid' />
                            </div>
                            <div class="carousel-item" data-bs-interval="2000">
                              <img src={v.image[1]} class="d-block w-100" alt="..." className='img-fluid' />
                            </div>
                            <div class="carousel-item" data-bs-interval="2000">
                              <img src={v.image[2]} class="d-block w-100" alt="..." className='img-fluid' />
                            </div>
                          </div>
                          <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span class="visually-hidden">Previous</span>
                          </button>
                          <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                            <span class="carousel-control-next-icon" aria-hidden="true"></span>
                            <span class="visually-hidden">Next</span>
                          </button>
                        </div>
                        {/* <img src={v.image[0]} alt="no image" className='img-fluid' /> */}

                        <div className=' back'>
                          <h3 className='text-dark'>Name:{v.name}</h3>
                          <p className='text-dark fs-4'>Year:{v.year}</p>
                          <p className='text-dark fs-4'>Varient:{v.varient}</p>
                          <p className='text-dark fs-4'>Price:Rs {v.price}</p>
                          <p className='text-dark fs-4'>Rating:{v.rating}</p>
                          <a href="#">Read more</a>
                        </div>
                      </div>
                    </article>
                  )
                })
              }
            </div>
          </div>
        </div>
      </div>
      <div className='container-fluid home_sec5'>
        <div className='sec5_main mt-5'>
          <div className='row'>
            <div className='col-lg-4'>
              <img src="https://az-ci-afde-prd-trv-01-b9eaeyarc5gjahfd.z01.azurefd.net/assets/TRV/images/sell/rkr-img.webp"
                alt="no-img" />
            </div>
            <div className='col-lg-8'>
              <h1 className='sec5_head text-primary mt-4 ms-4'>
                Your Search for a Fair and <br />Transparent price for your used <br /> car ends here!</h1>
              <p className='sec5_para ms-4 '>Get started with our AI-based scientific pricing engine and book a home evaluation today!</p>
            </div>
          </div>
          <div className='sec5_cont container mt-5 bg-light p-5'>
            <div className='row'>
              <div className='col-lg-4'>
                <input type="text" placeholder='Name' className='form-control' />
              </div>
              <div className='col-lg-4'>
                <input type="email" placeholder='Email Address' className='form-control' />
              </div>
              <div className='col-lg-4'>
                <input type="number" placeholder='Mobile Number' className='form-control sec5_nom' />
              </div>
            </div>
            <div className='row mt-4'>
              <div className='sec5_che col-lg-8'>
                <input type="checkbox" name="" id="" /><span> I authorize Drivex cars private Ltd.
                  or its partners to call me. Please read our Privacy Policy.
                </span>
              </div>
              <div className='col-lg-4'>
                <button className='fs-5 px-5'>Submit</button>
              </div>
            </div>
          </div>
        </div>

      </div>
      <div className='sec6_home container-fluid mt-3'>
        <div className='row'>
          <div className='col-lg-4'>
            <h1>About Drivex Cars</h1>
            <div>
              <img src="/car showroom pic.jpg " alt="no image" className='img-fluid' />
            </div>
            <h3 className='mt-3'>About Us</h3>
            <p className='mt-3'>Since foraying into India’s pre-owned car market in 2001,
              Drivex cars channel for pre-owned cars, has grown in both size and stature.
              With 558 outlets spread across 279 cities, the new drivex caters to the
              diverse and burgeoning needs of pre-owned car buyers across the country.</p>
          </div>
          <div className='col-lg-4'>
            <h4 className='mt-5'>From the Auto Experts</h4>
            <div className='row mt-5' >
              <div className='col-lg-4'>
                <img src="https://az-ci-afde-prd-trv-01-b9eaeyarc5gjahfd.z01.azurefd.net/-/media/feature/truevalue/content-section/what_makes1.jpg?modified=20210111133746"
                  alt="no" className='img-fluid' />
              </div>
              <div className='col-lg-8'>
                <p>What Makes Drivex cars A Trusted Name in the Pre-Owned Car Market?</p>
              </div>
            </div>
            <div className='row mt-2' >
              <div className='col-lg-4'>
                <img src="https://az-ci-afde-prd-trv-01-b9eaeyarc5gjahfd.z01.azurefd.net/-/media/feature/truevalue/content-section/5-factors1.jpg?modified=20210111133544"
                  alt="no" className='img-fluid' />
              </div>
              <div className='col-lg-8'>
                <p>What Makes Drivex cars A Trusted Name in the Pre-Owned Car Market?</p>
              </div>
            </div>
            <h3 className='mt-5'>Blog</h3>
            <div className='row mt-5' >
              <div className='col-lg-4'>
                <img src="https://az-ci-afde-prd-trv-01-b9eaeyarc5gjahfd.z01.azurefd.net/-/media/feature/truevaluehub/articleimages/blog/more_affordable.png?modified=20220208082836"
                  alt="no" className='img-fluid' />
              </div>
              <div className='col-lg-8'>
                <p>What Makes Used Cars More Affordable?</p>
              </div>
            </div>
            <div className='row mt-2' >
              <div className='col-lg-4'>
                <img src="https://az-ci-afde-prd-trv-01-b9eaeyarc5gjahfd.z01.azurefd.net/-/media/feature/truevaluehub/articleimages/blog/guide_to_buying.png?modified=20220208082825"

                  alt="no" className='img-fluid' />
              </div>
              <div className='col-lg-8'>
                <p>Your Guide to Buying a Used Car in India</p>
              </div>
            </div>
          </div>
          <div className='col-lg-4'>
            <div>
              <img src="https://az-ci-afde-prd-trv-01-b9eaeyarc5gjahfd.z01.azurefd.net/assets/TRV/images/HomepageAbout.webp"
                alt="" className='img-fluid mt-5' />
            </div>
            <h3 className='mt-2'>Drivex cars Advantages</h3>
            <p className='mt-3'>At Drivex cars, the term ‘values’ takes on an all-important meaning.
              It is a sum of key aspects that every True Value certified pre-owned car adheres to, and value-adds
              that the car comes with, to ensure transparency,
              reliability and most importantly, customer delight.</p>
          </div>
        </div>

      </div>
      <div className='home_sec7'>
        <div className='row'>
          <div className='col-lg-6'>
            <div className='col-lg-12'>
            <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
              <div className="carousel-inner">
                <div className="carousel-item active ">
                  <img src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/customer-reviews-design-template-18c5d588e76a68d7802baf75e522ec5d_screen.jpg?ts=1655151582"
                    className="img-fluid " alt="no" />
                </div>
                <div className="carousel-item">
                  <img src="https://cdn.dribbble.com/userupload/43505535/file/original-364be2513a7b2258083e71a458de5427.png?format=webp&resize=400x300&vertical=center"
                    className="img-fluid" alt="no" />
                </div>
                <div className="carousel-item">
                  <img src="https://cdn.dribbble.com/userupload/42791513/file/original-5b5da76b0b82c5d24ded9c30b9979fc1.png?resize=1024x768&vertical=center"
                    className="img-fluid" alt="no" />
                </div>
              </div>
              <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>
          </div>
          <div className='col-lg-6'>
            <div className='col-lg-12'>
              <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                  <div className="carousel-item active ">
                    <img src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/customer-reviews-design-template-18c5d588e76a68d7802baf75e522ec5d_screen.jpg?ts=1655151582"
                      className="img-fluid " alt="no" />
                  </div>
                  <div className="carousel-item">
                    <img src="https://cdn.dribbble.com/userupload/43505535/file/original-364be2513a7b2258083e71a458de5427.png?format=webp&resize=400x300&vertical=center"
                      className="img-fluid" alt="..." />
                  </div>
                  <div className="carousel-item">
                    <img src="https://cdn.dribbble.com/userupload/42791513/file/original-5b5da76b0b82c5d24ded9c30b9979fc1.png?resize=1024x768&vertical=center"
                      className="img-fluid" alt="..." />
                  </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
