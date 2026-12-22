

import './LuxuryTrains.css';

function LuxuryTrains() {
    return (
        <>
            <div className="img-heading">
                <img src="https://indiatravel.com/wp-content/uploads/2025/05/Luxury-Trains-of-India.webp" alt="trains" />
                <div className="caption-img">
                    <span className='pink-text'>Luxury Trains </span>
                    <span className='white-text'>of India</span>
                </div>
            </div>

            <div className="container py-5">
                <div className="row align-items-center">

                    <div className="col-md-6">
                        <div className="card-body">
                            <h5 className="card-title">
                                Experience India Like Royalty
                            </h5>
                            <h6>
                                — Aboard Its Most Iconic Luxury Trains

                            </h6>
                            <p className="card-text">
                                India’s luxury trains offer a once-in-a-lifetime journey through history, heritage, and royal hospitality.
                                With a legacy dating back to 1982, when the iconic Palace on Wheels was first introduced, these trains now span
                                the length and breadth of the country.
                            </p>
                            <p className="card-text">
                                Step aboard for a world of elegant interiors, fine dining, top-notch security,
                                and unmatched comfort — as you explore India’s most stunning destinations in true Maharaja style.
                            </p>
                            <a href="https://indiatravel.com/contact/"
                                className="btn btn-primary">
                                Book Now
                            </a>
                        </div>

                    </div>

                    <div className="col-md-6">
                        <div className="row g-3">
                            <div className="col-6">
                                <img
                                    src="https://indiatravel.com/wp-content/uploads/2025/03/Maharajas-Express-Train-in-India.webp"
                                    className="img-fluid rounded"
                                    alt="Umaid Bhawan Palace, Jodhpur" />
                                 </div>

                            <div className="col-6">
                                <img
                                    src="https://indiatravel.com/wp-content/uploads/2025/03/Deccan-Odyssey-Train-in-India.webp"
                                    className="img-fluid rounded"
                                    alt="Taj Lake Palace, Udaipur" />
                                </div>

                        </div>
                    </div>
                </div>

                <div className="imgs-cards">
                    <div className="row">
                        <div className="col">
                            <img src="https://indiatravel.com/wp-content/uploads/2025/03/Palace-on-Wheels-Train-in-India.webp" alt="" />

                        </div>
                        <div className="col">
                            <img src="https://indiatravel.com/wp-content/uploads/2025/03/The-Golden-Chariot-Train.webp" alt="" />
                        </div>
                        <div className="col">
                            <img src="https://indiatravel.com/wp-content/uploads/2025/05/Buddhist-Circuit-Train.webp" alt="" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="container train-comparison">
                <table className='train-table'>
                    <thead>
                        <tr>
                            <th>comparison</th>
                            <th>Maharaja's Express</th>
                            <th>Deccan odyssey</th>
                            <th>palace on Wheels</th>
                            <th>The Golden Chariot</th>
                            <th>Buddhist Circuit</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <th>Experiences</th>
                            <td>Royal suites, gourmet dining, curated excursions</td>
                            <td>Elegant cabins, onboard spa, heritage and wine tours</td>
                            <td>Vintage décor, Rajasthani cuisine, palace and fort visits</td>
                            <td>South Indian décor, Ayurveda spa, UNESCO heritage tours</td>
                            <td>Sacred sites, spiritual journey, meditation and cultural insights</td>
                        </tr>

                        <tr>
                            <th>Price</th>
                            <td>7k – 25k USD</td>
                            <td>8k – 20k USD</td>
                            <td>800 – 4k USD</td>
                            <td>2.5k – 5k USD</td>
                            <td>1400 – 1600 USD</td>
                        </tr>

                        <tr>
                            <th>Route</th>
                            <td>Delhi – Agra – Ranthambore – Jaipur – Bikaner – Jodhpur – Udaipur – Mumbai</td>
                            <td>Delhi – Sawai Madhopur – Ranthambore National Park – Agra – Jaipur – Udaipur – Vadodara – Aurangabad – Ellora Caves – Mumbai</td>
                            <td>New Delhi – Jaipur – Sawai Madhopur – Chittorgarh – Udaipur – Jaisalmer – Jodhpur – Bharatpur – Agra – New Delhi</td>
                            <td>Bengaluru – Nanjangud – Mysore – Halebidu – Chikmagaluru – Hospet – Goa – Bengaluru</td>
                            <td>Delhi – Bodh Gaya – Rajgir and Nalanda – Varanasi – Lumbini – Kushinagar – Sravasti – Agra</td>
                        </tr>

                        <tr>
                            <th>Duration</th>
                            <td>7 Days &amp; 6 Nights</td>
                            <td>8 Days &amp; 7 Nights</td>
                            <td>8 Days &amp; 7 Nights</td>
                            <td>6 Days &amp; 5 Nights</td>
                            <td>8 Days &amp; 7 Nights</td>
                        </tr>
                    </tbody>
                </table>
                <p className="comparison-note">
                    <strong>Note:</strong> Prices are subject to change.
                    For detailed itineraries, current pricing, and booking
                    assistance, please contact us via WhatsApp or email.
                </p>
            </div>

        </>
    )
}
export default LuxuryTrains;