
import { useState } from 'react';
import './Booknow.css';

function Booknow() {
    const [people, setPeople] = useState(0);
    const [trip, setTrip] = useState('');

    function handleSubmit(event) {
        event.preventDefault();

        alert('Thank you! Your travel enquiry has been submitted.');
    }

    return (
        <>
            <div className="head-img">
                <img src="https://indiatravel.com/wp-content/uploads/2022/03/contact-us-header.jpg"
                    className='book-img' alt="bookimage" />
                <div className="img-caption">CONTACT US</div>
            </div>
            <div className="container booknow-page">
                <div className="row g-4">
                    <div className="col-lg-7 col-md-12">
                        <div className="booking-form">
                            
                            <h2>Let's get in touch</h2>
                            <form onSubmit={handleSubmit}>
                                <label className="form-label">
                                    Full Name *
                                </label>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="First"
                                            required />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Last"
                                            required />
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Contact No *
                                    </label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        placeholder="Enter contact number"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Enter email address"
                                        required />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Choose Your Trips *
                                    </label>
                                    <select
                                        className="form-select"
                                        value={trip}
                                        onChange={(event) =>
                                            setTrip(event.target.value)
                                        }
                                        required >
                                        <option value="Golden Triangle">
                                            Golden Triangle
                                        </option>
                                        <option value="Kerala">
                                            Kerala Tour
                                        </option>
                                        <option value="Rajasthan">
                                            Rajasthan Tour
                                        </option>
                                        <option value="Ladakh">
                                            Ladakh Tour
                                        </option>
                                        <option value="Festival Tour">
                                            Festival Tour
                                        </option>
                                        <option value="Custom Tour">
                                            Custom Tour
                                        </option>
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Any Message for us *
                                    </label>

                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        maxLength="100"
                                        placeholder="Any ideas or plan for your journey"
                                        required></textarea>

                                    <div className="text-muted">
                                        Maximum 100 characters.
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label">
                                        Number of People
                                    </label>

                                    <select
                                        className="form-select"
                                        value={people}
                                        onChange={(event) =>
                                            setPeople(Number(event.target.value))
                                        } >
                                        <option value={0}>Select people</option>
                                        <option value={1}>1 person</option>
                                        <option value={2}>2 people</option>
                                        <option value={3}>3 people</option>
                                        <option value={4}>4 people</option>
                                        <option value={5}>5 people</option>
                                        <option value={6}>6 people</option>
                                        <option value={7}>7 people</option>
                                        <option value={8}>8 people</option>
                                        <option value={9}>9 people</option>
                                        <option value={10}>10+ people</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    className="btn booknow-btn"  >
                                    Submit 
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="col-lg-5 col-md-12">
                        <div className="contact-details">
                            <h2>You can find us at</h2><br></br>
                            <h5>Email Id:</h5>
                            <p>
                                <a href="mailto:info@indiatravel.com">
                                    info@indiatravel.com
                                </a>
                            </p>
                              <br></br>          
                            <h5>Contact No:</h5>
                            <p>
                                <a href="tel:+919821088817">
                                    +91 98210 88817
                                </a>
                            </p>
                            <br></br>
                            <h5>Location</h5>
                            <p>
                                M-66, Lajpat Nagar 2,
                                New Delhi, 110024, India
                            </p>
                        <br></br>
                            <h4>North American Representation Office</h4>
                            <p>Meenakshi Kumar Prabhakar</p>
                            <h5>Contact No:</h5>
                            <p>
                                <a href="tel:+16475133750">
                                    +1-647-513-3750
                                </a>
                            </p>

                            <h5>Email Id:</h5>
                            <p>
                                <a href="mailto:Meenakshi@shikhar.com">
                                    Meenakshi@shikhar.com
                                </a>
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Booknow;

