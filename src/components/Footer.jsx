
import './Footer.css';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="travel-footer">
            <div className="container">
                <div className="row g-4">
                    <div className="col-lg-4 col-md-6">
                        <img src="https://indiatravel.com/wp-content/uploads/2025/04/India-Travel-Logo.webp"
                            alt="India Travel Logo"
                            className="footer-logo" />
                        <p className="footer-description">
                           IndiaTravel is a gateway of information and services for travelers who want to get to know 
                           India a little bit better
                        </p>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <h5>Useful Links</h5>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/destination">Destinations</Link></li>
                            <li><Link to="/packages">Tour Packages</Link></li>
                            <li><Link to="/festivaltour">Festival Tour</Link></li>
                            <li><Link to="/blogs">Blogs</Link></li>
                            <li><Link to="/packages">Tour Packages</Link></li>
                        </ul>
                        <button>
                            Book Now
                        </button>
                    </div>

                    <div className="col-lg-4 col-md-6">
                        <h5>Contact Us</h5>

                        <p> M-66, Lajpat Nagar 2, New Delhi, 110024, India</p>
                        <p> info@indiatravel.com</p>
                        <p>Phone: +91 98210 88817</p>

                      <h5> WhatApp </h5>
                      +91 98210 88817
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>
                        Copyright © 2026 India Travel. All Rights Reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
