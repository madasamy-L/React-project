import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav() {
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">
                        <img src="https://img.freepik.com/premium-vector/rent-car-logo-design-concept-vector-art-illustration_761413-36213.jpg" 
                        alt="Bootstrap" width="70" height="70" />
                    </a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup"
                        aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav">

                            <Link to='/' className="nav-link active nav1" aria-current="page" href="#">Home</Link>
                            <Link to='/sell' className="nav-link nav1" href="#">Selling</Link>
                            <Link to='/buy' className="nav-link nav1" href="#">Buying</Link>
                            <Link to='/booking/:id' className="nav-link nav1" href="#">Bookings</Link>
                            <Link to='/con' className="nav-link nav1" href="#">Contact</Link>
                            
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}
