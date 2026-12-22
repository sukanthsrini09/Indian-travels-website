
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container">

                <Link className="navbar-brand" to="/">
                    <img
                        src="https://indiatravel.com/wp-content/uploads/2021/12/cropped-shikhar-web-logo1.png"
                        alt="Travel-image"/>
                </Link>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                        <li className="nav-item">
                            <Link className="nav-link" to="/Destionations">
                                Destinations
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/Packages">
                                Packages
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/Festivaltour">
                                Festival Tour
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/Pilgrimage">
                                Pilgrimage India
                            </Link>
                        </li>
                        <li className="nav-item dropdown">
                            <Link
                                className="nav-link dropdown-toggle"
                                to="/Luxury"
                                id="navbarDropdown"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false">
                                Luxurious of India
                            </Link>
                            <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                                <li>
                                    <Link className="dropdown-item" to="/LuxuryTrains">
                                        Luxury Trains
                                    </Link>
                                </li>
                                <li>
                                    <Link className="dropdown-item" to="/LuxuryHotels">
                                        Luxury Hotels
                                    </Link>
                                </li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/Blogs">
                                Blogs
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/Booknow">
                                Book Now
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
