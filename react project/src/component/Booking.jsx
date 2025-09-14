
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { faStar, faStarHalfAlt } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
export default function Booking() {
    const { id } = useParams();
    console.log(id);

    const [sinval, setSinval] = useState([])
    function fechdata() {
        fetch("../sample.json")
            .then((user) => user.json())
            .then((alldata) => {
                let a = alldata.filter(x => x.id == id)
                // console.log(a);
                setSinval(a)
            })
    }
    console.log(sinval);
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






    useEffect(() => {
        fechdata()
    }, [])
    return (
        <>
            <div className='container'>
                <div className='row mt-5'>
                    {sinval.map((user, index) => (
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
                                    <Link to="/Cbook" className="mt-auto">
                                        <button className="btn btn-primary w-100">Book Now</button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </>
    )
}

