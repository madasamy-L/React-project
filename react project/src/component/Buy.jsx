import React, { useContext, useEffect, useState } from 'react'
import { UserContext } from '../App'
import { faStar, faStarHalfAlt } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Navigate, useNavigate } from 'react-router-dom'



export default function Buy() {

  const user = useContext(UserContext)
  const [fillter1, setFillter1] = useState([])
  const navigate = useNavigate();
  function less15k() {

    const filtered = user.filter((data) => data.price <= 15000)

    setFillter1(filtered)
  }
  function bwn15to30() {
    const filtered2 = user.filter((data) => data.price >= 15000 && data.price < 30000)

    setFillter1(filtered2)

  }
  function bwn30to45() {


    const filtered3 = user.filter((data) => data.price >= 30000 && data.price < 45000)

    setFillter1(filtered3)

  }
  function abo45() {
    const filtered4 = user.filter((data) => 45000 <= data.price)
    setFillter1(filtered4)

  }

  function ptrl(e) {
    if (e.target.checked) {
      const filptrl = user.filter((data) => data.varient === e.target.value.toLowerCase())
      setFillter1(filptrl)
    } else {
      setFillter1('')
    }
  }
  function fyear(e) {
    if (e.target.checked) {
      // console.log(e.target.value);
      let a = e.target.value.slice(0, 4)
      console.log(a);
      let b = e.target.value.slice(5, 9)
      console.log(b);
      const fyear1 = user.filter((data) => data.year >= a && data.year <= b)
      setFillter1(fyear1)

    } else {
      setFillter1('')

    }
  }

  function fstar(e) {
    const value = e.target.value;

    if (e.target.checked) {
      let filtered;
      if (value === "1-2") {
        filtered = user.filter((data) => data.rating >= 1 && data.rating < 2);
        console.log(filtered);

      } else if (value === "2-3") {
        filtered = user.filter((data) => data.rating >= 2 && data.rating < 3);
        console.log(filtered);

      } else if (value === "3-5") {
        filtered = user.filter((data) => data.rating >= 3);
        console.log(filtered);

      }

      setFillter1(filtered);
    } else {
      setFillter1('');
    }
  }

  function renderStars(rating) {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) {
        stars.push(<FontAwesomeIcon icon={faStar} key={i} style={{ color: "gold" }} />)
      } else if (rating >= i - 0.5) {
        stars.push(<FontAwesomeIcon icon={faStarHalfAlt} key={i} style={{ color: "gold" }} />)
      } else {
        stars.push(<FontAwesomeIcon icon={faStar} key={i} style={{ color: "grey" }} />)
      }
    }
    return stars;
  }

  function book(id) {
    navigate(`/booking/${id}`);
  }


  return (
    <>

      <div className='buy_sec1 container-fluid'>
<div className='row'>
          <div className='col-lg-3 bg-light mt-2 ms-1 pos'>
            <h3 className='mt-2'>Refine Your Result</h3> 
          
            <hr />
            <div>
              <span className='fs-3'><b>Select Budget</b></span>
            </div>
            <div className='mt-2'>
              <button onClick={less15k}
                className='btn rounded-pills bg-primary text-white mt-1 '>Less than 15k</button>

              <button onClick={bwn15to30} className='btn rounded-pills bg-primary text-white mt-1 ms-2'>15k to 30k</button>

              <button onClick={bwn30to45} className='btn rounded-pills bg-primary text-white mt-1 ms-2'>30k to 45k</button>

              <button onClick={abo45} className='btn rounded-pills bg-primary text-white mt-1 ms-2'>Above 45k</button>
            </div>
            <hr />
            <div>
              <span className='fs-3'><b>Fuel Type</b></span>
            </div>
            <div className='ms-2 mt-1'>
              <p className='fs-4'><input type="radio" name='abc' onChange={ptrl} value={"Petrol"} /> Petrol</p>
              <p className='fs-4'><input type="radio" name='abc' onChange={ptrl} value={"Disel"} /> Diesel</p>
              <p className='fs-4'><input type="radio" name='abc' onChange={ptrl} value={"Ev"} /> Ev</p>
              <p className='fs-4'><input type="radio" name='abc' onChange={ptrl} value={"Hybird"} /> Hybird</p>

            </div>
            <hr />
            <div>
              <span className='fs-3'><b>Year of Purchase</b></span>
            </div>
            <div className='ms-2 mt-1'>
              <p className='fs-4'><input type="radio" name='abc' onChange={fyear} value={"2010-2015"} /> 2010 to 2015</p>
              <p className='fs-4'><input type="radio" name='abc' onChange={fyear} value={"2015-2020"} />2015 to 2020</p>
              <p className='fs-4'><input type="radio" name='abc' onChange={fyear} value={"2020-2025"} />2020 to 2025</p>
            </div>
            <hr />
            <div>
              <span className='fs-3'><b>Ratings</b></span>
            </div>
            <div className='ms-2 mt-1'>
              <p className='fs-4'><input type="radio" name='abc' onChange={fstar} value={"1-2"} /> less than 2 Stars</p>
              <p className='fs-4'><input type="radio" name='abc' onChange={fstar} value={"2-3"} /> 2 to 3 Stars</p>
              <p className='fs-4'><input type="radio" name='abc' onChange={fstar} value={"3-5"} /> Above 3 Stars</p>
            </div>
          </div>

          <div className='col-lg-8 mt-3 container'>
            <div className='row'>
              {fillter1.length > 0 ? [] : <>
                {user.map((user, index) => (
                  <div className="col-lg-4 col-md-6 mb-4" key={index}>
                    <div className="vehicle-card card shadow-sm h-100">
                      <img
                        src={user.image[2]}
                        className="card-img-top vehicle-img"
                        alt="vehicle"
                      />
                      <div className="card-body d-flex flex-column justify-content-between">
                        <div>
                          <h5 className="card-title mb-2"><b>{user.name}</b></h5>
                          <p className="card-text mb-1"><strong>Year:</strong> {user.year}</p>
                          <p className="card-text mb-1"><strong>Variant:</strong> {user.varient}</p>
                          <p className="card-text mb-1"><strong>Price:</strong> ₹{user.price.toLocaleString()}</p>
                          <p className="card-text mb-3"><strong>Rating:</strong> {user.rating && renderStars(user.rating)} ({user.rating})</p>
                        </div>

                      </div>
                    </div>
                  </div>
                ))
                }
              </>}

              {fillter1.length > 0 ? (
                fillter1.map((item, index) => (
                <div className="col-lg-4 col-md-6 mb-4" key={index}>
                    <div className="vehicle-card card shadow-sm h-100">
                      <img
                        src={item.image[2]}
                        className="card-img-top vehicle-img"
                        alt="vehicle"
                      />
                      <div className="card-body d-flex flex-column justify-content-between">
                        <div>
                          <h5 className="card-title mb-2"><b>{item.name}</b></h5>
                          <p className="card-text mb-1"><strong>Year:</strong> {item.year}</p>
                          <p className="card-text mb-1"><strong>Variant:</strong> {item.varient}</p>
                          <p className="card-text mb-1"><strong>Price:</strong> ₹{item.price.toLocaleString()}</p>
                          <p className="card-text mb-3"><strong>Rating:</strong> {item.rating && renderStars(item.rating)} ({item.rating})</p>
                          <button onClick={() => book(item.id)} className="btn btn-primary">Book Now</button>
                        </div>

                      </div>
                    </div>
                  </div>
                ))
              ) : []}
            </div>
          </div>
        </div >
      </div>
    </>
  )
}
